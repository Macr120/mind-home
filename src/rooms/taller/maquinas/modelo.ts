/**
 * Modelo de las máquinas del Taller: piezas sobre un tablero vertical (plano XY,
 * vistas de frente como una bicicleta de lado) y el simulador cinemático que
 * reparte el giro desde los motores y manivelas.
 *
 * Unidades: 1 unidad del tablero = 10 cm. El giro va en rpm con signo
 * (+ = antihorario visto de frente). Las piezas en el mismo punto (x, y)
 * comparten EJE y giran juntas; la `capa` es la profundidad sobre ese eje.
 * Puro (sin React ni three), para poder probarlo aparte.
 */

export type TipoPieza = 'motor' | 'manivela' | 'engranaje' | 'catarina' | 'polea' | 'rueda' | 'piston' | 'leva' | 'helice' | 'barra'
export type TipoEnlace = 'cadena' | 'banda' | 'suelo'

export interface Pieza {
  id: string
  tipo: TipoPieza
  x: number
  y: number
  capa: number
  /** Engranajes y catarinas. */
  dientes?: number
  /** Poleas, ruedas, manivelas, pistones (radio del cigüeñal), levas y hélices. */
  radio?: number
  /** Motores y manivelas: vueltas por minuto (siempre positivo) y sentido. */
  rpm?: number
  sentido?: 1 | -1
  /** Barras: el otro extremo. */
  x2?: number
  y2?: number
}

export interface Enlace {
  id: string
  tipo: TipoEnlace
  a: string
  b: string
}

export interface Diseno {
  id: string
  nombre: string
  piezas: Pieza[]
  enlaces: Enlace[]
  /** Fecha de la última vez que se guardó. */
  editado?: number
}

export const CAPAS = 5
/** Separación entre capas sobre un eje, en unidades del tablero. */
export const SEP_CAPA = 0.5

export const DIENTES_MIN = 6
export const DIENTES_MAX = 60
export const RADIO_MIN = 0.3
export const RADIO_MAX = 4

/** Lo que trae cada pieza nueva. */
export const POR_DEFECTO: Record<TipoPieza, Partial<Pieza>> = {
  motor: { rpm: 60, sentido: 1 },
  manivela: { rpm: 30, sentido: -1, radio: 0.9 },
  engranaje: { dientes: 16 },
  catarina: { dientes: 20 },
  polea: { radio: 0.8 },
  rueda: { radio: 1.5 },
  piston: { radio: 0.5 },
  leva: { radio: 0.7 },
  helice: { radio: 1.2 },
  barra: {},
}

export const MOTRICES: TipoPieza[] = ['motor', 'manivela']
export const esMotriz = (p: Pieza) => MOTRICES.includes(p.tipo)
export const gira = (p: Pieza) => p.tipo !== 'barra'

/** Radio de paso (o de trabajo) con el que la pieza engrana, arrastra o rueda. */
export function radioDe(p: Pieza): number {
  switch (p.tipo) {
    case 'engranaje':
      return 0.05 * (p.dientes ?? 16)
    case 'catarina':
      return 0.045 * (p.dientes ?? 20)
    case 'motor':
      return 0.45
    default:
      return p.radio ?? 1
  }
}

/** Qué enlaces admite un tipo de pieza (los dos extremos deben admitirlo). */
export function enlacesDe(tipo: TipoPieza): TipoEnlace[] {
  if (tipo === 'catarina') return ['cadena']
  if (tipo === 'polea') return ['banda']
  if (tipo === 'rueda') return ['banda', 'suelo']
  return []
}

export const mismoEje = (a: Pieza, b: Pieza) => Math.abs(a.x - b.x) < 0.02 && Math.abs(a.y - b.y) < 0.02
const distancia = (a: Pieza, b: Pieza) => Math.hypot(b.x - a.x, b.y - a.y)
/** Holgura con la que dos engranajes se consideran engranados. */
const TOL_ENGRANE = 0.06

export function engranan(a: Pieza, b: Pieza): boolean {
  if (a.tipo !== 'engranaje' || b.tipo !== 'engranaje' || a.capa !== b.capa || mismoEje(a, b)) return false
  return Math.abs(distancia(a, b) - (radioDe(a) + radioDe(b))) < TOL_ENGRANE
}

/** Dos engranajes de la misma capa que se enciman sin engranar se traban. */
function chocan(a: Pieza, b: Pieza): boolean {
  if (a.tipo !== 'engranaje' || b.tipo !== 'engranaje' || a.capa !== b.capa || mismoEje(a, b)) return false
  return distancia(a, b) < radioDe(a) + radioDe(b) - TOL_ENGRANE
}

export interface EstadoPieza {
  /** rpm con signo (+ = antihorario). 0 si está quieta o trabada. */
  rpm: number
  /** Ángulo inicial en radianes (para que los dientes encajen). */
  fase: number
  /** Cuántas veces más fuerza (par) que el motor que la mueve; 0 si no aplica. */
  ventaja: number
  trabada: boolean
}

export interface Resultado {
  estados: Record<string, EstadoPieza>
  /** Pares de engranajes que engranan (para pintarlos y explicarlos). */
  engranes: [string, string][]
  hayMotriz: boolean
  hayTrabadas: boolean
}

interface Arista {
  a: string
  b: string
  /** rpm_b = factor · rpm_a */
  factor: number
  /** Ángulo de la línea de centros (solo engranes; si no, null y la fase se copia). */
  theta: number | null
}

export function resolver(d: Diseno): Resultado {
  const piezas = d.piezas.filter(gira)
  const porId = new Map(piezas.map((p) => [p.id, p]))
  const aristas: Arista[] = []
  const engranes: [string, string][] = []
  const trabadasPorChoque = new Set<string>()

  for (let i = 0; i < piezas.length; i++) {
    for (let j = i + 1; j < piezas.length; j++) {
      const a = piezas[i]
      const b = piezas[j]
      if (mismoEje(a, b)) {
        aristas.push({ a: a.id, b: b.id, factor: 1, theta: null })
      } else if (engranan(a, b)) {
        engranes.push([a.id, b.id])
        aristas.push({ a: a.id, b: b.id, factor: -radioDe(a) / radioDe(b), theta: Math.atan2(b.y - a.y, b.x - a.x) })
      } else if (chocan(a, b)) {
        trabadasPorChoque.add(a.id)
        trabadasPorChoque.add(b.id)
      }
    }
  }
  for (const e of d.enlaces) {
    const a = porId.get(e.a)
    const b = porId.get(e.b)
    if (!a || !b || !enlacesDe(a.tipo).includes(e.tipo) || !enlacesDe(b.tipo).includes(e.tipo)) continue
    aristas.push({ a: a.id, b: b.id, factor: radioDe(a) / radioDe(b), theta: null })
  }

  const vecinos = new Map<string, { otro: string; factor: number; theta: number | null; desdeA: boolean }[]>()
  for (const p of piezas) vecinos.set(p.id, [])
  for (const ar of aristas) {
    vecinos.get(ar.a)!.push({ otro: ar.b, factor: ar.factor, theta: ar.theta, desdeA: true })
    vecinos.get(ar.b)!.push({ otro: ar.a, factor: 1 / ar.factor, theta: ar.theta == null ? null : ar.theta + Math.PI, desdeA: false })
  }

  const estados: Record<string, EstadoPieza> = {}
  const visto = new Set<string>()
  let hayTrabadas = trabadasPorChoque.size > 0

  for (const inicio of piezas) {
    if (visto.has(inicio.id)) continue
    // Un componente conectado entero: se propaga desde su primer motor (si hay).
    const comp: string[] = []
    const pila = [inicio.id]
    visto.add(inicio.id)
    while (pila.length) {
      const id = pila.pop()!
      comp.push(id)
      for (const v of vecinos.get(id)!) {
        if (!visto.has(v.otro)) {
          visto.add(v.otro)
          pila.push(v.otro)
        }
      }
    }
    const motriz = comp.map((id) => porId.get(id)!).find(esMotriz)
    const quieto = () => comp.forEach((id) => (estados[id] = { rpm: 0, fase: 0, ventaja: 0, trabada: false }))
    if (!motriz) {
      quieto()
      continue
    }
    const rpm0 = (motriz.rpm ?? 0) * (motriz.sentido ?? 1)
    const rpm: Record<string, number> = { [motriz.id]: rpm0 }
    const fase: Record<string, number> = { [motriz.id]: 0 }
    const cola = [motriz.id]
    let conflicto = comp.some((id) => trabadasPorChoque.has(id))
    while (cola.length && !conflicto) {
      const id = cola.shift()!
      const p = porId.get(id)!
      for (const v of vecinos.get(id)!) {
        const esperado = rpm[id] * v.factor
        if (rpm[v.otro] === undefined) {
          rpm[v.otro] = esperado
          const q = porId.get(v.otro)!
          if (v.theta == null) fase[v.otro] = fase[id]
          else {
            // Diente de `p` en la línea de centros ⇔ hueco de `q` enfrente:
            // (θ − a₁)·N₁ + (θ + π − a₂)·N₂ ≡ π  (ver la nota en el diseño).
            const n1 = p.dientes ?? 16
            const n2 = q.dientes ?? 16
            fase[v.otro] = v.theta + Math.PI + ((v.theta - fase[id]) * n1 - Math.PI) / n2
          }
          cola.push(v.otro)
        } else if (Math.abs(rpm[v.otro] - esperado) > 1e-6 * Math.max(1, Math.abs(esperado))) {
          conflicto = true
        }
      }
    }
    // Otro motor del mismo tren que pida otra velocidad también lo traba.
    if (!conflicto) {
      conflicto = comp.some((id) => {
        const p = porId.get(id)!
        return esMotriz(p) && Math.abs(rpm[id] - (p.rpm ?? 0) * (p.sentido ?? 1)) > 1e-6 * Math.max(1, Math.abs(rpm[id]))
      })
    }
    if (conflicto) {
      hayTrabadas = true
      comp.forEach((id) => (estados[id] = { rpm: 0, fase: 0, ventaja: 0, trabada: true }))
      continue
    }
    for (const id of comp) {
      const r = rpm[id] ?? 0
      estados[id] = { rpm: r, fase: fase[id] ?? 0, ventaja: r !== 0 ? Math.abs(rpm0 / r) : 0, trabada: false }
    }
  }

  return { estados, engranes, hayMotriz: d.piezas.some(esMotriz), hayTrabadas }
}

/** rpm → radianes por segundo. */
export const radPorSeg = (rpm: number) => (rpm * 2 * Math.PI) / 60

/** Velocidad del borde (o de avance si rueda en el suelo), en km/h. */
export const kmh = (rpm: number, radio: number) => Math.abs(radPorSeg(rpm) * radio * 0.1 * 3.6)

export const nuevoId = () => Math.random().toString(36).slice(2, 10)

/** Centro y tamaño del diseño, para encuadrar la cámara. */
export function limites(d: Diseno): { cx: number; cy: number; ancho: number; alto: number } {
  if (!d.piezas.length) return { cx: 0, cy: 0, ancho: 8, alto: 6 }
  let x0 = Infinity
  let x1 = -Infinity
  let y0 = Infinity
  let y1 = -Infinity
  for (const p of d.piezas) {
    const r = p.tipo === 'barra' ? 0 : radioDe(p)
    const extraArriba = p.tipo === 'piston' ? radioDe(p) * 5 : p.tipo === 'leva' ? radioDe(p) * 3 : 0
    x0 = Math.min(x0, p.x - r, p.x2 ?? p.x)
    x1 = Math.max(x1, p.x + r, p.x2 ?? p.x)
    y0 = Math.min(y0, p.y - r, p.y2 ?? p.y)
    y1 = Math.max(y1, p.y + r + extraArriba, p.y2 ?? p.y)
  }
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, ancho: Math.max(4, x1 - x0), alto: Math.max(3, y1 - y0) }
}

/**
 * Dónde cae una pieza nueva tocada en (x, y): si es un engranaje y queda cerca
 * del borde de otro de su capa, se pega a la distancia justa para engranar.
 */
export function acomodar(d: Diseno, p: Pieza, holguraMax = 0.6): Pieza {
  if (p.tipo !== 'engranaje') return p
  let mejor: { q: Pieza; holgura: number } | null = null
  for (const q of d.piezas) {
    if (q.id === p.id || q.tipo !== 'engranaje' || q.capa !== p.capa || mismoEje(p, q)) continue
    const holgura = Math.abs(distancia(p, q) - (radioDe(p) + radioDe(q)))
    if (holgura < holguraMax && (!mejor || holgura < mejor.holgura)) mejor = { q, holgura }
  }
  if (!mejor) return p
  const { q } = mejor
  const ang = Math.atan2(p.y - q.y, p.x - q.x)
  const dist = radioDe(p) + radioDe(q)
  return { ...p, x: redondear(q.x + Math.cos(ang) * dist), y: redondear(q.y + Math.sin(ang) * dist) }
}

const redondear = (v: number) => Math.round(v * 1000) / 1000

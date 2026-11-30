import { MECANISMOS } from './fabrica'
import { esMotriz, kmh, mismoEje, type Diseno, type Pieza, type Resultado } from './modelo'

/**
 * Los retos del Taller: una máquina de partida y una meta que se comprueba en
 * vivo con el simulador. Van de menos a más; cada uno enseña UNA idea (sentido
 * de giro, relación de dientes, ejes compartidos…). Los textos están en
 * `textos.ts` → `retos`. Puro, sin React.
 */

export type RetoId =
  | 'girar'
  | 'loco'
  | 'lento'
  | 'fuerza'
  | 'rapido'
  | 'banda'
  | 'reloj'
  | 'montana'
  | 'carreras'
  | 'helice'

export interface Comprobacion {
  ok: boolean
  /** Lo que mide ahora mismo, para ver si te acercas (sin traducir: números y unidades). */
  medida?: string
}

export interface Reto {
  id: RetoId
  inicial: Omit<Diseno, 'id' | 'nombre'>
  comprobar: (d: Diseno, r: Resultado) => Comprobacion
}

const P = (id: string, tipo: Pieza['tipo'], x: number, y: number, capa: number, extra: Partial<Pieza> = {}): Pieza => ({ id, tipo, x, y, capa, ...extra })

const rpmDe = (r: Resultado, id: string) => r.estados[id]?.rpm ?? 0
const piezaDe = (d: Diseno, id: string) => d.piezas.find((p) => p.id === id)
const giran = (d: Diseno, r: Resultado) => d.piezas.filter((p) => Math.abs(rpmDe(r, p.id)) > 0.01)
const redondea = (v: number, dec = 1) => String(Math.round(v * 10 ** dec) / 10 ** dec)
const rpmTxt = (v: number) => `${redondea(Math.abs(v))} rpm`
/** Las piezas que NO van en el eje de ninguna motriz (las que reciben el giro). */
const fueraDelMotor = (d: Diseno, r: Resultado) =>
  giran(d, r).filter((p) => !d.piezas.some((m) => esMotriz(m) && mismoEje(m, p)))
/** El motor de partida tiene que seguir como estaba: la meta es cambiar la transmisión. */
const motorIntacto = (d: Diseno, id: string, rpm: number) => piezaDe(d, id)?.rpm === rpm
/** La que más se acerca a `meta` rpm entre las que reciben el giro. */
const masCercana = (d: Diseno, r: Resultado, meta: number) =>
  fueraDelMotor(d, r)
    .map((p) => Math.abs(rpmDe(r, p.id)))
    .sort((a, b) => Math.abs(a - meta) - Math.abs(b - meta))[0]

/** Un solo motor o manivela: no vale poner otro motor directo en la pieza meta. */
const unaMotriz = (d: Diseno) => d.piezas.filter(esMotriz).length === 1
const flecha = (v: number) => (Math.abs(v) < 0.01 ? '·' : v > 0 ? '↺' : '↻')

const bici = () => structuredClone({ piezas: MECANISMOS.bicicleta.piezas, enlaces: MECANISMOS.bicicleta.enlaces })
const sinMotores = (d: Diseno) => !d.piezas.some((p) => p.tipo === 'motor')
const manivelasHasta = (d: Diseno, rpm: number) => d.piezas.filter((p) => p.tipo === 'manivela').every((p) => (p.rpm ?? 0) <= rpm)

export const RETOS: Reto[] = [
  {
    id: 'girar',
    inicial: { piezas: [P('meta', 'engranaje', 0, 0, 1, { dientes: 30 })], enlaces: [] },
    comprobar: (_d, r) => {
      const v = rpmDe(r, 'meta')
      return { ok: !r.hayTrabadas && Math.abs(v) > 0, medida: rpmTxt(v) }
    },
  },
  {
    // El piñón loco: entre dos engranajes, uno en medio hace que el último gire como el primero.
    id: 'loco',
    inicial: {
      piezas: [P('m', 'motor', 0, 0, 0, { rpm: 30, sentido: 1 }), P('g', 'engranaje', 0, 0, 1, { dientes: 16 }), P('meta', 'engranaje', 4, 0, 1, { dientes: 16 })],
      enlaces: [],
    },
    comprobar: (d, r) => {
      const m = rpmDe(r, 'm')
      const v = rpmDe(r, 'meta')
      const ok = !r.hayTrabadas && unaMotriz(d) && !d.enlaces.length && Math.abs(v) > 0 && Math.sign(v) === Math.sign(m)
      return { ok, medida: `${flecha(m)} → ${flecha(v)}` }
    },
  },
  {
    id: 'lento',
    inicial: { piezas: [P('m', 'motor', 0, 0, 0, { rpm: 60, sentido: 1 }), P('g', 'engranaje', 0, 0, 1, { dientes: 12 })], enlaces: [] },
    comprobar: (d, r) => {
      const v = masCercana(d, r, 20)
      return { ok: !r.hayTrabadas && unaMotriz(d) && motorIntacto(d, 'm', 60) && v != null && Math.abs(v - 20) < 0.3, medida: rpmTxt(v ?? 0) }
    },
  },
  {
    id: 'fuerza',
    inicial: { piezas: [P('m', 'motor', 0, 0, 0, { rpm: 60, sentido: 1 }), P('g', 'engranaje', 0, 0, 1, { dientes: 10 })], enlaces: [] },
    comprobar: (d, r) => {
      const v = Math.max(0, ...giran(d, r).map((p) => r.estados[p.id]?.ventaja ?? 0))
      return { ok: !r.hayTrabadas && unaMotriz(d) && v >= 5 - 1e-6, medida: `×${redondea(v)}` }
    },
  },
  {
    // Sin motor: solo la mano a 30 vueltas por minuto.
    id: 'rapido',
    inicial: { piezas: [P('pe', 'manivela', 0, 0, 0, { rpm: 30, sentido: 1, radio: 0.9 }), P('g', 'engranaje', 0, 0, 1, { dientes: 48 })], enlaces: [] },
    comprobar: (d, r) => {
      const v = Math.max(0, ...fueraDelMotor(d, r).map((p) => Math.abs(rpmDe(r, p.id))))
      return { ok: !r.hayTrabadas && sinMotores(d) && manivelasHasta(d, 30) && v >= 240 - 1e-6, medida: rpmTxt(v) }
    },
  },
  {
    id: 'banda',
    inicial: {
      piezas: [P('m', 'motor', 0, 0, 0, { rpm: 90, sentido: 1 }), P('p', 'polea', 0, 0, 1, { radio: 0.5 }), P('meta', 'polea', 6, 0, 1, { radio: 1.5 })],
      enlaces: [],
    },
    comprobar: (d, r) => {
      const v = rpmDe(r, 'meta')
      return { ok: !r.hayTrabadas && unaMotriz(d) && motorIntacto(d, 'm', 90) && Math.abs(Math.abs(v) - 30) < 0.3, medida: rpmTxt(v) }
    },
  },
  {
    // 12 veces más lento no cabe en un solo par (60 ÷ 6 = 10): hacen falta dos etapas en un eje compartido.
    id: 'reloj',
    inicial: { piezas: [P('m', 'motor', 0, 0, 0, { rpm: 60, sentido: 1 }), P('g', 'engranaje', 0, 0, 1, { dientes: 12 })], enlaces: [] },
    comprobar: (d, r) => {
      const v = masCercana(d, r, 5)
      return { ok: !r.hayTrabadas && unaMotriz(d) && motorIntacto(d, 'm', 60) && v != null && Math.abs(v - 5) < 0.05, medida: rpmTxt(v ?? 0) }
    },
  },
  {
    // Una vuelta de rueda (o menos) por pedalada: el cambio para subir cuestas.
    id: 'montana',
    inicial: bici(),
    comprobar: (_d, r) => {
      const pedal = Math.abs(rpmDe(r, 'pe'))
      const rueda = Math.abs(rpmDe(r, 'rt'))
      const rel = pedal ? rueda / pedal : 0
      return { ok: !r.hayTrabadas && pedal > 0 && rueda > 0 && rel <= 1 + 1e-6, medida: `${redondea(rel, 2)} ↻/↻` }
    },
  },
  {
    id: 'carreras',
    inicial: bici(),
    comprobar: (d, r) => {
      const v = Math.max(
        0,
        ...d.piezas.filter((p) => p.tipo === 'rueda').map((p) => kmh(rpmDe(r, p.id), p.radio ?? 1)),
      )
      return { ok: !r.hayTrabadas && sinMotores(d) && manivelasHasta(d, 60) && v >= 35, medida: `${redondea(v)} km/h` }
    },
  },
  {
    // ×20 con la mano: dos etapas multiplicadoras.
    id: 'helice',
    inicial: {
      piezas: [P('pe', 'manivela', 0, 0, 0, { rpm: 30, sentido: 1, radio: 0.9 }), P('g', 'engranaje', 0, 0, 1, { dientes: 40 }), P('meta', 'helice', 6, 0, 0, { radio: 1.2 })],
      enlaces: [],
    },
    comprobar: (d, r) => {
      const v = Math.max(0, ...d.piezas.filter((p) => p.tipo === 'helice').map((p) => Math.abs(rpmDe(r, p.id))))
      return { ok: !r.hayTrabadas && sinMotores(d) && manivelasHasta(d, 30) && v >= 600 - 1e-6, medida: rpmTxt(v) }
    },
  },
]

export const retoPorId = (id: RetoId) => RETOS.find((r) => r.id === id)!

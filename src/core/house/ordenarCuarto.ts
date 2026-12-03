import type { ObjetoCuarto } from '../data/db'
import { useDiseño } from '../state/disenoStore'
import { roomWorldPos, useLayout } from '../state/layoutStore'
import { useCuartos } from '../state/cuartosStore'
import { footprintDeObjeto } from './catalogo'
import { ascensoXZ, FOOTPRINT_DEFAULT, SIZE, SIZE_DEFAULT, WALL_T } from './walls'

/**
 * «Ordenar muebles» de un cuarto: cada mueble va con el respaldo contra un muro,
 * fuera del paso de las puertas y del pasillo que une cada puerta con el centro,
 * sin encimarse con otro. Sirve para cualquier tamaño de celda: la siembra se
 * diseñó para celdas de 6 m y en una de 8 los muebles quedaban flotando lejos del
 * muro y lo ancho atravesado en medio del paso.
 *
 * Lo que va junto se mueve como una unidad: la silla con su escritorio, la mesa de
 * centro con su sofá, lo que está sobre otro mueble (la olla en la isla) y los
 * módulos de un mismo estante (`grupoId`). Lo apoyado (`apoyoId`) sigue a su base.
 */

interface Rect {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

const cruzan = (a: Rect, b: Rect, e = 0.02) =>
  a.minX < b.maxX - e && a.maxX > b.minX + e && a.minZ < b.maxZ - e && a.maxZ > b.minZ + e

/** Rectángulo de algo de medio ancho `hx` y medio fondo `hz` girado `rotY` grados. */
function rectDe(x: number, z: number, rotY: number, hx: number, hz: number): Rect {
  const r = (rotY * Math.PI) / 180
  const c = Math.abs(Math.cos(r))
  const s = Math.abs(Math.sin(r))
  const ex = c * hx + s * hz
  const ez = s * hx + c * hz
  return { minX: x - ex, maxX: x + ex, minZ: z - ez, maxZ: z + ez }
}

/** Gira (x, z) `grados` sobre Y, como Three: a 90° el +Z local apunta a +X. */
function girar(x: number, z: number, grados: number): [number, number] {
  const r = (grados * Math.PI) / 180
  return [x * Math.cos(r) + z * Math.sin(r), -x * Math.sin(r) + z * Math.cos(r)]
}

/** Los modelos miran a +Z; el sofá de siempre, al revés (su respaldo está en +Z). */
const FRENTE_INVERTIDO = new Set(['recurso:66'])
/** Se rodean: van donde haya sitio, no contra un muro (isla, billar, banco de pesas, mesa de centro). */
const AL_CENTRO = new Set(['recurso:2', 'recurso:12', 'recurso:57', 'recurso:67'])
const SOFAS = new Set(['recurso:66', 'recurso:30'])
/** Asientos de una sala de estar: van al centro, mirando a la tele. */
const ASIENTOS = new Set(['recurso:66', 'recurso:30', 'sillon-lectura'])
/** Lo que hace de tele en una sala: el mueble de TV o una pantalla en el suelo. */
const TELES = ['recurso:68', 'recurso:58', 'recurso:69']
const BILLAR = 'recurso:57'
/** Alfombra del catálogo: mide 2 × 1.4 m a escala 1 (`catalogo.tsx`). */
const ALFOMBRA = { tipo: 'alfombra', ancho: 2, fondo: 1.4 }
const COLOR_ALFOMBRA = { sala: '#9a4a32', juegos: '#8b1e3f', estar: '#5f7a5a', recamara: '#b39a7c' }
/** Lámpara de pie: acompaña al sofá en el centro. */
const LAMPARAS = new Set(['recurso:31', 'lampara-pie'])
const CAMA = 'recurso:38'
const tipoBase = (o: ObjetoCuarto) => o.tipoOriginal ?? o.tipo
const esSilla = (o: ObjetoCuarto) => tipoBase(o) === 'recurso:49' || o.grupoAccion === 'asiento'

/** Separación entre muebles y respiro contra el muro. */
const HOLGURA = 0.08
/** Medio ancho del pasillo que va de cada puerta al centro del cuarto. */
const PASILLO = 0.75

interface Miembro {
  o: ObjetoCuarto
  /** Posición y giro relativos al mueble principal, en su marco sin girar. */
  dx: number
  dz: number
  drot: number
  hx: number
  hz: number
}

interface Unidad {
  principal: ObjetoCuarto
  miembros: Miembro[]
  centro: boolean
  invertido: boolean
}

function medias(o: ObjetoCuarto): [number, number] | null {
  const f = footprintDeObjeto(o)
  if (!f) return null
  const e = o.mueble ? 1 : (o.escala ?? 1)
  return [f[0] * e, f[1] * e]
}

/** Rectángulos de los miembros de la unidad con su principal en (x, z) girado `rot`. */
function rectsUnidad(u: Unidad, x: number, z: number, rot: number): Rect[] {
  return u.miembros.map((m) => {
    const [ox, oz] = girar(m.dx, m.dz, rot)
    return rectDe(x + ox, z + oz, rot + m.drot, m.hx, m.hz)
  })
}

const envolvente = (rs: Rect[]): Rect => ({
  minX: Math.min(...rs.map((r) => r.minX)),
  maxX: Math.max(...rs.map((r) => r.maxX)),
  minZ: Math.min(...rs.map((r) => r.minZ)),
  maxZ: Math.max(...rs.map((r) => r.maxZ)),
})

/** Agrupa los muebles del suelo en unidades que se mueven juntas. */
function unidadesDe(suelo: ObjetoCuarto[]): Unidad[] {
  const conRect = suelo
    .map((o) => ({ o, m: medias(o) }))
    .filter((x): x is { o: ObjetoCuarto; m: [number, number] } => x.m != null)
  const area = (m: [number, number]) => m[0] * m[1]
  conRect.sort((a, b) => area(b.m) - area(a.m))
  const duenoDe = new Map<number, ObjetoCuarto>()
  const rectOf = (x: { o: ObjetoCuarto; m: [number, number] }) => rectDe(x.o.x ?? 0, x.o.z ?? 0, x.o.rotY ?? 0, x.m[0], x.m[1])
  const dist = (a: ObjetoCuarto, b: ObjetoCuarto) => Math.hypot((a.x ?? 0) - (b.x ?? 0), (a.z ?? 0) - (b.z ?? 0))
  for (const x of conRect) {
    const o = x.o
    // Módulos de un mismo estante: el primero (el más grande) manda.
    const deGrupo = o.grupoId ? conRect.find((y) => y.o !== o && y.o.grupoId === o.grupoId && !duenoDe.has(y.o.id!)) : undefined
    if (deGrupo && area(deGrupo.m) >= area(x.m) && conRect.indexOf(deGrupo) < conRect.indexOf(x)) {
      duenoDe.set(o.id!, deGrupo.o)
      continue
    }
    // Encima de un mueble más grande (la olla sobre la isla).
    const debajo = conRect.find((y) => {
      if (y === x || area(y.m) <= area(x.m)) return false
      const r = rectOf(y)
      return (o.x ?? 0) > r.minX && (o.x ?? 0) < r.maxX && (o.z ?? 0) > r.minZ && (o.z ?? 0) < r.maxZ
    })
    if (debajo) {
      duenoDe.set(o.id!, debajo.o)
      continue
    }
    // La silla, con el mueble más cercano a menos de 1.6 m (su escritorio).
    if (esSilla(o)) {
      const cerca = conRect
        .filter((y) => y !== x && !esSilla(y.o) && area(y.m) > area(x.m) && dist(y.o, o) < 1.6)
        .sort((a, b) => dist(a.o, o) - dist(b.o, o))[0]
      if (cerca) duenoDe.set(o.id!, cerca.o)
      continue
    }
    // La mesa de centro, con el sofá o sillón que tiene delante (no detrás ni a un lado).
    if (tipoBase(o) === 'recurso:67') {
      const delante = (y: { o: ObjetoCuarto }) => {
        const [lx, lz] = girar((o.x ?? 0) - (y.o.x ?? 0), (o.z ?? 0) - (y.o.z ?? 0), -(y.o.rotY ?? 0))
        const frente = FRENTE_INVERTIDO.has(tipoBase(y.o)) ? -lz : lz
        return frente > 0.3 && frente < 2 && Math.abs(lx) < 1
      }
      const sofa = conRect.filter((y) => SOFAS.has(tipoBase(y.o)) && delante(y)).sort((a, b) => dist(a.o, o) - dist(b.o, o))[0]
      if (sofa) duenoDe.set(o.id!, sofa.o)
    }
  }
  // Un dueño que a su vez tiene dueño: sube hasta la raíz.
  const raiz = (o: ObjetoCuarto): ObjetoCuarto => {
    let r = o
    for (let i = 0; i < 5 && duenoDe.has(r.id!); i++) r = duenoDe.get(r.id!)!
    return r
  }
  const unidades = new Map<number, Unidad>()
  for (const x of conRect) {
    const p = raiz(x.o)
    let u = unidades.get(p.id!)
    if (!u) {
      u = { principal: p, miembros: [], centro: AL_CENTRO.has(tipoBase(p)), invertido: FRENTE_INVERTIDO.has(tipoBase(p)) }
      unidades.set(p.id!, u)
    }
    const rotP = p.rotY ?? 0
    const [dx, dz] = girar((x.o.x ?? 0) - (p.x ?? 0), (x.o.z ?? 0) - (p.z ?? 0), -rotP)
    u.miembros.push({ o: x.o, dx, dz, drot: (x.o.rotY ?? 0) - rotP, hx: x.m[0], hz: x.m[1] })
  }
  return [...unidades.values()]
}

export interface ResultadoOrden {
  movidos: number
  sinSitio: number
}

/** Ordena los muebles de un cuarto (ver arriba). Devuelve cuántos movió y cuántos no cupieron. */
export async function ordenarCuarto(roomId: string): Promise<ResultadoOrden> {
  const L = useLayout.getState()
  const D = useDiseño.getState()
  const size = L.sizes[roomId] ?? SIZE_DEFAULT
  const fp = L.footprints[roomId] ?? FOOTPRINT_DEFAULT
  const HX = (size.w * SIZE) / 2
  const HZ = (size.h * SIZE) / 2
  const FX = HX - WALL_T / 2 - HOLGURA
  const FZ = HZ - WALL_T / 2 - HOLGURA
  const enPiso = (x: number, z: number) => {
    const col = Math.floor((x + HX) / SIZE)
    const row = Math.floor((z + HZ) / SIZE)
    return fp.some((c) => c.col === col && c.row === row)
  }
  const [cx, , cz] = roomWorldPos(roomId)
  const nivel = L.niveles[roomId] ?? 0
  const local = (b: Rect): Rect => ({ minX: b.minX - cx, maxX: b.maxX - cx, minZ: b.minZ - cz, maxZ: b.maxZ - cz })
  const cerca = (b: Rect) => b.maxX > -HX - 0.5 && b.minX < HX + 0.5 && b.maxZ > -HZ - 0.5 && b.minZ < HZ + 0.5
  // La zona de paso publicada lleva 0.5 m de holgura a cada lado del vano; aquí basta
  // con 0.15 (si no, en un cuarto con cuatro puertas no cabe un escritorio en ningún muro).
  const puertas = (L.puertasPorNivel.get(nivel) ?? []).map(local).filter(cerca).map((b) => {
    const largoX = b.maxX - b.minX >= b.maxZ - b.minZ
    const r = 0.35
    return largoX ? { ...b, minX: b.minX + r, maxX: b.maxX - r } : { ...b, minZ: b.minZ + r, maxZ: b.maxZ - r }
  })
  // Muros interiores (cuartos en L); los del borde ya los acota FX/FZ.
  const muros = (L.wallCollidersByLevel[nivel] ?? [])
    .map(local)
    .filter((b) => b.maxX > -FX && b.minX < FX && b.maxZ > -FZ && b.minZ < FZ)
  if (puertas.length === 0 && muros.length === 0) return { movidos: 0, sinSitio: 0 }
  // La escalera (o el elevador) ocupa una esquina del cuarto de arriba y la misma del de abajo.
  for (const a of L.accesos) {
    if (a.nivel <= 0 || a.tipo === 'escalera-marina' || (nivel !== a.nivel && nivel !== a.nivel - 1)) continue
    const [ax, az] = ascensoXZ(a)
    const x = ax - cx
    const z = az - cz
    if (Math.abs(x) < HX && Math.abs(z) < HZ) muros.push({ minX: x - 1.7, maxX: x + 1.7, minZ: z - 1.7, maxZ: z + 1.7 })
  }
  // Pasillo de cada puerta al centro del cuarto.
  const pasillos: Rect[] = puertas.map((p) => {
    const px = (p.minX + p.maxX) / 2
    const pz = (p.minZ + p.maxZ) / 2
    const vertical = Math.abs(pz) / HZ > Math.abs(px) / HX
    return vertical
      ? { minX: px - PASILLO, maxX: px + PASILLO, minZ: Math.min(pz, 0) - PASILLO, maxZ: Math.max(pz, 0) + PASILLO }
      : { minX: Math.min(px, 0) - PASILLO, maxX: Math.max(px, 0) + PASILLO, minZ: pz - PASILLO, maxZ: pz + PASILLO }
  })

  const objetos = D.objetos.filter((o) => o.roomId === roomId && o.id != null)
  // Lo apoyado —también la parte que va en el suelo junto a su base, como el banco del
  // piano (`NIVEL_SUELO`)— no se coloca por su cuenta: sigue a su base.
  const suelo = objetos.filter((o) => o.apoyoId == null)
  // Sala (con o sin tele) o sala de juegos: los asientos con su mesa de centro y su
  // lámpara, o el billar, van en medio sobre una alfombra; lo demás, contra los muros.
  const tele = TELES.map((t) => suelo.find((o) => tipoBase(o) === t)).find(Boolean)
  const conAsientos = suelo.some((o) => ASIENTOS.has(tipoBase(o)))
  const billar = tele && conAsientos ? undefined : suelo.find((o) => tipoBase(o) === BILLAR)
  const asientos = billar ? [] : suelo.filter((o) => ASIENTOS.has(tipoBase(o)))
  const mesa = asientos.length ? suelo.find((o) => tipoBase(o) === 'recurso:67') : undefined
  const lampara = asientos.length ? suelo.find((o) => LAMPARAS.has(tipoBase(o))) : undefined
  const alCentro = new Set<ObjetoCuarto>([...asientos, mesa, lampara, billar].filter((o): o is ObjetoCuarto => o != null))
  const unidades = unidadesDe(suelo.filter((o) => !alCentro.has(o))).sort((a, b) => {
    const area = (u: Unidad) => {
      const r = envolvente(rectsUnidad(u, 0, 0, 0))
      return (r.maxX - r.minX) * (r.maxZ - r.minZ)
    }
    return area(b) - area(a)
  })

  // Del centro del cuarto a cada esquina del mueble no puede haber muro: así se queda
  // dentro aunque la esquina del cuarto sea un chaflán o una curva (sus muros son cajas
  // muestreadas a lo largo del trazo).
  const dentro = (px: number, pz: number) => {
    const n = Math.ceil(Math.hypot(px, pz) / 0.1)
    for (let i = 1; i <= n; i++) {
      const x = (px * i) / n
      const z = (pz * i) / n
      if (muros.some((m) => x > m.minX && x < m.maxX && z > m.minZ && z < m.maxZ)) return false
    }
    return true
  }
  const ocupados: Rect[] = []
  const libre = (rs: Rect[], conPasillos = true) =>
    rs.every(
      (r) =>
        dentro(r.minX + 0.05, r.minZ + 0.05) &&
        dentro(r.maxX - 0.05, r.minZ + 0.05) &&
        dentro(r.minX + 0.05, r.maxZ - 0.05) &&
        dentro(r.maxX - 0.05, r.maxZ - 0.05) &&
        r.minX >= -FX &&
        r.maxX <= FX &&
        r.minZ >= -FZ &&
        r.maxZ <= FZ &&
        enPiso(r.minX, r.minZ) &&
        enPiso(r.maxX, r.minZ) &&
        enPiso(r.minX, r.maxZ) &&
        enPiso(r.maxX, r.maxZ) &&
        !puertas.some((p) => cruzan(r, p)) &&
        !(conPasillos && pasillos.some((p) => cruzan(r, p))) &&
        !muros.some((m) => cruzan(r, m)) &&
        !ocupados.some((o) => cruzan(r, { minX: o.minX - HOLGURA, maxX: o.maxX + HOLGURA, minZ: o.minZ - HOLGURA, maxZ: o.maxZ + HOLGURA })),
    )

  const destinos = new Map<number, { x: number; z: number; rot: number }>()
  let sinSitio = 0
  /** Coloca una unidad; `alCentroDelMuro` la acerca al centro del muro (la tele). */
  const colocarUnidad = (u: Unidad, alCentroDelMuro = false) => {
    const p = u.principal
    const x0 = p.x ?? 0
    const z0 = p.z ?? 0
    const rot0 = p.rotY ?? 0
    // Muro más cercano a donde estaba (se prefiere quedarse en su lado).
    const ladoOrig = Math.abs(x0) / HX > Math.abs(z0) / HZ ? (x0 < 0 ? 'O' : 'E') : z0 < 0 ? 'N' : 'S'
    let mejor: { x: number; z: number; rot: number; costo: number } | null = null
    const probar = (x: number, z: number, rot: number, extra: number) => {
      const rs = rectsUnidad(u, x, z, rot)
      if (!libre(rs)) return
      const giro = Math.min(Math.abs(((rot - rot0) % 360 + 360) % 360), 360 - Math.abs(((rot - rot0) % 360 + 360) % 360))
      const costo = Math.hypot(x - x0, z - z0) + giro / 180 + extra
      if (!mejor || costo < mejor.costo) mejor = { x, z, rot, costo }
    }
    // Quieto donde está si ya cabe y no tiene que ir contra un muro.
    if (u.centro && libre(rectsUnidad(u, x0, z0, rot0))) {
      probar(x0, z0, rot0, -1)
    }
    const paso = 0.1
    if (u.centro) {
      for (const rot of [rot0, rot0 + 90]) {
        for (let x = -FX; x <= FX; x += paso) for (let z = -FZ; z <= FZ; z += paso) probar(x, z, rot, 0)
      }
    } else {
      // Respaldo contra cada muro: el frente mira hacia dentro del cuarto.
      const inv = u.invertido ? 180 : 0
      const lados: { lado: string; rot: number }[] = [
        { lado: 'N', rot: 0 + inv },
        { lado: 'S', rot: 180 + inv },
        { lado: 'O', rot: 90 + inv },
        { lado: 'E', rot: 270 + inv },
      ]
      for (const { lado, rot } of lados) {
        const env = envolvente(rectsUnidad(u, 0, 0, rot))
        const extra = lado === ladoOrig ? 0 : 0.8
        for (let t = -Math.max(FX, FZ); t <= Math.max(FX, FZ); t += paso) {
          const e = extra + (alCentroDelMuro ? Math.abs(t) : 0)
          if (lado === 'N') probar(t, -FZ - env.minZ, rot, e)
          else if (lado === 'S') probar(t, FZ - env.maxZ, rot, e)
          else if (lado === 'O') probar(-FX - env.minX, t, rot, e)
          else probar(FX - env.maxX, t, rot, e)
        }
      }
    }
    // Si no cabe contra ningún muro, donde haya sitio fuera del paso.
    if (!mejor && !u.centro) {
      for (const rot of [rot0, rot0 + 90]) {
        for (let x = -FX; x <= FX; x += paso) for (let z = -FZ; z <= FZ; z += paso) probar(x, z, rot, 1)
      }
    }
    const m = mejor as { x: number; z: number; rot: number; costo: number } | null
    if (!m) {
      sinSitio++
      ocupados.push(...rectsUnidad(u, x0, z0, rot0))
      return
    }
    ocupados.push(...rectsUnidad(u, m.x, m.z, m.rot))
    for (const mi of u.miembros) {
      const [ox, oz] = girar(mi.dx, mi.dz, m.rot)
      destinos.set(mi.o.id!, { x: m.x + ox, z: m.z + oz, rot: m.rot + mi.drot })
    }
  }

  type Pose = { x: number; z: number; rot: number }
  let alfombra: (Pose & { escala: number; color: string }) | null = null
  /** Pone una pieza del centro y la marca como ocupada. */
  const fijar = (o: ObjetoCuarto, x: number, z: number, rot: number) => {
    destinos.set(o.id!, { x, z, rot })
    const [hx, hz] = medias(o) ?? [0.3, 0.3]
    ocupados.push(rectDe(x, z, rot, hx, hz))
  }
  /** Alrededor del grupo del centro queda un paso libre: lo de los muros no lo invade. */
  const reservar = (rs: Rect[], paso: number) => {
    const e = envolvente(rs)
    ocupados.push({ minX: e.minX - paso, maxX: e.maxX + paso, minZ: e.minZ - paso, maxZ: e.maxZ + paso })
  }
  /** Alfombra de `ancho` × `fondo` (a lo largo de su X y su Z locales) girada `rot`. */
  const ponerAlfombra = (x: number, z: number, rot: number, ancho: number, fondo: number, color: string) => {
    const escala = Math.min(2.4, Math.max(1, ancho / ALFOMBRA.ancho, fondo / ALFOMBRA.fondo))
    alfombra = { x, z, rot, escala: Math.round(escala * 100) / 100, color }
  }

  let unidadTele: Unidad | undefined
  if (asientos.length) {
    // Con tele: ella primero, contra el muro y centrada; el sofá, enfrente y mirándola.
    // Sin tele: el grupo va al centro del cuarto, mirando a donde ya miraba el sofá.
    unidadTele = tele ? unidades.find((u) => u.miembros.some((mi) => mi.o === tele)) : undefined
    if (unidadTele) colocarUnidad(unidadTele, true)
    const poseTele = tele ? (destinos.get(tele.id!) ?? { x: tele.x ?? 0, z: tele.z ?? 0, rot: tele.rotY ?? 0 }) : null
    // El asiento principal es el más ancho (el sofá antes que un sillón).
    const [sofa, ...otros] = [...asientos].sort((a, b) => (medias(b)?.[0] ?? 0) - (medias(a)?.[0] ?? 0))
    const [shx, shz] = medias(sofa) ?? [0.6, 0.5]
    const [mhx, mhz] = mesa ? (medias(mesa) ?? [0.7, 0.4]) : [0, 0]
    // Distancia (desde la tele) a la que va la mesa si el sofá está a `d`.
    const aMesa = (d: number) => d - shz - 0.4 - mhz
    const ladoMesa = Math.max(mhx, shx * 0.6) + 0.45
    type Pieza = Pose & { o: ObjetoCuarto }
    /** Ejes de un marco: (fx, fz) hacia donde mira la tele, (lx, lz) de lado. */
    const marco = (t: Pose) => {
      const [fx, fz] = girar(0, 1, t.rot)
      const [lx, lz] = girar(1, 0, t.rot)
      return (a: number, b: number): [number, number] => [t.x + fx * a + lx * b, t.z + fz * a + lz * b]
    }
    // Giro con el que un asiento mira hacia la tele (`giro` 0) o de lado (±90).
    const rotAsiento = (t: Pose, o: ObjetoCuarto, giro: number) => t.rot + giro + (FRENTE_INVERTIDO.has(tipoBase(o)) ? 0 : 180)
    const composicion = (t: Pose, d: number, s: number, laterales: ObjetoCuarto[]): Pieza[] => {
      const en = marco(t)
      const [sx, sz] = en(d, s)
      const piezas: Pieza[] = [{ o: sofa, x: sx, z: sz, rot: rotAsiento(t, sofa, 0) }]
      if (mesa) {
        const [mx, mz] = en(aMesa(d), s)
        piezas.push({ o: mesa, x: mx, z: mz, rot: t.rot })
      }
      // Sillones a los lados de la mesa, mirándola.
      laterales.forEach((o, i) => {
        const lado = i % 2 === 0 ? 1 : -1
        const ohz = (medias(o) ?? [0.4, 0.4])[1]
        const [ox, oz] = en(mesa ? aMesa(d) : d - 1, s + lado * (ladoMesa + ohz))
        piezas.push({ o, x: ox, z: oz, rot: rotAsiento(t, o, lado * 90) })
      })
      return piezas
    }
    const rects = (ps: Pieza[]) => ps.map((p) => {
      const [hx, hz] = medias(p.o) ?? [0.3, 0.3]
      return rectDe(p.x, p.z, p.rot, hx, hz)
    })
    // Sin tele, el grupo deja sitio a los muebles de los muros (0.6 m de paso + 0.9 de mueble).
    const MARGEN = 1.5
    const dejaMuros = (rs: Rect[]) => {
      const e = envolvente(rs)
      return e.minX >= -FX + MARGEN && e.maxX <= FX - MARGEN && e.minZ >= -FZ + MARGEN && e.maxZ <= FZ - MARGEN
    }
    // Hacia dónde mira ya el sofá: sin tele se conserva (±90 cuesta un poco).
    const rotSofa0 = Math.round(((sofa.rotY ?? 0) + (FRENTE_INVERTIDO.has(tipoBase(sofa)) ? 0 : 180)) / 90) * 90
    const marcos: { t: Pose; extra: number }[] = poseTele
      ? [{ t: poseTele, extra: 0 }]
      : [0, 90, 180, 270].map((g) => ({ t: { x: 0, z: 0, rot: rotSofa0 + g }, extra: g === 0 ? 0 : g === 180 ? 0.6 : 0.3 }))
    let mejor: { piezas: Pieza[]; t: Pose; d: number; s: number; costo: number } | null = null
    for (const laterales of [otros.slice(0, 2), otros.slice(0, 1), []]) {
      for (const { t, extra } of marcos) {
        const en = marco(t)
        for (let d = poseTele ? 2.4 : -1; d <= (poseTele ? 4.6 : 3); d += 0.1) {
          for (let s = -1.5; s <= 1.5; s += 0.1) {
            const ps = composicion(t, d, s, laterales)
            const rs = rects(ps)
            if (!libre(rs, false) || (!poseTele && !dejaMuros(rs))) continue
            let costo: number
            if (poseTele) {
              // Mejor a unos 3.2 m de la tele, alineado con ella y cerca del centro del cuarto.
              const [sx, sz] = en(d, s)
              costo = Math.abs(d - 3.2) + Math.abs(s) * 0.6 + Math.hypot(sx, sz) * 0.2
            } else {
              // Sin tele, el centro del grupo lo más cerca del centro del cuarto.
              const e = envolvente(rs)
              costo = Math.hypot((e.minX + e.maxX) / 2, (e.minZ + e.maxZ) / 2) + extra
            }
            if (!mejor || costo < mejor.costo) mejor = { piezas: ps, t, d, s, costo }
          }
        }
      }
      if (mejor) break
    }
    const m = mejor as { piezas: Pieza[]; t: Pose; d: number; s: number } | null
    if (m) {
      const en = marco(m.t)
      for (const p of m.piezas) fijar(p.o, p.x, p.z, p.rot)
      // La lámpara de pie, a un lado del sofá (si no cabe, irá contra un muro).
      let conLampara = false
      if (lampara) {
        const [lhx, lhz] = medias(lampara) ?? [0.3, 0.3]
        for (const lado of [1, -1]) {
          const [x, z] = en(m.d + shz * 0.3, m.s + lado * (shx + lhx + 0.15))
          const rot = rotAsiento(m.t, lampara, 0)
          if (!libre([rectDe(x, z, rot, lhx, lhz)], false)) continue
          fijar(lampara, x, z, rot)
          m.piezas.push({ o: lampara, x, z, rot })
          conLampara = true
          break
        }
      }
      // Alfombra bajo el sofá y la mesa, y bajo los sillones de los lados si los hay.
      const conLados = m.piezas.length > 1 + (mesa ? 1 : 0) + (conLampara ? 1 : 0)
      const ancho = Math.max(2 * shx, conLados ? 2 * ladoMesa : 0) + 0.5
      const frente = (mesa ? aMesa(m.d) - mhz : m.d - shz) - 0.35
      const atras = m.d + shz + 0.1
      const [ax, az] = en((frente + atras) / 2, m.s)
      ponerAlfombra(ax, az, m.t.rot, ancho, atras - frente, poseTele ? COLOR_ALFOMBRA.sala : COLOR_ALFOMBRA.estar)
      // Paso libre alrededor del grupo (y, con tele, vista despejada hasta ella).
      reservar([...rects(m.piezas), ...(poseTele ? [rectDe(poseTele.x, poseTele.z, poseTele.rot, 0.5, 0.5)] : [])], 0.6)
      // Lo que no cupo en el centro va contra los muros.
      const colocados = new Set(m.piezas.map((p) => p.o))
      unidades.push(...unidadesDe([...alCentro].filter((o) => !colocados.has(o))))
    } else {
      unidades.push(...unidadesDe([...alCentro]))
    }
  } else if (billar) {
    // El billar en medio, con espacio para el taco alrededor.
    const [hx, hz] = medias(billar) ?? [1.3, 0.75]
    const TACO = 0.9
    const rot0 = billar.rotY ?? 0
    let mejor: (Pose & { costo: number }) | null = null
    for (const rot of [rot0, rot0 + 90]) {
      for (let x = -FX; x <= FX; x += 0.1) {
        for (let z = -FZ; z <= FZ; z += 0.1) {
          if (!libre([rectDe(x, z, rot, hx + TACO, hz + TACO)], false)) continue
          const costo = Math.hypot(x, z) + (rot === rot0 ? 0 : 0.3)
          if (!mejor || costo < mejor.costo) mejor = { x, z, rot, costo }
        }
      }
    }
    const m = mejor as Pose | null
    if (m) {
      fijar(billar, m.x, m.z, m.rot)
      ponerAlfombra(m.x, m.z, m.rot, 2 * hx + 1.2, 2 * hz + 1.2, COLOR_ALFOMBRA.juegos)
      reservar([rectDe(m.x, m.z, m.rot, hx, hz)], TACO)
    } else {
      unidades.push(...unidadesDe([billar]))
    }
  }

  for (const u of unidades) if (u !== unidadTele) colocarUnidad(u)

  // Recámara: alfombra bajo los dos tercios de abajo de la cama, asomando a los pies.
  const cama = !alfombra ? suelo.find((o) => tipoBase(o) === CAMA) : undefined
  const poseCama = cama ? (destinos.get(cama.id!) ?? { x: cama.x ?? 0, z: cama.z ?? 0, rot: cama.rotY ?? 0 }) : null
  if (cama && poseCama) {
    const [hx, hz] = medias(cama) ?? [1.3, 1.375]
    for (const pies of [0.9, 0.5]) {
      // La cabecera está en −Z local: la alfombra va de un tercio de la cama hasta los pies.
      const z0 = -hz * 0.35
      const z1 = hz + pies
      const [dx, dz] = girar(0, (z0 + z1) / 2, poseCama.rot)
      const x = poseCama.x + dx
      const z = poseCama.z + dz
      const r = rectDe(x, z, poseCama.rot, hx + 0.45, (z1 - z0) / 2)
      if (r.minX < -FX || r.maxX > FX || r.minZ < -FZ || r.maxZ > FZ) continue
      ponerAlfombra(x, z, poseCama.rot, 2 * hx + 0.9, z1 - z0, COLOR_ALFOMBRA.recamara)
      break
    }
  }

  // Lo apoyado sigue a su base con el mismo movimiento rígido.
  const porId = new Map(objetos.map((o) => [o.id!, o]))
  const destinoDe = (o: ObjetoCuarto, prof = 0): { x: number; z: number; rot: number } | null => {
    if (destinos.has(o.id!)) return destinos.get(o.id!)!
    if (o.apoyoId == null || prof > 4) return null
    const base = porId.get(o.apoyoId)
    if (!base) return null
    const db = destinoDe(base, prof + 1)
    if (!db) return null
    const [lx, lz] = girar((o.x ?? 0) - (base.x ?? 0), (o.z ?? 0) - (base.z ?? 0), -(base.rotY ?? 0))
    const [ox, oz] = girar(lx, lz, db.rot)
    const d = { x: db.x + ox, z: db.z + oz, rot: db.rot + (o.rotY ?? 0) - (base.rotY ?? 0) }
    destinos.set(o.id!, d)
    return d
  }
  let movidos = 0
  // La alfombra del centro: se reutiliza la que ya hubiera en el cuarto.
  const a = alfombra as (Pose & { escala: number; color: string }) | null
  if (a) {
    const r = (v: number) => Math.round(v * 100) / 100
    const rot = ((Math.round(a.rot) % 360) + 360) % 360
    const previa = objetos.find((o) => o.tipo === ALFOMBRA.tipo && o.apoyoId == null)
    if (previa) {
      await D.setObjetoPose(previa.id!, r(a.x), r(a.z), rot)
      if (previa.escala !== a.escala) await D.setObjetoEscala(previa.id!, a.escala)
    } else {
      await D.addObjeto(roomId, ALFOMBRA.tipo, a.color, undefined, { x: r(a.x), z: r(a.z) }, { rotY: rot, escala: a.escala })
    }
    movidos++
  }
  for (const o of objetos) {
    const d = destinoDe(o)
    if (!d) continue
    const r = (v: number) => Math.round(v * 100) / 100
    const rot = ((Math.round(d.rot) % 360) + 360) % 360
    if (Math.abs(r(d.x) - (o.x ?? 0)) < 0.01 && Math.abs(r(d.z) - (o.z ?? 0)) < 0.01 && rot === (((o.rotY ?? 0) % 360) + 360) % 360) continue
    await D.setObjetoPose(o.id!, r(d.x), r(d.z), rot)
    movidos++
  }
  return { movidos, sinSitio }
}

/**
 * Ordena todos los cuartos colocados. Antes relee los stores de la BD: la construcción
 * de la demo escribe directo en ella y fija el tamaño de celda al cargar el layout.
 */
export async function ordenarCasa(): Promise<void> {
  // `recargar` y no `cargar`: este último no hace nada si el store ya se había cargado.
  await useCuartos.getState().recargar()
  await useLayout.getState().cargar()
  await useDiseño.getState().cargar()
  const L = useLayout.getState()
  for (const c of useCuartos.getState().cuartos) if (L.placed[c.id]) await ordenarCuarto(c.id)
}

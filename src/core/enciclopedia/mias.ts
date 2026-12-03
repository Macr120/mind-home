/**
 * Las entradas del usuario (las que salen de las charlas o se escriben a mano)
 * unidas a la enciclopedia de fábrica: con qué entradas se unen, qué candidatas
 * recibe el Sabio al destilar, cómo se funde lo que propone con lo que el
 * usuario decidió a mano y dónde se pintan en el grafo.
 * PURO: lo usan la app y las pruebas de `scripts/enciclopedia/tests/`.
 */
import type { NivelIndice } from '../data/db'
import { enlacesDe, trozosConEnlaces } from './enlaces.ts'

interface Punto {
  x: number
  y: number
}

/** Cuántas uniones nuevas acepta un destilado (lo manual no cuenta). */
const MAX_PROPUESTAS = 5

const unicos = (ids: Iterable<string>) => [...new Set(ids)]

/** Las entradas de fábrica con que se une una entrada del usuario: «Mis notas», las elegidas y sus `[[id]]`. */
export function unidasDe(
  e: { enlazaA?: string[]; enlazaQuitadas?: string[]; deFabrica?: string; resumen: string; puntosClave: string[] },
  validos: ReadonlySet<string>,
): string[] {
  // Un [[id]] del texto que el usuario quitó a mano no une (el texto lo escribió el Sabio).
  const quitadas = new Set(e.enlazaQuitadas ?? [])
  const delTexto = enlacesDe([e.resumen, e.puntosClave]).filter((id) => !quitadas.has(id))
  const todas = [...(e.deFabrica ? [e.deFabrica] : []), ...(e.enlazaA ?? []), ...delTexto]
  return unicos(todas).filter((id) => validos.has(id))
}

/**
 * Las uniones tras un destilado: lo que ya tenía la entrada, lo que propone la IA y la
 * entrada de la que nació la charla. Lo manual manda: lo que el usuario quitó no vuelve
 * (tampoco `deEntrada`), y lo que ya tenía se conserva aunque el índice no haya cargado.
 */
export function fusionarUnidas(
  propuestas: readonly string[],
  previa: { enlazaA?: string[]; enlazaQuitadas?: string[] } | undefined,
  deEntrada: string | undefined,
  validos: ReadonlySet<string>,
): string[] {
  const quitadas = new Set(previa?.enlazaQuitadas ?? [])
  const antes = previa?.enlazaA ?? []
  const nuevas = unicos(propuestas)
    .filter((id) => validos.has(id) && !quitadas.has(id) && !antes.includes(id))
    .slice(0, MAX_PROPUESTAS)
  const fija = deEntrada && !quitadas.has(deEntrada) ? [deEntrada] : []
  return unicos([...antes, ...nuevas, ...fija])
}

/** El primer nodo de fábrica del índice vivo subiendo desde `temaId` (los temas de las charlas son propios). */
export function anclaFabrica(
  temaId: string | undefined,
  nodos: ReadonlyMap<string, { padreId: string | null; fabrica: boolean; nivel: NivelIndice }>,
): { id: string; nivel: NivelIndice } | null {
  const vistos = new Set<string>()
  let id: string | null | undefined = temaId
  while (id && !vistos.has(id)) {
    vistos.add(id)
    const n = nodos.get(id)
    if (!n) return null
    if (n.fabrica) return { id, nivel: n.nivel }
    id = n.padreId
  }
  return null
}

/** Las entradas escritas que el Sabio puede unir: las del tema y luego las de su rama, o las de la rama. */
export function candidatasDestilado(
  ancla: { id: string; nivel: NivelIndice } | null,
  filas: readonly { id: string; temaId: string; titulo: string }[],
  ramaDeTema: ReadonlyMap<string, string>,
  tope = 80,
): { id: string; titulo: string }[] {
  if (!ancla || ancla.nivel === 'campo') return []
  const rama = ancla.nivel === 'rama' ? ancla.id : ramaDeTema.get(ancla.id)
  const delTema = ancla.nivel === 'tema' ? filas.filter((f) => f.temaId === ancla.id) : []
  const deRama = rama ? filas.filter((f) => f.temaId !== ancla.id && ramaDeTema.get(f.temaId) === rama) : []
  return [...delTema, ...deRama].slice(0, tope).map(({ id, titulo }) => ({ id, titulo }))
}

export type TabBiblioteca = 'charlas' | 'enciclopedia' | 'estudio'
export type ModoEnciclopedia = 'leer' | 'practicar' | 'grafo'

/** A qué pestaña (y modo) lleva una sección pedida, incluidas las viejas `aprender` y `resumen`. */
export function destinoBiblioteca(seccion: string | undefined): { tab: TabBiblioteca; modo?: ModoEnciclopedia } {
  switch (seccion) {
    case 'aprender':
      return { tab: 'enciclopedia', modo: 'practicar' }
    case 'enciclopedia':
      return { tab: 'enciclopedia', modo: 'leer' }
    case 'resumen':
    case 'estudio':
      return { tab: 'estudio' }
    default:
      return { tab: 'charlas' }
  }
}

/**
 * Dónde van las entradas del usuario en el grafo: en el promedio de sus vecinos, en anillo
 * alrededor si varias caen en el mismo punto (el anillo crece para que no se toquen).
 * No toca ni devuelve las posiciones de fábrica.
 */
export function colocarMias(
  mias: readonly { id: string; vecinos: readonly string[] }[],
  pos: ReadonlyMap<string, Punto>,
  radio = 18,
): Map<string, Punto> {
  const grupos = new Map<string, { id: string; centro: Punto }[]>()
  for (const m of mias) {
    const puntos = m.vecinos.map((v) => pos.get(v)).filter((p): p is Punto => !!p)
    if (!puntos.length) continue
    const centro = {
      x: puntos.reduce((s, p) => s + p.x, 0) / puntos.length,
      y: puntos.reduce((s, p) => s + p.y, 0) / puntos.length,
    }
    // Se agrupa por el punto, no por el primer vecino: [a,b] y [b,a] caen en el mismo sitio.
    const clave = `${Math.round(centro.x)},${Math.round(centro.y)}`
    grupos.set(clave, [...(grupos.get(clave) ?? []), { id: m.id, centro }])
  }
  const salida = new Map<string, Punto>()
  for (const grupo of grupos.values()) {
    // Unos 12 de separación entre vecinos del anillo.
    const r = Math.max(radio, (grupo.length * 12) / (2 * Math.PI))
    grupo.forEach(({ id, centro }, k) => {
      const a = (2 * Math.PI * k) / grupo.length
      salida.set(id, { x: centro.x + r * Math.cos(a), y: centro.y + r * Math.sin(a) })
    })
  }
  return salida
}

/** El texto con cada `[[id|texto]]` cambiado por su texto visible (para extractos). */
export function sinEnlaces(texto: string): string {
  return trozosConEnlaces(texto)
    .map((x) => (typeof x === 'string' ? x : x.texto))
    .join('')
}

const plano = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/** Si `titulo` contiene lo buscado, sin distinguir acentos ni mayúsculas. */
export function coincideBusqueda(titulo: string, busqueda: string): boolean {
  return plano(titulo).includes(plano(busqueda.trim()))
}

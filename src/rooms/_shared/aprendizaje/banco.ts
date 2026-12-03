import { crearRng } from '../../../core/aprendizaje/rng'
import type { Ejercicio, Generador, Leccion, Nivel, Rng, Ruta, TextoI18n, Unidad } from '../../../core/aprendizaje/tipos'
import type { ContenidoLeccion, EjercicioRonda, FechaBanco, GuiaUnidad, PreguntaBanco } from './tipos'

/**
 * Rondas para los cuartos cuyas lecciones no son solo números: además de los
 * generadores con semilla, una lección puede pedir `banco` (preguntas escritas
 * a mano en su contenido) o `fechas` (ordenar hechos por año). Como esas dos
 * salen del contenido YA traducido, sus textos van con `clave` vacía: `t()` cae
 * al texto tal cual (ver `useT`), que ya está en el idioma activo.
 */

/** Texto de la ruta de un cuarto, en un idioma (ver `contenidoRuta.ts`). */
export interface ContenidoRuta {
  unidades: Record<string, string>
  lecciones: Record<string, ContenidoLeccion>
  guias?: Record<string, GuiaUnidad>
}

export const GEN_BANCO = 'banco'
export const GEN_FECHAS = 'fechas'

export const PREGUNTAS_RONDA = 8

const numero = (s: string) => {
  // «12,5 m/s» → 12.5: coma decimal y la unidad que el usuario escriba detrás.
  const m = s.trim().replace(',', '.').match(/^[-+]?\d*\.?\d+(e[-+]?\d+)?/i)
  return m ? Number(m[0]) : NaN
}

/** Tolerancia relativa por defecto: 1 %, porque los resultados se redondean. */
const TOL = 0.01

export function corregirSimple(e: Ejercicio, valor: string): boolean {
  const v = valor.trim()
  if (!v) return false
  if (e.tipo === 'opcion') return v === e.respuesta
  const a = numero(v)
  const b = Number(e.respuesta)
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false
  // Relativa de verdad (sin piso de 1): 0.009 kWh no puede aceptar un 0.
  return Math.abs(a - b) <= (e.tolerancia ?? TOL) * Math.abs(b) + 1e-9
}

const literal = (es: string): TextoI18n => ({ clave: '', es })

/** Atajo de texto traducible con el prefijo del cuarto (`laboratorio.ap.`). */
export const txDe =
  (prefijo: string) =>
  (clave: string, es: string, vars?: Record<string, string | number>): TextoI18n => ({
    clave: `${prefijo}.${clave}`,
    es,
    vars: vars && Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, String(v)])),
  })

/** Número sin ruido binario y con pocos decimales, para enseñarlo. */
export const redondo = (n: number, dec = 2) => Number(n.toFixed(dec))

function barajar<T>(rng: Rng, lista: readonly T[]): T[] {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng.sig() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Una pregunta del banco con las opciones barajadas. */
function deBanco(q: PreguntaBanco, rng: Rng): Ejercicio {
  const orden = barajar(rng, q.o.map((_, i) => i))
  return {
    pregunta: literal(q.p),
    tipo: 'opcion',
    opciones: orden.map((i) => q.o[i]),
    respuesta: String(orden.indexOf(q.c)),
    respuestaTex: q.o[q.c],
    pasos: q.x ? [{ texto: literal(q.x) }] : [],
  }
}

/**
 * Todas las preguntas de una entrada de la enciclopedia como ronda, en orden
 * barajado y con las opciones barajadas (la misma semilla da la misma ronda).
 */
export function ejerciciosDePreguntas(
  preguntas: PreguntaBanco[],
  semilla: number,
  leccionId: string,
  temaPilar: string,
): EjercicioRonda[] {
  const rng = crearRng(semilla)
  return barajar(rng, preguntas).map((q) => ({ ejercicio: deBanco(q, rng), leccionId, temaPilar }))
}

/** «1492: …» o «776 a. C.: …» (la era sí se traduce). */
const conAnio = (f: FechaBanco): TextoI18n =>
  f.a < 0 ? { clave: 'aprender.banco.antesEra', es: '{a} a. C.: {t}', vars: { a: String(-f.a), t: f.t } } : literal(`${f.a}: ${f.t}`)

/** «¿Qué pasó primero?» con tres hechos de la lección (dos en nivel 1). */
function deFechas(fechas: FechaBanco[], rng: Rng, nivel: Nivel): Ejercicio | null {
  const distintas = barajar(rng, fechas).filter((f, i, l) => l.findIndex((g) => g.a === f.a) === i)
  const elegidas = distintas.slice(0, nivel === 1 ? 2 : 3)
  if (elegidas.length < 2) return null
  const primera = elegidas.reduce((m, f) => (f.a < m.a ? f : m))
  const ordenadas = [...elegidas].sort((x, y) => x.a - y.a)
  return {
    pregunta: { clave: 'aprender.banco.primero', es: '¿Qué ocurrió primero?' },
    tipo: 'opcion',
    opciones: elegidas.map((f) => f.t),
    respuesta: String(elegidas.indexOf(primera)),
    respuestaTex: primera.t,
    pasos: ordenadas.map((f) => ({ texto: conAnio(f) })),
  }
}

type LeccionRuta = Leccion & { unidad: Unidad }

export const leccionesDe = (ruta: Ruta): LeccionRuta[] => ruta.unidades.flatMap((u) => u.lecciones.map((l) => ({ ...l, unidad: u })))

/**
 * Arma las rondas de una ruta. Cada hueco toma el generador que le toca de la
 * lección; el banco se reparte SIN repetir pregunta mientras queden.
 */
export function crearRondas(ruta: Ruta, generadores: Record<string, Generador>) {
  const todas = leccionesDe(ruta)

  function ejercicio(l: LeccionRuta, gen: string, rng: Rng, nivel: Nivel, c: ContenidoLeccion | undefined, usadas: Set<string>): Ejercicio {
    if (gen === GEN_FECHAS && c?.fechas) {
      // Con pocos hechos se repiten tríos: se busca uno no salido en la ronda,
      // y mejor si su respuesta tampoco ha salido.
      let mejor: Ejercicio | null = null
      for (let i = 0; i < 12; i++) {
        const e = deFechas(c.fechas, rng, nivel)
        if (!e) break
        const clave = `${l.id}:f:${[...(e.opciones ?? [])].sort().join('|')}`
        if (usadas.has(clave)) continue
        mejor ??= e
        if (!usadas.has(`${l.id}:r:${e.respuestaTex}`)) {
          mejor = e
          break
        }
      }
      if (mejor) {
        usadas.add(`${l.id}:f:${[...(mejor.opciones ?? [])].sort().join('|')}`)
        usadas.add(`${l.id}:r:${mejor.respuestaTex}`)
        return mejor
      }
    }
    if (gen === GEN_BANCO || gen === GEN_FECHAS) {
      const banco = c?.preguntas ?? []
      const libres = banco.filter((q) => !usadas.has(`${l.id}:${q.p}`))
      const q = rng.elegir(libres.length ? libres : banco)
      usadas.add(`${l.id}:${q.p}`)
      return deBanco(q, rng)
    }
    // Los generadores con rangos chicos repiten a veces los mismos números: se pide otro.
    let e = generadores[gen](rng, nivel)
    for (let i = 0; i < 8 && usadas.has(`${l.id}:g:${JSON.stringify(e.pregunta)}`); i++) e = generadores[gen](rng, nivel)
    usadas.add(`${l.id}:g:${JSON.stringify(e.pregunta)}`)
    return e
  }

  return {
    lecciones: todas,
    /** 8 ejercicios que suben de nivel (3 fáciles, 3 medios, 2 difíciles). */
    rondaLeccion(leccionId: string, semilla: number, contenido: ContenidoRuta): EjercicioRonda[] {
      const l = todas.find((x) => x.id === leccionId)
      if (!l) return []
      const rng = crearRng(semilla)
      const usadas = new Set<string>()
      const niveles: Nivel[] = [1, 1, 1, 2, 2, 2, 3, 3]
      // El orden de los generadores se baraja para que el banco no salga siempre en el mismo hueco.
      const gens = barajar(rng, niveles.map((_, i) => l.generadores[i % l.generadores.length]))
      return niveles.map((nivel, i) => ({
        ejercicio: ejercicio(l, gens[i], rng, nivel, contenido.lecciones[l.id], usadas),
        leccionId: l.id,
        temaPilar: l.temaPilar ?? l.unidad.temaPilar,
      }))
    },
    /** Repaso del día: 8 ejercicios de nivel 2–3 entre las lecciones vencidas. */
    rondaRepaso(leccionIds: string[], semilla: number, contenido: ContenidoRuta): EjercicioRonda[] {
      const ls = todas.filter((l) => leccionIds.includes(l.id))
      if (!ls.length) return []
      const rng = crearRng(semilla)
      const usadas = new Set<string>()
      return Array.from({ length: PREGUNTAS_RONDA }, (_, i) => {
        const l = ls[i % ls.length]
        return {
          ejercicio: ejercicio(l, rng.elegir(l.generadores), rng, i < 4 ? 2 : 3, contenido.lecciones[l.id], usadas),
          leccionId: l.id,
          temaPilar: l.temaPilar ?? l.unidad.temaPilar,
        }
      })
    },
  }
}

import type { Generador, Nivel } from '../../../../core/aprendizaje/tipos'
import { crearRng } from '../../../../core/aprendizaje/rng'
import type { EjercicioRonda } from '../../../_shared/aprendizaje/tipos'
import { todasLasLecciones } from '../ruta'
import { GEN_ALGEBRA } from './algebra'
import { GEN_FUNCIONES } from './funciones'
import { GEN_GEOMETRIA } from './geometria'
import { GEN_PROBABILIDAD } from './probabilidad'
import { GEN_ARITMETICA } from './aritmetica'
import { GEN_FRACCIONES } from './fracciones'
import { GEN_MENTAL } from './mental'
import { GEN_CALCULO } from './calculo'
import { GEN_LINEAL } from './lineal'
import { GEN_LOGICA } from './logica'

export const GENERADORES: Record<string, Generador> = {
  ...GEN_MENTAL,
  ...GEN_ARITMETICA,
  ...GEN_FRACCIONES,
  ...GEN_ALGEBRA,
  ...GEN_FUNCIONES,
  ...GEN_GEOMETRIA,
  ...GEN_PROBABILIDAD,
  ...GEN_CALCULO,
  ...GEN_LINEAL,
  ...GEN_LOGICA,
}

export const PREGUNTAS_RONDA = 8

/**
 * Ronda de una lección: 8 ejercicios que van subiendo de nivel (3 fáciles,
 * 3 medios, 2 difíciles) y alternan los generadores de la lección.
 */
export function rondaLeccion(leccionId: string, semilla: number): EjercicioRonda[] {
  const l = todasLasLecciones().find((x) => x.id === leccionId)
  if (!l) return []
  const rng = crearRng(semilla)
  const niveles: Nivel[] = [1, 1, 1, 2, 2, 2, 3, 3]
  return niveles.map((nivel, i) => ({
    ejercicio: GENERADORES[l.generadores[i % l.generadores.length]](rng, nivel),
    leccionId: l.id,
    temaPilar: l.temaPilar ?? l.unidad.temaPilar,
  }))
}

/** Repaso del día: 8 ejercicios de nivel 2–3 repartidos entre las lecciones vencidas. */
export function rondaRepaso(leccionIds: string[], semilla: number): EjercicioRonda[] {
  const lecciones = todasLasLecciones().filter((l) => leccionIds.includes(l.id))
  if (!lecciones.length) return []
  const rng = crearRng(semilla)
  return Array.from({ length: PREGUNTAS_RONDA }, (_, i) => {
    const l = lecciones[i % lecciones.length]
    const gen = GENERADORES[rng.elegir(l.generadores)]
    return { ejercicio: gen(rng, i < 4 ? 2 : 3), leccionId: l.id, temaPilar: l.temaPilar ?? l.unidad.temaPilar }
  })
}

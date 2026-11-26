import type { ComponentType } from 'react'
import type { Ejercicio } from '../../../core/aprendizaje/tipos'

/** Quien pinta fórmulas (Cómputo pasa su KaTeX). */
export type PintaTex = ComponentType<{ tex: string; bloque?: boolean }>

/** El campo donde se responde un ejercicio; lo pone cada cuarto. */
export type EntradaRespuesta = ComponentType<{
  ejercicio: Ejercicio
  valor: string
  onValor: (v: string) => void
  onEnviar: () => void
  deshabilitado: boolean
}>

/** Un ejercicio de la ronda con la lección de la que salió. */
export interface EjercicioRonda {
  ejercicio: Ejercicio
  leccionId: string
  temaPilar: string
}

/**
 * Texto de una lección, ya traducido. En los párrafos, lo que va entre `$…$`
 * se pinta como fórmula.
 */
export interface ContenidoLeccion {
  titulo: string
  teoria: string[]
  /** Fórmula clave en LaTeX. */
  formula?: string
  ejemplo?: {
    enunciado: string
    tex?: string
    pasos: { texto?: string; tex?: string }[]
  }
  /** Banco de preguntas de opción múltiple (generador `banco`). */
  preguntas?: PreguntaBanco[]
  /** Hechos con año para «¿qué pasó primero?» (generador `fechas`). */
  fechas?: FechaBanco[]
  /** Guía para dibujar paso a paso (Arte): un texto por paso; los trazos van en código. */
  dibujo?: { titulo: string; pasos: string[] }
}

/**
 * Pregunta escrita a mano, ya traducida porque vive en el contenido del idioma.
 * `c` es el índice de la correcta en `o`; `x` explica por qué.
 */
export interface PreguntaBanco {
  p: string
  o: string[]
  c: number
  x?: string
}

/** Un hecho y su año (negativo = antes de nuestra era). */
export interface FechaBanco {
  t: string
  a: number
}

/** Guía de una unidad: para qué sirve, los tropiezos típicos y cómo estudiarla. */
export interface GuiaUnidad {
  intro: string
  errores: string[]
  consejo: string
}

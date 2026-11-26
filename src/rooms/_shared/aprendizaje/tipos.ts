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
}

/** Guía de una unidad: para qué sirve, los tropiezos típicos y cómo estudiarla. */
export interface GuiaUnidad {
  intro: string
  errores: string[]
  consejo: string
}

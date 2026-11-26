import type { NombreIcono } from '../ui/iconos/catalogo'

/**
 * Capa de juego común de las prácticas: puntos con combo, medallas y misiones
 * del día. Pura y sin efectos. Idiomas reutiliza el combo y los puntos; sus
 * medallas y misiones propias siguen en `rooms/idiomas/juego.ts`.
 */

const PUNTOS_BASE = 10
/** Bajo este tiempo por respuesta hay bonus de rapidez. */
const MS_RAPIDO = 4000

/** Multiplicador por combo: 1× hasta 2 seguidas, +0,5 cada 3 más, tope 3×. */
export function multiplicador(combo: number): number {
  if (combo < 3) return 1
  return Math.min(3, 1 + Math.floor(combo / 3) * 0.5)
}

/** Puntos de un acierto. El bonus de rapidez solo cuenta si se midió el tiempo. */
export function puntosRespuesta(combo: number, msRespuesta?: number): number {
  const bonus = msRespuesta != null && msRespuesta < MS_RAPIDO ? 5 : 0
  return Math.round(PUNTOS_BASE * multiplicador(combo)) + bonus
}

/** Lo que hay que saber de una ronda de práctica para medallarla. */
export interface ResumenRonda {
  preguntas: number
  aciertos: number
  comboMax: number
  segundos: number
  /** Pistas pedidas (al tutor o «ver pasos»). */
  pistas: number
}

export interface MedallaAprender {
  id: string
  clave: string
  es: string
  icono: NombreIcono
  gana: (r: ResumenRonda) => boolean
}

export const MEDALLAS_APRENDER: MedallaAprender[] = [
  {
    id: 'perfecta',
    clave: 'aprender.medalla.perfecta',
    es: 'Ronda perfecta',
    icono: 'trofeo',
    gana: (r) => r.preguntas >= 5 && r.aciertos === r.preguntas,
  },
  {
    id: 'solo',
    clave: 'aprender.medalla.solo',
    es: 'Sin ayuda',
    icono: 'estrella',
    gana: (r) => r.preguntas >= 5 && r.pistas === 0 && r.aciertos >= r.preguntas - 1,
  },
  { id: 'combo5', clave: 'aprender.medalla.combo5', es: 'Cinco seguidas', icono: 'racha', gana: (r) => r.comboMax >= 5 },
  {
    id: 'agil',
    clave: 'aprender.medalla.agil',
    es: 'Mente ágil',
    icono: 'energia',
    gana: (r) => r.preguntas >= 5 && r.aciertos === r.preguntas && r.segundos / r.preguntas < 20,
  },
]

export function medallasDe(r: ResumenRonda): string[] {
  return MEDALLAS_APRENDER.filter((m) => m.gana(r)).map((m) => m.id)
}

/** Aprueba con el 75 % (6 de 8). */
export const aprobada = (aciertos: number, preguntas: number) => preguntas > 0 && aciertos / preguntas >= 0.75

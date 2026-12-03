/** Respiro tras cada línea de voz (s). */
const RESPIRO = 0.25
/** Nada pasa tan rápido que no se lea (s). */
const MINIMO = 1.2
/** El cierre con los logos se queda al menos esto en pantalla (s). */
const CIERRE = 4

export type EscenaShort = { id: string; desde: number; frames: number }

/** Frames de cada línea del short: lo que dura su voz (nunca se corta) más un respiro. */
export function planShort(lineas: { id: string; seg: number }[], fps = 30): { escenas: EscenaShort[]; total: number } {
  let desde = 0
  const escenas = lineas.map(({ id, seg }) => {
    const minimo = id === 'cierre' ? CIERRE : MINIMO
    const frames = Math.ceil(Math.max(seg + RESPIRO, minimo) * fps)
    const e = { id, desde, frames }
    desde += frames
    return e
  })
  return { escenas, total: desde }
}

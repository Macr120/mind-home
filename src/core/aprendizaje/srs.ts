import { fechaLocalISO, isoMasDias } from '../fechaLocal'

/**
 * Repaso espaciado tipo Leitner, común a todos los cuartos que enseñan
 * (Idiomas con sus tarjetas, Cómputo con sus lecciones…).
 *
 * Acierto sube una caja (intervalo más largo); fallo baja DOS (castigo
 * proporcional sin resetear lo maduro). La caja 0 tiene intervalo 0: lo nuevo
 * o recién fallado entra hoy mismo.
 */
export const INTERVALOS_DIAS = [0, 1, 2, 4, 8, 16, 32]
export const CAJA_MAX = INTERVALOS_DIAS.length - 1
/** Desde esta caja se considera «dominado». */
export const CAJA_DOMINADA = 5

export function programarRepaso(
  caja: number,
  acierto: boolean,
  hoy = fechaLocalISO(),
): { caja: number; proximaISO: string; ultimaISO: string } {
  const nueva = acierto ? Math.min(caja + 1, CAJA_MAX) : Math.max(caja - 2, 0)
  return { caja: nueva, proximaISO: isoMasDias(hoy, INTERVALOS_DIAS[nueva]), ultimaISO: hoy }
}

export const esDominada = (caja: number) => caja >= CAJA_DOMINADA

/** Vencidas hoy (proximaISO <= hoy), más atrasadas primero. */
export function vencidas<T extends { proximaISO: string }>(filas: T[], hoy = fechaLocalISO()): T[] {
  return filas.filter((t) => t.proximaISO <= hoy).sort((a, b) => a.proximaISO.localeCompare(b.proximaISO))
}

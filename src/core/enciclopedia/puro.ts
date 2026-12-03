/**
 * Lógica pura de la enciclopedia de fábrica, sin imports de runtime para que
 * `scripts/enciclopedia/tests/` la pruebe con Node directamente.
 */
import type { FilaIndice, FilaIndiceVista } from './tipos'

/**
 * Idiomas a intentar, en orden: el pedido, luego inglés y al final español. El
 * español es obligatorio en cada entrada, así que pedirlo no necesita caída.
 */
export function idiomasDeCaida(idioma: string): string[] {
  return idioma === 'es' ? ['es'] : [...new Set([idioma, 'en', 'es'])]
}

/** URL de una entrada publicada: inmutable por versión. */
export function urlEntrada(base: string, idioma: string, id: string, version: number): string {
  return `${base}/${idioma}/${id}.v${version}.json`
}

export function urlIndice(base: string, idioma: string): string {
  return `${base}/indice.${idioma}.json`
}

/**
 * De qué nodo del árbol cuelga cada entrada de fábrica: de su tema; si el
 * usuario lo borró, de su campo; si borró también el campo, de General (la
 * misma regla que siguen las entradas propias).
 */
export function colgarFabrica<F extends FilaIndice>(
  porId: ReadonlyMap<string, { pilarId: string }>,
  filas: F[],
  pilarDeTema: (temaId: string) => string | undefined,
): Map<string, F[]> {
  const salida = new Map<string, F[]>()
  for (const fila of filas) {
    const pilar = pilarDeTema(fila.temaId)
    const nodo = porId.has(fila.temaId) ? fila.temaId : pilar && porId.has(pilar) ? pilar : 'general'
    const lista = salida.get(nodo)
    if (lista) lista.push(fila)
    else salida.set(nodo, [fila])
  }
  return salida
}

/**
 * Una fila por entrada, tomada del primer idioma de la caída que la tenga.
 * Conserva el orden del índice en que aparece cada entrada por primera vez.
 */
export function fusionarIndices(porIdioma: Record<string, FilaIndice[]>, idioma: string): FilaIndiceVista[] {
  const salida = new Map<string, FilaIndiceVista>()
  for (const id of idiomasDeCaida(idioma)) {
    for (const fila of porIdioma[id] ?? []) {
      if (!salida.has(fila.id)) salida.set(fila.id, { ...fila, idiomaReal: id })
    }
  }
  return [...salida.values()]
}

/** El progreso solo se guarda con pago o en la casa demo (spec §7.4). */
export function debeGuardarProgreso(pago: boolean, demo: boolean): boolean {
  return pago || demo
}

export type EstadoEntrada = 'nueva' | 'vista' | 'comprobada' | 'dominada'

/** Estado de una entrada según su fila de progreso (spec §7.3). */
export function estadoEntrada(
  p: { vistaEn?: string; practicadaEn?: string; completadaEn?: string; caja: number } | undefined,
  esDominada: (caja: number) => boolean,
): EstadoEntrada {
  if (!p) return 'nueva'
  if (p.completadaEn) return esDominada(p.caja) ? 'dominada' : 'comprobada'
  return p.vistaEn || p.practicadaEn ? 'vista' : 'nueva'
}

/** Porcentaje entero de entradas comprobadas o dominadas entre `ids`. */
export function porcentajeComprobadas(ids: string[], estados: ReadonlyMap<string, string>): number {
  if (!ids.length) return 0
  const hechas = ids.filter((id) => estados.get(id) === 'comprobada' || estados.get(id) === 'dominada').length
  return Math.round((hechas / ids.length) * 100)
}

/** Cuánto vale un índice pedido en esta sesión antes de volver a pedirlo (como su caché en R2). */
export const VIDA_INDICE_MS = 5 * 60_000

/**
 * ¿Hay que volver a pedir el índice? Sí si tiene más de 5 minutos (para ver
 * correcciones publicadas) o si salió vacío (sin red al pedirlo: al volver la
 * red las entradas deben aparecer sin reiniciar la app).
 */
export function indiceCaducado(cache: { t: number; vacio: boolean }, ahora: number): boolean {
  return cache.vacio || ahora - cache.t > VIDA_INDICE_MS
}

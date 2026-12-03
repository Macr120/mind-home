/**
 * Progreso de las entradas de fábrica (spec §7.3–§7.4). Reutiliza la tabla de
 * Aprender (`progresoLeccion`, ya en el sync y con Leitner) con
 * `ambito: 'enciclopedia'` y `leccionId` = id de la entrada. Solo se escribe
 * con pago o en la casa demo: sin eso, nada se guarda.
 */
import { useLiveQuery } from 'dexie-react-hooks'
import { useSesion, uidConPago } from '../cuenta/sesionStore'
import { db, type ProgresoLeccion } from '../data/db'
import { progresoLeccionRepo } from '../data/repository'
import { esDemo } from '../edicion'
import { fechaLocalISO } from '../fechaLocal'
import { debeGuardarProgreso } from './puro'

export const AMBITO_ENCICLOPEDIA = 'enciclopedia'

/** ¿La cuenta pagó algo? (el mismo criterio que abre lo social). */
export function hayPago(): boolean {
  return uidConPago(useSesion.getState()) !== null
}

/** ¿Se guarda el progreso en esta casa? */
export function guardaProgreso(): boolean {
  return debeGuardarProgreso(hayPago(), esDemo())
}

/** Reactivo: cambia al iniciar sesión, pagar o salir. */
export function useGuardaProgreso(): boolean {
  const pago = useSesion((s) => uidConPago(s) !== null)
  return debeGuardarProgreso(pago, esDemo())
}

const filaDe = (id: string) => db.progresoLeccion.where('[ambito+leccionId]').equals([AMBITO_ENCICLOPEDIA, id]).first()

/** Marca una fecha (`vistaEn` o `practicadaEn`) la primera vez; crea la fila si no existe. */
async function marcar(id: string, pilarId: string, temaId: string, campo: 'vistaEn' | 'practicadaEn') {
  if (!guardaProgreso()) return
  const hoy = fechaLocalISO()
  const fila = await filaDe(id)
  if (fila?.id != null) {
    if (!fila[campo]) await progresoLeccionRepo.update(fila.id, { [campo]: hoy })
    return
  }
  await progresoLeccionRepo.add({
    ambito: AMBITO_ENCICLOPEDIA,
    leccionId: id,
    pilarId,
    temaPilar: temaId,
    caja: 0,
    proximaISO: '9999-12-31',
    intentos: 0,
    aciertos: 0,
    preguntas: 0,
    mejorPuntaje: 0,
    [campo]: hoy,
  })
}

export const marcarVista = (id: string, pilarId: string, temaId: string) => marcar(id, pilarId, temaId, 'vistaEn')
export const marcarPracticada = (id: string, pilarId: string, temaId: string) => marcar(id, pilarId, temaId, 'practicadaEn')

/** Progreso de todas las entradas de fábrica, por id de entrada. */
export function useProgresoEnciclopedia(): Map<string, ProgresoLeccion> | undefined {
  return useLiveQuery(async () => {
    const filas = await db.progresoLeccion.where('ambito').equals(AMBITO_ENCICLOPEDIA).toArray()
    return new Map(filas.map((f) => [f.leccionId, f]))
  }, [])
}

/** Ids de las entradas cuyo repaso espaciado ya venció. */
export async function vencidasEnciclopedia(): Promise<string[]> {
  const hoy = fechaLocalISO()
  const filas = await db.progresoLeccion.where('ambito').equals(AMBITO_ENCICLOPEDIA).toArray()
  return filas.filter((f) => f.completadaEn && f.proximaISO <= hoy).map((f) => f.leccionId)
}

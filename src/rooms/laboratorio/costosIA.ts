import type { OperacionIA } from '../../core/cuenta/catalogoIA'

/** Color de la app. */
export const COLOR_FABRICA = '#2bb3a3'
/**
 * Con el que se pinta la app: el color del CUARTO abierto (lo baja `RoomOverlay`
 * en `--ui-app`) y, fuera de él, el de fábrica.
 */
export const COLOR = `var(--ui-app, ${COLOR_FABRICA})`

/** Lo único con IA del cuarto: la pista socrática en un ejercicio. */
export const OP_TUTOR: OperacionIA = {
  id: 'laboratorio.tutor',
  clave: 'ia.op.laboratorio.tutor',
  es: 'Pista del tutor en un ejercicio',
  dondeClave: 'ia.donde.laboratorio.aprender',
  dondeEs: 'Aprender · Práctica',
  partes: [{ op: 'texto' }],
}

export const OPERACIONES_IA: OperacionIA[] = [OP_TUTOR]

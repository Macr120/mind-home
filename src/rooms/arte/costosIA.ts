import type { OperacionIA } from '../../core/cuenta/catalogoIA'

/** Lo que cuesta la IA en el Studio de arte. */

const OP_GENERAR: OperacionIA = {
  id: 'arte.generar',
  clave: 'ia.op.arte.generar',
  es: 'Generar un dibujo desde una descripción',
  dondeClave: 'ia.donde.arte.editor',
  dondeEs: 'Galería · Editor · botón ✨',
  partes: [{ op: 'imagen' }],
}

const OP_REINTERPRETAR: OperacionIA = {
  id: 'arte.reinterpretar',
  clave: 'ia.op.arte.reinterpretar',
  es: 'Reinterpretar el lienzo (tu dibujo como referencia)',
  dondeClave: 'ia.donde.arte.editor',
  dondeEs: 'Galería · Editor · botón ✨',
  notaClave: 'ia.op.arte.reinterpretar.nota',
  notaEs: 'Tu lienzo viaja como imagen de referencia (img2img).',
  partes: [{ op: 'imagen' }],
}

/** La pista socrática del tutor en un ejercicio de Aprender. */
export const OP_TUTOR: OperacionIA = {
  id: 'arte.tutor',
  clave: 'ia.op.arte.tutor',
  es: 'Pista del tutor en un ejercicio',
  dondeClave: 'ia.donde.arte.aprender',
  dondeEs: 'Aprender · Práctica',
  partes: [{ op: 'texto' }],
}

export const OPERACIONES_IA: OperacionIA[] = [OP_GENERAR, OP_REINTERPRETAR, OP_TUTOR]

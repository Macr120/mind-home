import { crearUsoContenido } from '../../../_shared/aprendizaje/contenidoRuta'
import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'
import { CONTENIDO_ES } from './contenido'

/** Teoría y bancos en el idioma activo; cada `contenido.<xx>.ts` baja solo cuando hace falta. */
export const useContenidoPsicologia = crearUsoContenido(CONTENIDO_ES, import.meta.glob<{ CONTENIDO: Partial<ContenidoRuta> }>('./contenido.*.ts'))

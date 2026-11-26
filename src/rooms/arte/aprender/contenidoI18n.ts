import { crearUsoContenido } from '../../_shared/aprendizaje/contenidoRuta'
import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'
import { CONTENIDO_ES } from './contenido'

/** Teoría, bancos y guías en el idioma activo; cada `contenido.<xx>.ts` baja solo cuando hace falta. */
export const useContenidoRuta = crearUsoContenido(CONTENIDO_ES, import.meta.glob<{ CONTENIDO: Partial<ContenidoRuta> }>('./contenido.*.ts'))

import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA, OPERACIONES_IA } from './costosIA'
import { esencialTaller } from './tutorial.meta'

// La app 2D (con su ruta y su contenido) se descarga al entrar al cuarto.
const TallerApp = lazy(() => import('./TallerApp').then((m) => ({ default: m.TallerApp })))

/**
 * El Taller: la ruta de oficios y tecnología (electricidad, medir y herramientas)
 * con teoría corta, cálculos de verdad y rondas que se corrigen solas.
 * El progreso vive en las tablas genéricas del kit (`progresoLeccion`,
 * `practicasAprender`) con `ambito: 'taller'`; el cuarto no tiene tablas propias.
 */
const taller: Plantilla = {
  id: 'taller',
  nombre: 'Taller · Oficios',
  icon: '🛠️',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: TallerApp,
  esencial: esencialTaller,
  operacionesIA: OPERACIONES_IA,
  comandos: [
    {
      seccion: 'aprender',
      etiqueta: 'Aprender oficios',
      nombres: ['aprender electricidad', 'practicar oficios', 'lecciones de oficios', 'aprender carpinteria', 'ley de ohm', 'aprender oficios'],
    },
  ],
}

export default taller

import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA, OPERACIONES_IA } from './costosIA'
import { esencialMuseo } from './tutorial.meta'

// La app 2D (con su ruta y su contenido) se descarga al entrar al cuarto.
const MuseoApp = lazy(() => import('./MuseoApp').then((m) => ({ default: m.MuseoApp })))

/**
 * El Museo: la ruta de historia y humanidades (mundo antiguo, edad moderna, patrimonio)
 * con teoría corta, preguntas y líneas del tiempo que se corrigen solas.
 * El progreso vive en las tablas genéricas del kit (`progresoLeccion`,
 * `practicasAprender`) con `ambito: 'museo'`; el cuarto no tiene tablas propias.
 */
const museo: Plantilla = {
  id: 'museo',
  nombre: 'Museo · Historia',
  icon: '🏛️',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: MuseoApp,
  esencial: esencialMuseo,
  operacionesIA: OPERACIONES_IA,
  comandos: [
    {
      seccion: 'aprender',
      etiqueta: 'Aprender historia',
      nombres: ['aprender historia', 'practicar historia', 'lecciones de historia', 'estudiar historia', 'preguntas de historia'],
    },
  ],
}

export default museo

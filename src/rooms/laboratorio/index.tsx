import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA, OPERACIONES_IA } from './costosIA'
import { esencialLaboratorio } from './tutorial.meta'

// La app 2D (con su ruta y su contenido) se descarga al entrar al cuarto.
const LaboratorioApp = lazy(() => import('./LaboratorioApp').then((m) => ({ default: m.LaboratorioApp })))

/**
 * El Laboratorio: la ruta de ciencias naturales (materia, movimiento y energía, la vida)
 * con teoría corta, ejemplos resueltos y rondas que se corrigen solas.
 * El progreso vive en las tablas genéricas del kit (`progresoLeccion`,
 * `practicasAprender`) con `ambito: 'laboratorio'`; el cuarto no tiene tablas propias.
 */
const laboratorio: Plantilla = {
  id: 'laboratorio',
  nombre: 'Laboratorio · Ciencias',
  icon: '🧪',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: LaboratorioApp,
  esencial: esencialLaboratorio,
  operacionesIA: OPERACIONES_IA,
  comandos: [
    {
      seccion: 'aprender',
      etiqueta: 'Aprender ciencias',
      nombres: ['aprender ciencias', 'practicar ciencias', 'lecciones de ciencias', 'aprender fisica', 'aprender quimica', 'aprender biologia', 'ejercicios de fisica'],
    },
  ],
}

export default laboratorio

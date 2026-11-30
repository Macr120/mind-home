import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA } from './costosIA'
import { esencialLaboratorio } from './tutorial.meta'

// La app 2D (con sus escenas 3D, que bajan aparte) se descarga al entrar al cuarto.
const LaboratorioApp = lazy(() => import('./LaboratorioApp').then((m) => ({ default: m.LaboratorioApp })))

/**
 * El Laboratorio: experimentos científicos en 3D (física, química, biología y
 * matemáticas) con controles y números en vivo. No guarda datos. La ruta de
 * ciencias naturales que vivía aquí ahora se estudia solo desde Biblioteca ·
 * Aprender; sus datos siguen en `rooms/laboratorio/aprender/` con el ámbito `laboratorio`.
 */
const laboratorio: Plantilla = {
  id: 'laboratorio',
  nombre: 'Laboratorio · Experimentos',
  icon: '🧪',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: LaboratorioApp,
  esencial: esencialLaboratorio,
  comandos: [
    {
      seccion: 'fisica',
      etiqueta: 'Experimentos de física',
      nombres: ['experimentos de fisica', 'pendulo', 'tiro parabolico', 'resorte', 'ley de hooke'],
    },
    {
      seccion: 'quimica',
      etiqueta: 'Experimentos de química',
      nombres: ['experimentos de quimica', 'modelo atomico', 'ver un atomo', 'moleculas en 3d', 'ley de los gases'],
    },
    {
      seccion: 'biologia',
      etiqueta: 'Experimentos de biología',
      nombres: ['experimentos de biologia', 'ver una celula', 'partes de la celula', 'adn en 3d', 'depredador y presa'],
    },
    {
      seccion: 'matematicas',
      etiqueta: 'Experimentos de matemáticas',
      nombres: ['experimentos de matematicas', 'funciones en 3d', 'volumen de solidos', 'circulo trigonometrico', 'seno y coseno'],
    },
    {
      seccion: 'tierra',
      etiqueta: 'Experimentos de la Tierra y el espacio',
      nombres: ['sistema solar', 'planetas', 'estaciones del ano', 'fases de la luna', 'placas tectonicas', 'tierra y espacio'],
    },
  ],
}

export default laboratorio

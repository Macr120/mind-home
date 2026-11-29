import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA } from './costosIA'
import { esencialMuseo } from './tutorial.meta'

// La app 2D (con su catálogo) se descarga al entrar al cuarto.
const MuseoApp = lazy(() => import('./MuseoApp').then((m) => ({ default: m.MuseoApp })))

/**
 * El Museo: colección universal de arte, literatura y música de uso libre
 * (salas curadas, buscador en catálogos abiertos y «Mi colección»). La ruta de
 * historia que vivía aquí ahora se estudia solo desde Biblioteca · Aprender;
 * sus datos siguen en `rooms/museo/aprender/` con el ámbito `museo`.
 */
const museo: Plantilla = {
  id: 'museo',
  nombre: 'Museo · Colección',
  icon: '🏛️',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: MuseoApp,
  esencial: esencialMuseo,
  comandos: [
    {
      seccion: 'salas',
      etiqueta: 'Ver las salas del museo',
      nombres: ['ver arte', 'salas del museo', 'ver pinturas', 'coleccion de arte', 'obras de arte'],
    },
    {
      seccion: 'buscar',
      etiqueta: 'Buscar obras de uso libre',
      nombres: ['buscar obras', 'buscar arte', 'buscar libros libres', 'buscar musica clasica', 'dominio publico'],
    },
    {
      seccion: 'mia',
      etiqueta: 'Mi colección',
      nombres: ['mi coleccion', 'obras guardadas', 'mis obras favoritas'],
    },
  ],
}

export default museo

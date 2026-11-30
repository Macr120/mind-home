import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA } from './costosIA'
import { esencialTaller } from './tutorial.meta'

// La app 2D (con sus escenas 3D, que bajan aparte) se descarga al entrar al cuarto.
const TallerApp = lazy(() => import('./TallerApp').then((m) => ({ default: m.TallerApp })))

/**
 * El Taller: máquinas en 3D para entender cómo funcionan (máquinas simples,
 * mecanismos y vehículos), retos que se comprueban solos y un constructor para
 * armar las tuyas. Lo que armas y los retos superados viajan con la cuenta
 * (tablas `maquinasTaller`/`retosTaller`, `maquinas/misDisenos.ts`). La ruta de oficios que vivía
 * aquí ahora se estudia solo desde Biblioteca · Aprender; sus datos siguen en
 * `rooms/taller/aprender/` con el ámbito `taller`.
 */
const taller: Plantilla = {
  id: 'taller',
  nombre: 'Taller · Máquinas',
  icon: '🛠️',
  categoria: 'mente',
  color: COLOR_FABRICA,
  App: TallerApp,
  esencial: esencialTaller,
  comandos: [
    {
      seccion: 'maquinas',
      etiqueta: 'Ver cómo funcionan las máquinas',
      nombres: ['ver maquinas', 'maquinas simples', 'como funciona una bicicleta', 'como funciona una moto', 'engranajes', 'palanca', 'poleas'],
    },
    {
      seccion: 'retos',
      etiqueta: 'Hacer un reto de máquinas',
      nombres: ['retos de maquinas', 'reto del taller', 'desafio de engranajes', 'retos taller'],
    },
    {
      seccion: 'crear',
      etiqueta: 'Crear una máquina',
      nombres: ['crear maquina', 'armar una maquina', 'construir maquina', 'disenar maquina', 'armar engranajes'],
    },
  ],
}

export default taller

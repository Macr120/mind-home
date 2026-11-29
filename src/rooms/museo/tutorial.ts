/**
 * ESENCIAL del Museo: corre en la casa real y no crea datos. Recorre las salas,
 * el buscador y «Mi colección» pulsando sus pestañas.
 */
import { abrirApp } from '../../core/abrirApp'
import { clickTut, esperarTut } from '../../core/tutorial/dom'
import type { CuerpoTutorial, TextoTut } from '../../core/tutorial/tipos'

const T = (clave: string, es: string): TextoTut => ({ clave, es })

const aPestana = (tab: string, ancla: string) => async () => {
  if (clickTut(`museo.tab.${tab}`)) await esperarTut(ancla, 3000)
}

export const cuerpoEsencial: CuerpoTutorial = {
  preparar: () => {
    abrirApp('museo')
  },
  pasos: [
    {
      titulo: T('tut.app-museo--esencial.1.titulo', 'Tu museo universal'),
      texto: T(
        'tut.app-museo--esencial.1.texto',
        'Pinturas, esculturas, libros y música de dominio público o con licencia libre: todo se mira, se lee y se escucha gratis, sin créditos.',
      ),
    },
    {
      sel: 'museo.salas',
      titulo: T('tut.app-museo--esencial.2.titulo', 'Las salas'),
      texto: T(
        'tut.app-museo--esencial.2.texto',
        'Nueve salas curadas, de las épocas de la pintura a la escultura, los clásicos de la literatura y la música. Toca una obra para ver su ficha, ampliarla, escucharla o abrir el texto.',
      ),
      alEntrar: aPestana('salas', 'museo.salas'),
    },
    {
      sel: 'museo.tab.buscar',
      titulo: T('tut.app-museo--esencial.3.titulo', 'Buscar'),
      texto: T(
        'tut.app-museo--esencial.3.texto',
        'Busca más obras en catálogos abiertos: arte del Cleveland Museum of Art y The Met, libros de Wikisource en tu idioma y grabaciones de Wikimedia Commons.',
      ),
    },
    {
      sel: 'museo.tab.mia',
      titulo: T('tut.app-museo--esencial.4.titulo', 'Mi colección'),
      texto: T(
        'tut.app-museo--esencial.4.texto',
        'El corazón de cada ficha guarda la obra aquí, para volver a ella cuando quieras.',
      ),
    },
  ],
}

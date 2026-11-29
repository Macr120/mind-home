import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos viven en `tutorial.ts`, que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialMuseo: TutorialDef = fichaEsencial(
  'museo',
  T(
    'tut.app-museo--esencial.resumen',
    'El Museo es una colección universal de arte, literatura y música de dominio público o con licencia libre. Tiene nueve salas curadas —del Renacimiento a Asia y las Américas, escultura, clásicos de la literatura y música—, un buscador en catálogos abiertos de museos, Wikisource y Wikimedia Commons, y «Mi colección» con lo que guardas.',
  ),
  () => import('./tutorial').then((m) => m.cuerpoEsencial as CuerpoTutorial),
)

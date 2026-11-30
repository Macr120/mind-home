import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos viven en `tutorial.ts`, que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialLaboratorio: TutorialDef = fichaEsencial(
  'laboratorio',
  T(
    'tut.app-laboratorio--esencial.resumen',
    'El Laboratorio es para hacer experimentos científicos en 3D: 26 en cinco pestañas, Física, Química, Biología, Matemáticas y Tierra y espacio. Van del péndulo y los circuitos al pH, la herencia, los fractales y los eclipses. Cambias los controles y ves qué pasa con los números en vivo.',
  ),
  () => import('./tutorial').then((m) => m.cuerpoEsencial as CuerpoTutorial),
)

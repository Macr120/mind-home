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
    'El Laboratorio es para hacer experimentos científicos en 3D. En Física: péndulo, tiro parabólico y resorte; en Química: el átomo, moléculas y gases; en Biología: la célula, el ADN y depredador y presa; en Matemáticas: funciones en 3D, sólidos y el círculo trigonométrico; y en Tierra y espacio: el sistema solar, las estaciones, las fases de la Luna y las placas tectónicas. Cambias los controles y ves qué pasa con los números en vivo.',
  ),
  () => import('./tutorial').then((m) => m.cuerpoEsencial as CuerpoTutorial),
)

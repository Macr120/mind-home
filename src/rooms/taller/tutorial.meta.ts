import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos viven en `tutorial.ts`, que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialTaller: TutorialDef = fichaEsencial(
  'taller',
  T(
    'tut.app-taller--esencial.resumen',
    'El Taller es para entender cómo funcionan las máquinas en 3D. En «Máquinas» están las seis máquinas simples, mecanismos como engranajes, bandas, pistones y levas, y una bicicleta y una moto, todas animadas y explicadas. En «Retos» hay diez metas que se comprueban solas. En «Crear» armas las tuyas con motores, manivelas, engranajes, cadenas, poleas y ruedas, y ves sus vueltas, su fuerza y su velocidad.',
  ),
  () => import('./tutorial').then((m) => m.cuerpoEsencial as CuerpoTutorial),
)

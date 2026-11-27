import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos son los de la pestaña Aprender (`_shared/aprendizaje/tutorialAprender.ts`),
 * que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialLaboratorio: TutorialDef = fichaEsencial(
  'laboratorio',
  T('tut.app-laboratorio--esencial.resumen', 'El Laboratorio es una ruta de ciencias naturales en cinco unidades: la materia, movimiento y energía, la vida, reacciones químicas, y calor, ondas y luz. Cada lección trae teoría corta, un ejemplo resuelto y una ronda de preguntas y cálculos que se corrigen solos, con la solución paso a paso.'),
  () =>
    import('../_shared/aprendizaje/tutorialAprender').then(
      (m): CuerpoTutorial =>
        m.cuerpoAprender(
          'laboratorio',
          [T('tut.app-laboratorio--esencial.1.titulo', 'Tu laboratorio de ciencias'), T('tut.app-laboratorio--esencial.1.texto', 'Cinco unidades de ciencias naturales: la materia, movimiento y energía, la vida, reacciones químicas, y calor, ondas y luz. Todo está abierto: el orden es una sugerencia.')],
          [T('tut.app-computo--aprender.4.titulo', 'Dentro de una lección'), T('tut.app-laboratorio--esencial.4.texto', 'Primero la teoría con su fórmula y un ejemplo resuelto; luego una ronda de 8 preguntas y cálculos con números nuevos cada vez, y con 6 aciertos se aprueba. «Ver pasos» enseña la solución gratis, y «Pedir pista» le pide al tutor una pista sin darte la respuesta (usa créditos).')],
        ),
    ),
)

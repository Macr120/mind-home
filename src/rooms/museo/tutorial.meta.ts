import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos son los de la pestaña Aprender (`_shared/aprendizaje/tutorialAprender.ts`),
 * que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialMuseo: TutorialDef = fichaEsencial(
  'museo',
  T('tut.app-museo--esencial.resumen', 'El Museo es una ruta de historia y humanidades en cinco unidades: el mundo antiguo, la Edad Media, la edad moderna, el mundo desde 1945, y patrimonio y memoria. Cada lección trae teoría corta, un ejemplo y una ronda de preguntas y de «¿Qué ocurrió primero?» que se corrigen solas.'),
  () =>
    import('../_shared/aprendizaje/tutorialAprender').then(
      (m): CuerpoTutorial =>
        m.cuerpoAprender(
          'museo',
          [T('tut.app-museo--esencial.1.titulo', 'Tu museo de historia'), T('tut.app-museo--esencial.1.texto', 'Cinco unidades: el mundo antiguo, la Edad Media, la edad moderna, el mundo desde 1945, y patrimonio y memoria. Todo está abierto: el orden es una sugerencia.')],
          [T('tut.app-computo--aprender.4.titulo', 'Dentro de una lección'), T('tut.app-museo--esencial.4.texto', 'Primero la teoría con un ejemplo; luego una ronda de 8 preguntas, y con 6 aciertos se aprueba. Muchas son «¿Qué ocurrió primero?»: al responder ves el año de cada hecho. «Pedir pista» le pide al tutor una pista sin darte la respuesta (usa créditos).')],
        ),
    ),
)

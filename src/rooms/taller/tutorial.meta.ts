import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Ficha del tutorial de esta app: lo único que entra al bundle de arranque.
 * Los pasos son los de la pestaña Aprender (`_shared/aprendizaje/tutorialAprender.ts`),
 * que solo se descarga al lanzar el tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

export const esencialTaller: TutorialDef = fichaEsencial(
  'taller',
  T('tut.app-taller--esencial.resumen', 'El Taller es una ruta de oficios para la casa en cuatro unidades: electricidad en casa; medir, cortar y pintar; agua, madera y concreto; y energía y redes. Cada lección trae teoría corta, un ejemplo resuelto y una ronda de preguntas y cálculos prácticos que se corrigen solos.'),
  () =>
    import('../_shared/aprendizaje/tutorialAprender').then(
      (m): CuerpoTutorial =>
        m.cuerpoAprender(
          'taller',
          [T('tut.app-taller--esencial.1.titulo', 'Tu taller'), T('tut.app-taller--esencial.1.texto', 'Cuatro unidades de oficios para la casa: electricidad; medir, cortar y pintar; agua, madera y concreto; y energía y redes. Todo está abierto: el orden es una sugerencia.')],
          [T('tut.app-computo--aprender.4.titulo', 'Dentro de una lección'), T('tut.app-taller--esencial.4.texto', 'Primero la teoría con su fórmula y un ejemplo; luego una ronda de 8 preguntas y cálculos de casa (litros de pintura, piezas por tabla, paneles solares…), y con 6 aciertos se aprueba. «Ver pasos» enseña la solución gratis, y «Pedir pista» le pide al tutor una pista (usa créditos).')],
        ),
    ),
)

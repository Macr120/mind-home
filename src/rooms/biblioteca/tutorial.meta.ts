import type { CuerpoTutorial, TextoTut, TutorialDef } from '../../core/tutorial/tipos'
import { fichaEsencial } from '../../core/tutorial/esencial'

/**
 * Fichas de los tutoriales de esta app: id, título y resumen. Es lo único que
 * entra al bundle de arranque (el selector las pinta y su medidor de zonas las
 * lee cada 200 ms); los pasos viven en `tutorial.ts`, que solo se descarga al
 * lanzar un tour.
 */

const T = (clave: string, es: string): TextoTut => ({ clave, es })

/** El `keyof` valida en compilación que el cuerpo exista con ese nombre. */
const tour = (
  id: string,
  titulo: TextoTut,
  resumen: TextoTut,
  cuerpo: keyof typeof import('./tutorial'),
): TutorialDef => ({
  id,
  titulo,
  resumen,
  cargar: () => import('./tutorial').then((m) => m[cuerpo] as CuerpoTutorial),
})

const flujoEnciclopedia = tour(
  'app-biblioteca--enciclopedia',
  T('tut.app-biblioteca--enciclopedia.titulo', 'La enciclopedia propia'),
  T(
    'tut.app-biblioteca--enciclopedia.resumen',
    'Todo lo que aprendes se archiva en un árbol por campo del conocimiento: fichas con resumen y puntos clave que puedes ilustrar.',
  ),
  'cuerpoEnciclopedia',
)

const flujoCharlas = tour(
  'app-biblioteca--charlas',
  T('tut.app-biblioteca--charlas.titulo', 'Charlar y destilar'),
  T(
    'tut.app-biblioteca--charlas.resumen2',
    'Preguntas al Sabio sobre cualquier tema y la charla se archiva sola: se clasifica en tu árbol y sale ya destilada como ficha de la enciclopedia.',
  ),
  'cuerpoCharlas',
)

const flujoEstudio = tour(
  'app-biblioteca--estudio',
  T('tut.app-biblioteca--estudio.titulo', 'Estudiar y planear'),
  T(
    'tut.app-biblioteca--estudio.resumen',
    'El temporizador registra cuánto estudias —de corrido o a pomodoros— y el plan de estudio reparte tus metas en el calendario.',
  ),
  'cuerpoEstudio',
)

const flujoResumen = tour(
  'app-biblioteca--resumen',
  T('tut.app-biblioteca--resumen.titulo', 'El panorama del año'),
  T(
    'tut.app-biblioteca--resumen.resumen2',
    'Debajo del reloj de Estudio, todo en una pantalla: cuántas entradas tienes por campo, cuánto has estudiado y qué días.',
  ),
  'cuerpoResumen',
)

/** Aprender: los pasos son los comunes de las rutas (`_shared/aprendizaje/tutorialAprender.ts`). */
const flujoAprender: TutorialDef = {
  id: 'app-biblioteca--aprender',
  titulo: T('tut.app-biblioteca--aprender.titulo', 'Aprender y practicar'),
  resumen: T(
    'tut.app-biblioteca--aprender.resumen3',
    'Los 12 campos del conocimiento en un solo sitio: cada uno con su ruta de teoría y ejercicios, unidades con su guía y rondas que se corrigen solas.',
  ),
  cargar: () =>
    import('../_shared/aprendizaje/tutorialAprender').then(
      (m): CuerpoTutorial =>
        m.cuerpoAprender(
          'biblioteca',
          [
            T('tut.app-biblioteca--aprender.1.titulo', 'Aprender en la Biblioteca'),
            T('tut.app-biblioteca--aprender.1.texto3', 'Al entrar ves los 12 campos con tu avance; toca uno para abrir su ruta por unidades, con su guía. Todo está abierto: el orden es una sugerencia, y lo que practiques en otros cuartos cuenta aquí también.'),
          ],
          [
            T('tut.app-computo--aprender.4.titulo', 'Dentro de una lección'),
            T('tut.app-biblioteca--aprender.4.texto2', 'Primero la teoría con un ejemplo resuelto; luego una ronda de 8 preguntas y cálculos (cálculos como el pulso o el repaso espaciado), y con 6 aciertos se aprueba. «Ver pasos» enseña la solución gratis, y «Pedir pista» le pide al tutor una pista sin darte la respuesta (usa créditos).'),
          ],
          'aprender',
          'salud',
          ['biblioteca.tab.enciclopedia', 'biblioteca.modo.practicar'],
        ),
    ),
}

export const flujosBiblioteca: TutorialDef[] = [flujoEnciclopedia, flujoCharlas, flujoEstudio, flujoAprender, flujoResumen]

/** Esencial: recorre los cuatro menús en la casa real, sin necesitar datos. */
export const esencialBiblioteca: TutorialDef = fichaEsencial(
  'biblioteca',
  T(
    'tut.app-biblioteca--esencial.resumen',
    'La biblioteca es tu enciclopedia personal, en cuatro menús: Charlas (preguntas al Sabio y cada conversación se archiva y se destila en ficha), Enciclopedia (el árbol donde vive lo aprendido, por campo del conocimiento), Estudio (el temporizador simple o pomodoro, que registra cada sesión) y Resumen (cuánto has escrito y cuánto has estudiado).',
  ),
  () => import('./tutorial').then((m) => m.cuerpoEsencial as CuerpoTutorial),
)

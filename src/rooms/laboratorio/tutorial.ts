/**
 * ESENCIAL del Laboratorio: corre en la casa real y no crea datos. Recorre las
 * mesas de experimentos pulsando sus pestañas.
 */
import { abrirApp } from '../../core/abrirApp'
import { clickTut, esperarTut } from '../../core/tutorial/dom'
import type { CuerpoTutorial, TextoTut } from '../../core/tutorial/tipos'

const T = (clave: string, es: string): TextoTut => ({ clave, es })

const aPestana = (tab: string) => async () => {
  if (clickTut(`laboratorio.tab.${tab}`)) await esperarTut('laboratorio.mesa', 3000)
}

export const cuerpoEsencial: CuerpoTutorial = {
  preparar: () => {
    abrirApp('laboratorio')
  },
  pasos: [
    {
      titulo: T('tut.app-laboratorio--esencial.1.titulo', 'Tu laboratorio'),
      texto: T(
        'tut.app-laboratorio--esencial.1.texto',
        'Aquí haces experimentos científicos en 3D: cambias los controles y ves qué pasa, con los números en vivo. Es local y gratis.',
      ),
    },
    {
      sel: 'laboratorio.mesa',
      titulo: T('tut.app-laboratorio--esencial.2.titulo', 'Física y química'),
      texto: T(
        'tut.app-laboratorio--esencial.2.texto',
        'Péndulo, tiro parabólico, resorte, luz que se dobla y circuitos; el átomo, moléculas en 3D, un gas en una caja, el pH y los estados del agua.',
      ),
      alEntrar: aPestana('quimica'),
    },
    {
      sel: 'laboratorio.mesa',
      titulo: T('tut.app-laboratorio--esencial.3.titulo', 'Biología y matemáticas'),
      texto: T(
        'tut.app-laboratorio--esencial.3.texto',
        'La célula por dentro, el ADN, conejos y zorros, la herencia de Mendel y la selección natural; funciones en 3D, sólidos, el círculo trigonométrico, probabilidad con dados y fractales.',
      ),
      alEntrar: aPestana('biologia'),
    },
    {
      sel: 'laboratorio.mesa',
      titulo: T('tut.app-laboratorio--esencial.5.titulo', 'Tierra y espacio'),
      texto: T(
        'tut.app-laboratorio--esencial.5.texto',
        'El sistema solar con los tiempos reales de cada planeta, las estaciones, las fases de la Luna, las placas tectónicas, los eclipses y el ciclo del agua.',
      ),
      alEntrar: aPestana('tierra'),
    },
    {
      sel: 'laboratorio.mesa',
      titulo: T('tut.app-laboratorio--esencial.4.titulo', 'Dentro de un experimento'),
      texto: T(
        'tut.app-laboratorio--esencial.4.texto',
        'Arrastra para girar la escena, mueve los controles y compara los números. Cada experimento explica qué pasa, trae dos retos para probar y dónde lo ves en la vida diaria. La teoría con ejercicios está en Biblioteca · Aprender.',
      ),
    },
  ],
}

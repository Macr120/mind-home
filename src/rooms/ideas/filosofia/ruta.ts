import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de filosofía del cuarto Ideas: solo estructura e ids. Los textos,
 * los bancos y las fechas están en `contenido.ts` (y sus traducciones).
 * Unidades: las grandes preguntas, conocer y razonar, y ética y sociedad.
 */
export const RUTA_FILOSOFIA: Ruta = {
  ambito: 'ideas',
  pilarId: 'filosofia',
  unidades: [
    {
      id: 'preguntas',
      temaPilar: 'fil-ser',
      lecciones: [
        { id: 'fil-que-es', generadores: ['banco', 'fechas'] },
        { id: 'fil-mente', generadores: ['banco'], temaPilar: 'fil-mente' },
        { id: 'fil-libertad', generadores: ['banco'], temaPilar: 'fil-libre' },
      ],
    },
    {
      id: 'conocer',
      temaPilar: 'fil-conocimiento',
      lecciones: [
        { id: 'fil-logica', generadores: ['banco'] },
        { id: 'fil-saber', generadores: ['banco'], temaPilar: 'fil-escepticismo' },
        { id: 'fil-ciencia', generadores: ['banco'], temaPilar: 'fil-ciencia-fil' },
      ],
    },
    {
      id: 'etica',
      temaPilar: 'fil-moral',
      lecciones: [
        { id: 'fil-moral', generadores: ['banco'] },
        { id: 'fil-justicia', generadores: ['banco'], temaPilar: 'fil-justicia' },
        { id: 'fil-bioetica', generadores: ['banco'], temaPilar: 'fil-bioetica' },
      ],
    },
  ],
}

import type { Ruta } from '../../../../core/aprendizaje/tipos'

/**
 * La ruta de salud de la Biblioteca: solo estructura e ids. Los textos y los
 * bancos están en `contenido.ts` (y sus traducciones); los cálculos, en
 * `generadores.ts`. Unidades: el cuerpo humano, nutrición, y prevención y
 * primeros auxilios.
 */
export const RUTA_SALUD: Ruta = {
  ambito: 'biblioteca',
  pilarId: 'salud',
  unidades: [
    {
      id: 'cuerpo',
      temaPilar: 'sal-cuerpo',
      lecciones: [
        { id: 'sal-sistemas', generadores: ['banco'] },
        { id: 'sal-corazon', generadores: ['pulso', 'banco'] },
        { id: 'sal-cerebro', generadores: ['banco'], temaPilar: 'sal-neuro' },
      ],
    },
    {
      id: 'nutricion',
      temaPilar: 'sal-nutricion',
      lecciones: [
        { id: 'sal-macros', generadores: ['kcal', 'banco'] },
        { id: 'sal-imc', generadores: ['imc', 'banco'] },
        { id: 'sal-micros', generadores: ['banco'] },
      ],
    },
    {
      id: 'prevencion',
      temaPilar: 'sal-prevencion',
      lecciones: [
        { id: 'sal-habitos', generadores: ['banco'] },
        { id: 'sal-vacunas', generadores: ['banco'], temaPilar: 'sal-salud-pub' },
        { id: 'sal-auxilios', generadores: ['rcp', 'banco'] },
      ],
    },
  ],
}

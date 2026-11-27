import type { Ruta } from '../../../../core/aprendizaje/tipos'

/**
 * La ruta de psicología de la Biblioteca: solo estructura e ids. Los textos y
 * los bancos están en `contenido.ts` (y sus traducciones); el cálculo del repaso
 * espaciado, en `generadores.ts`. Unidades: la mente, desarrollo y personalidad,
 * y emociones y salud mental.
 */
export const RUTA_PSICOLOGIA: Ruta = {
  ambito: 'biblioteca',
  pilarId: 'psicologia',
  unidades: [
    {
      id: 'mente',
      temaPilar: 'psi-memoria',
      lecciones: [
        { id: 'psi-atencion', generadores: ['banco'], temaPilar: 'psi-percepcion' },
        { id: 'psi-memoria', generadores: ['banco'] },
        { id: 'psi-aprender', generadores: ['repaso', 'banco'] },
      ],
    },
    {
      id: 'desarrollo',
      temaPilar: 'psi-personalidad',
      lecciones: [
        { id: 'psi-infancia', generadores: ['banco'], temaPilar: 'psi-infancia' },
        { id: 'psi-personalidad', generadores: ['banco'] },
        { id: 'psi-social', generadores: ['banco'], temaPilar: 'psi-social-psi' },
      ],
    },
    {
      id: 'bienestar',
      temaPilar: 'psi-clinica-gen',
      lecciones: [
        { id: 'psi-emociones', generadores: ['banco'] },
        { id: 'psi-estres', generadores: ['banco'] },
        { id: 'psi-ayuda', generadores: ['banco'] },
      ],
    },
  ],
}

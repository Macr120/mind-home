import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de ciencias del Laboratorio: solo estructura e ids. Los textos y los
 * bancos de preguntas están en `contenido.ts` (y sus traducciones); los
 * cálculos con números, en `generadores.ts`. Unidades: materia, movimiento, vida, reacciones químicas y calor, ondas y luz.
 */
export const RUTA_CIENCIAS: Ruta = {
  ambito: 'laboratorio',
  pilarId: 'naturales',
  unidades: [
    {
      id: 'materia',
      temaPilar: 'nat-inorg',
      lecciones: [
        { id: 'lab-estados', generadores: ['banco', 'densidad'] },
        { id: 'lab-atomo', generadores: ['banco'] },
        { id: 'lab-tabla', generadores: ['banco'] },
      ],
    },
    {
      id: 'movimiento',
      temaPilar: 'nat-mecanica',
      lecciones: [
        { id: 'lab-velocidad', generadores: ['velocidad', 'banco'] },
        { id: 'lab-fuerza', generadores: ['fuerza', 'banco'] },
        { id: 'lab-energia', generadores: ['energia', 'banco'] },
      ],
    },
    {
      id: 'vida',
      temaPilar: 'nat-celula',
      lecciones: [
        { id: 'lab-celula', generadores: ['banco'] },
        { id: 'lab-adn', generadores: ['banco'], temaPilar: 'nat-genetica' },
      ],
    },
    {
      id: 'quimica',
      temaPilar: 'nat-fisicoquim',
      lecciones: [
        { id: 'lab-reacciones', generadores: ['banco'] },
        { id: 'lab-mol', generadores: ['moles', 'banco'] },
        { id: 'lab-ph', generadores: ['ph', 'banco'] },
      ],
    },
    {
      id: 'ondas',
      temaPilar: 'nat-termodinamica',
      lecciones: [
        { id: 'lab-calor', generadores: ['calor', 'banco'] },
        { id: 'lab-ondas', generadores: ['ondas', 'banco'], temaPilar: 'nat-mecanica' },
        { id: 'lab-luz', generadores: ['banco'], temaPilar: 'nat-mecanica' },
      ],
    },
  ],
}

import type { Ruta } from '../../../../core/aprendizaje/tipos'

/**
 * La ruta de ciencias de la Tierra de la Biblioteca: solo estructura e ids.
 * Los textos y los bancos están en `contenido.ts` (y sus traducciones); los
 * cálculos (sismos, datación, altitud, escalas y husos), en `generadores.ts`.
 * Unidades: el planeta por dentro, tiempo y clima, y océanos y mapas.
 */
export const RUTA_TIERRA: Ruta = {
  ambito: 'biblioteca',
  pilarId: 'tierra',
  unidades: [
    {
      id: 'planeta',
      temaPilar: 'tie-placas',
      lecciones: [
        { id: 'tie-capas', generadores: ['banco'], temaPilar: 'tie-minerales' },
        { id: 'tie-sismos', generadores: ['sismo', 'banco'] },
        { id: 'tie-fosiles', generadores: ['datacion', 'banco'], temaPilar: 'tie-paleont' },
      ],
    },
    {
      id: 'atmosfera',
      temaPilar: 'tie-meteorologia',
      lecciones: [
        { id: 'tie-aire', generadores: ['altitud', 'banco'] },
        { id: 'tie-tiempo', generadores: ['banco'] },
        { id: 'tie-clima', generadores: ['banco'], temaPilar: 'tie-climatologia' },
      ],
    },
    {
      id: 'mapas',
      temaPilar: 'tie-cartografia',
      lecciones: [
        { id: 'tie-oceanos', generadores: ['banco'], temaPilar: 'tie-oceanos' },
        { id: 'tie-mapas', generadores: ['escala', 'husos', 'banco'] },
        { id: 'tie-relieve', generadores: ['banco'], temaPilar: 'tie-geomorf' },
      ],
    },
  ],
}

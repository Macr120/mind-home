import type { Ruta } from '../../../../core/aprendizaje/tipos'

/**
 * La ruta de ciencias sociales de la Biblioteca: solo estructura e ids. Los
 * textos, los bancos y las fechas están en `contenido.ts` (y sus traducciones);
 * los cálculos (población, oferta y demanda, inflación), en `generadores.ts`.
 * Unidades: sociedad y cultura, economía, y política y ciudadanía.
 */
export const RUTA_SOCIALES: Ruta = {
  ambito: 'biblioteca',
  pilarId: 'sociales',
  unidades: [
    {
      id: 'sociedad',
      temaPilar: 'soc-estructura',
      lecciones: [
        { id: 'soc-sociedad', generadores: ['banco'] },
        { id: 'soc-cultura', generadores: ['banco'], temaPilar: 'soc-cultura' },
        { id: 'soc-poblacion', generadores: ['poblacion', 'banco'], temaPilar: 'soc-urbano' },
      ],
    },
    {
      id: 'economia',
      temaPilar: 'soc-micro',
      lecciones: [
        { id: 'soc-mercado', generadores: ['equilibrio', 'banco'] },
        { id: 'soc-macro', generadores: ['inflacion', 'banco'], temaPilar: 'soc-macro' },
        { id: 'soc-comercio', generadores: ['banco'], temaPilar: 'soc-comercio' },
      ],
    },
    {
      id: 'politica',
      temaPilar: 'soc-estado',
      lecciones: [
        { id: 'soc-estado', generadores: ['banco'] },
        { id: 'soc-derechos', generadores: ['banco'], temaPilar: 'soc-derechos' },
        { id: 'soc-mundo', generadores: ['banco', 'fechas'], temaPilar: 'soc-relaciones' },
      ],
    },
  ],
}

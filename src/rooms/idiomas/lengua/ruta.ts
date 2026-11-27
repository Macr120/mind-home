import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de lengua y literatura del cuarto Idiomas: solo estructura e ids.
 * Los textos, los bancos y las fechas están en `contenido.ts` (y sus
 * traducciones). Unidades: las palabras y la oración, literatura, y
 * comunicación y argumentación. Va aparte del Leitner por palabra del cuarto.
 */
export const RUTA_LENGUA: Ruta = {
  ambito: 'idiomas',
  pilarId: 'lengua',
  unidades: [
    {
      id: 'palabras',
      temaPilar: 'len-sintaxis',
      lecciones: [
        { id: 'len-categorias', generadores: ['banco'] },
        { id: 'len-oracion', generadores: ['banco'] },
        { id: 'len-significado', generadores: ['banco'], temaPilar: 'len-semantica' },
      ],
    },
    {
      id: 'literatura',
      temaPilar: 'len-generos',
      lecciones: [
        { id: 'len-generos', generadores: ['banco'] },
        { id: 'len-figuras', generadores: ['banco'], temaPilar: 'len-teoria-lit' },
        { id: 'len-clasicos', generadores: ['banco', 'fechas'], temaPilar: 'len-mundo' },
      ],
    },
    {
      id: 'comunicacion',
      temaPilar: 'len-retorica',
      lecciones: [
        { id: 'len-textos', generadores: ['banco'] },
        { id: 'len-argumentar', generadores: ['banco'] },
        { id: 'len-noticias', generadores: ['banco'], temaPilar: 'len-periodismo' },
      ],
    },
  ],
}

import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de historia del Museo: solo estructura e ids. Los textos, los bancos
 * de preguntas y las fechas de cada lección están en `contenido.ts` (y sus
 * traducciones). `fechas` arma «¿qué ocurrió primero?» con los años de la
 * lección. Unidades: mundo antiguo, Edad Media, edad moderna, el mundo desde 1945 y patrimonio.
 */
export const RUTA_HISTORIA: Ruta = {
  ambito: 'museo',
  pilarId: 'humanidades',
  unidades: [
    {
      id: 'antigua',
      temaPilar: 'hum-antigua',
      lecciones: [
        { id: 'mus-origenes', generadores: ['banco', 'fechas'] },
        { id: 'mus-grecia', generadores: ['banco', 'fechas'] },
        { id: 'mus-roma', generadores: ['banco', 'fechas'] },
        { id: 'mus-america', generadores: ['banco', 'fechas'] },
      ],
    },
    {
      id: 'medieval',
      temaPilar: 'hum-antigua',
      lecciones: [
        { id: 'mus-feudal', generadores: ['banco', 'fechas'] },
        { id: 'mus-islam', generadores: ['banco', 'fechas'], temaPilar: 'hum-comparada' },
        { id: 'mus-asia', generadores: ['banco', 'fechas'] },
      ],
    },
    {
      id: 'moderna',
      temaPilar: 'hum-moderna',
      lecciones: [
        { id: 'mus-renacimiento', generadores: ['banco', 'fechas'] },
        { id: 'mus-revoluciones', generadores: ['banco', 'fechas'] },
        { id: 'mus-sigloxx', generadores: ['banco', 'fechas'] },
      ],
    },
    {
      id: 'actual',
      temaPilar: 'hum-moderna',
      lecciones: [
        { id: 'mus-guerrafria', generadores: ['banco', 'fechas'] },
        { id: 'mus-descolonizacion', generadores: ['banco', 'fechas'], temaPilar: 'hum-memoria' },
        { id: 'mus-global', generadores: ['banco', 'fechas'] },
      ],
    },
    {
      id: 'patrimonio',
      temaPilar: 'hum-museos',
      lecciones: [
        { id: 'mus-fuentes', generadores: ['banco'], temaPilar: 'hum-metodo' },
        { id: 'mus-mitos', generadores: ['banco'], temaPilar: 'hum-mito' },
      ],
    },
  ],
}

import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de artes plásticas: solo estructura e ids. La teoría, los bancos de
 * preguntas y los textos de cada guía de dibujo están en `contenido.ts` (y sus
 * traducciones); los trazos de las guías, en `guias.ts`.
 * Unidades: Dibujo, Color y pintura, Fotografía e Historia del arte; las de
 * historia suman `fechas` («¿qué ocurrió primero?» con los años del contenido).
 */
export const RUTA_ARTE: Ruta = {
  ambito: 'arte',
  pilarId: 'artes',
  unidades: [
    {
      id: 'dibujo',
      temaPilar: 'art-pintura',
      lecciones: [
        { id: 'dib-linea', generadores: ['banco'] },
        { id: 'dib-formas', generadores: ['banco'] },
        { id: 'dib-perspectiva', generadores: ['banco'] },
        { id: 'dib-sombra', generadores: ['banco'] },
        { id: 'dib-rostro', generadores: ['banco'] },
      ],
    },
    {
      id: 'color',
      temaPilar: 'art-pintura',
      lecciones: [
        { id: 'col-circulo', generadores: ['banco'] },
        { id: 'col-armonias', generadores: ['banco'] },
        { id: 'col-valor', generadores: ['banco'] },
        { id: 'col-tecnicas', generadores: ['banco'] },
        { id: 'col-composicion', generadores: ['banco'] },
      ],
    },
    {
      id: 'fotografia',
      temaPilar: 'art-fotografia',
      lecciones: [
        { id: 'fot-luz', generadores: ['banco'] },
        { id: 'fot-encuadre', generadores: ['banco'] },
        { id: 'fot-exposicion', generadores: ['banco', 'exposicion'] },
        { id: 'fot-edicion', generadores: ['banco'] },
      ],
    },
    {
      id: 'historia',
      temaPilar: 'art-escultura',
      lecciones: [
        { id: 'his-antiguo', generadores: ['banco', 'fechas'] },
        { id: 'his-clasico', generadores: ['banco', 'fechas'] },
        { id: 'his-renacimiento', generadores: ['banco', 'fechas'] },
        { id: 'his-sigloxix', generadores: ['banco', 'fechas'] },
        { id: 'his-vanguardias', generadores: ['banco', 'fechas'] },
      ],
    },
  ],
}

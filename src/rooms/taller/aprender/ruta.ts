import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de oficios del Taller: solo estructura e ids. Los textos y los
 * bancos están en `contenido.ts` (y sus traducciones); los cálculos, en
 * `generadores.ts`. Etapa A: electricidad de casa y medir, cortar y pintar.
 */
export const RUTA_OFICIOS: Ruta = {
  ambito: 'taller',
  pilarId: 'tecnologia',
  unidades: [
    {
      id: 'electricidad',
      temaPilar: 'tec-electrica',
      lecciones: [
        { id: 'tal-circuitos', generadores: ['banco'] },
        { id: 'tal-ohm', generadores: ['ohm', 'banco'] },
        { id: 'tal-potencia', generadores: ['potencia', 'consumo', 'banco'] },
      ],
    },
    {
      id: 'obra',
      temaPilar: 'tec-mecanica',
      lecciones: [
        { id: 'tal-medidas', generadores: ['pulgadas', 'banco'] },
        { id: 'tal-herramientas', generadores: ['banco'] },
        { id: 'tal-pintura', generadores: ['pintura', 'banco'], temaPilar: 'tec-civil' },
      ],
    },
  ],
}

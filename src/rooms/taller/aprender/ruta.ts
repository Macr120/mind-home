import type { Ruta } from '../../../core/aprendizaje/tipos'

/**
 * La ruta de oficios del Taller: solo estructura e ids. Los textos y los
 * bancos están en `contenido.ts` (y sus traducciones); los cálculos, en
 * `generadores.ts`. Unidades: electricidad de casa; medir, cortar y pintar; agua, madera y concreto; energía y redes.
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
    {
      id: 'mantenimiento',
      temaPilar: 'tec-civil',
      lecciones: [
        { id: 'tal-plomeria', generadores: ['caudal', 'banco'] },
        { id: 'tal-madera', generadores: ['cortes', 'banco'], temaPilar: 'tec-mecanica' },
        { id: 'tal-concreto', generadores: ['mezcla', 'banco'] },
      ],
    },
    {
      id: 'energia',
      temaPilar: 'tec-renovables',
      lecciones: [
        { id: 'tal-solar', generadores: ['solar', 'banco'] },
        { id: 'tal-ahorro', generadores: ['ahorro', 'banco'], temaPilar: 'tec-ambiental' },
        { id: 'tal-redes', generadores: ['banco'], temaPilar: 'tec-redes' },
      ],
    },
  ],
}

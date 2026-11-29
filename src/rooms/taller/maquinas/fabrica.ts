import type { NombreIcono } from '../../../core/ui/iconos/catalogo'
import type { Diseno, Enlace, Pieza } from './modelo'

/**
 * Las máquinas de la pestaña «Máquinas». Las seis máquinas simples tienen su
 * escena propia con controles (`Simples3D.tsx`); los mecanismos son diseños del
 * mismo modelo que el constructor, así que se pueden abrir y modificar ahí.
 */
export type SimpleId = 'palanca' | 'plano' | 'poleas' | 'ruedaEje' | 'tornillo' | 'cuna'
export type MecanismoId = 'engranajes' | 'banda' | 'piston' | 'leva' | 'bicicleta' | 'moto'
export type MaquinaId = SimpleId | MecanismoId

export interface EntradaCatalogo {
  id: MaquinaId
  icono: NombreIcono
  grupo: 'simples' | 'mecanismos' | 'vehiculos'
}

export const CATALOGO: EntradaCatalogo[] = [
  { id: 'palanca', icono: 'balanza', grupo: 'simples' },
  { id: 'plano', icono: 'subir', grupo: 'simples' },
  { id: 'poleas', icono: 'cuerda', grupo: 'simples' },
  { id: 'ruedaEje', icono: 'rueda-fortuna', grupo: 'simples' },
  { id: 'tornillo', icono: 'herramienta', grupo: 'simples' },
  { id: 'cuna', icono: 'cortar', grupo: 'simples' },
  { id: 'engranajes', icono: 'ajustes', grupo: 'mecanismos' },
  { id: 'banda', icono: 'ciclo', grupo: 'mecanismos' },
  { id: 'piston', icono: 'energia', grupo: 'mecanismos' },
  { id: 'leva', icono: 'rotar-der', grupo: 'mecanismos' },
  { id: 'bicicleta', icono: 'bici', grupo: 'vehiculos' },
  { id: 'moto', icono: 'moto', grupo: 'vehiculos' },
]

export const esSimple = (id: MaquinaId): id is SimpleId =>
  CATALOGO.find((c) => c.id === id)?.grupo === 'simples'

const P = (id: string, tipo: Pieza['tipo'], x: number, y: number, capa: number, extra: Partial<Pieza> = {}): Pieza => ({
  id,
  tipo,
  x,
  y,
  capa,
  ...extra,
})
const B = (id: string, x: number, y: number, x2: number, y2: number): Pieza => ({ id, tipo: 'barra', x, y, x2, y2, capa: 0 })
const E = (id: string, tipo: Enlace['tipo'], a: string, b: string): Enlace => ({ id, tipo, a, b })

/** Los mecanismos de fábrica (el nombre se pone al abrirlos, en el idioma activo). */
export const MECANISMOS: Record<MecanismoId, Omit<Diseno, 'nombre'>> = {
  // Reductor de dos etapas: 12→36 y otra vez 12→36, 9 veces más lento y 9 veces más fuerte.
  engranajes: {
    id: 'engranajes',
    piezas: [
      P('m', 'motor', 0, 0, 0, { rpm: 90, sentido: 1 }),
      P('g1', 'engranaje', 0, 0, 1, { dientes: 12 }),
      P('g2', 'engranaje', 2.4, 0, 1, { dientes: 36 }),
      P('g3', 'engranaje', 2.4, 0, 2, { dientes: 12 }),
      P('g4', 'engranaje', 4.8, 0, 2, { dientes: 36 }),
      P('r', 'rueda', 4.8, 0, 3, { radio: 0.8 }),
    ],
    enlaces: [],
  },
  banda: {
    id: 'banda',
    piezas: [
      P('m', 'motor', 0, 0, 0, { rpm: 120, sentido: 1 }),
      P('p1', 'polea', 0, 0, 1, { radio: 0.5 }),
      P('p2', 'polea', 5, 0, 1, { radio: 1.5 }),
      P('h', 'helice', 5, 0, 2, { radio: 1.4 }),
    ],
    enlaces: [E('b', 'banda', 'p1', 'p2')],
  },
  piston: {
    id: 'piston',
    piezas: [
      P('m', 'motor', 0, 0, 0, { rpm: 40, sentido: -1 }),
      P('pi', 'piston', 0, 0, 1, { radio: 0.7 }),
      P('v', 'rueda', 0, 0, 2, { radio: 1.3 }),
    ],
    enlaces: [],
  },
  leva: {
    id: 'leva',
    piezas: [
      P('m', 'motor', 0, 0, 0, { rpm: 30, sentido: 1 }),
      P('l', 'leva', 0, 0, 1, { radio: 0.8 }),
    ],
    enlaces: [],
  },
  // De lado: rueda trasera en (0, 0), delantera a 1.05 m. La pedalada (60 rpm)
  // pasa del plato de 44 al piñón de 16 por la cadena.
  bicicleta: {
    id: 'bicicleta',
    piezas: [
      P('rt', 'rueda', 0, 0, 0, { radio: 3.4 }),
      P('pi', 'catarina', 0, 0, 1, { dientes: 16 }),
      P('rd', 'rueda', 10.5, 0, 0, { radio: 3.4 }),
      P('pe', 'manivela', 4.2, -0.6, 2, { rpm: 60, sentido: -1, radio: 1.7 }),
      P('pl', 'catarina', 4.2, -0.6, 1, { dientes: 44 }),
      B('f1', 0, 0, 4.2, -0.6),
      B('f2', 4.2, -0.6, 3.2, 5.2),
      B('f3', 0, 0, 3.2, 5.2),
      B('f4', 3.2, 5.2, 9.2, 5.6),
      B('f5', 4.2, -0.6, 9.3, 4.6),
      B('f6', 9.2, 5.6, 10.5, 0),
      B('f7', 9.2, 5.6, 8.8, 6.8),
      B('f8', 8.3, 6.8, 9.4, 6.8),
      B('f9', 2.5, 5.9, 3.9, 5.9),
      B('f10', 3.2, 5.2, 3.2, 5.9),
    ],
    enlaces: [E('c', 'cadena', 'pl', 'pi'), E('s', 'suelo', 'rt', 'rd')],
  },
  // Motor de un cilindro a 1500 rpm; la cadena 15→45 reduce 3 veces hasta la rueda.
  moto: {
    id: 'moto',
    piezas: [
      P('rt', 'rueda', 0, 0, 0, { radio: 3.1 }),
      P('ct', 'catarina', 0, 0, 1, { dientes: 45 }),
      P('rd', 'rueda', 14, 0, 0, { radio: 3.1 }),
      P('m', 'motor', 6, 0.4, 0, { rpm: 1500, sentido: -1 }),
      P('pi', 'piston', 6, 0.4, 2, { radio: 0.7 }),
      P('cm', 'catarina', 6, 0.4, 1, { dientes: 15 }),
      B('f1', 0, 0, 6, 0.4),
      B('f2', 6, 0.4, 12.2, 5.4),
      B('f3', 4.5, 4.4, 12.2, 5.4),
      B('f4', 0, 0, 4.5, 4.4),
      B('f5', 1.5, 4.6, 7.5, 4.6),
      B('f6', 12.2, 5.4, 14, 0),
      B('f7', 12.2, 5.4, 11.6, 6.8),
      B('f8', 11, 6.8, 12.4, 6.8),
    ],
    enlaces: [E('c', 'cadena', 'cm', 'ct'), E('s', 'suelo', 'rt', 'rd')],
  },
}

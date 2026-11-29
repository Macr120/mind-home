import type { SimpleId } from './fabrica'

/**
 * Las seis máquinas simples: sus controles y sus cuentas (ideales, sin
 * rozamiento). La escena 3D (`Simples3D.tsx`) usa los mismos valores.
 */

export interface ParamDef {
  id: string
  clave: string
  es: string
  min: number
  max: number
  paso: number
  def: number
  unidad: string
}

const p = (id: string, es: string, min: number, max: number, paso: number, def: number, unidad: string): ParamDef => ({
  id,
  clave: `taller.param.${id}`,
  es,
  min,
  max,
  paso,
  def,
  unidad,
})

export const PARAMS: Record<SimpleId, ParamDef[]> = {
  palanca: [p('clase', 'Clase de palanca', 1, 3, 1, 1, ''), p('carga', 'Carga', 5, 200, 5, 50, 'kg'), p('pos', 'Posición', 0.1, 0.9, 0.05, 0.3, '')],
  plano: [p('angulo', 'Ángulo de la rampa', 5, 60, 1, 20, '°'), p('masa', 'Masa', 10, 300, 10, 100, 'kg'), p('altura', 'Altura a subir', 0.5, 3, 0.1, 1, 'm')],
  poleas: [p('segmentos', 'Tramos de cuerda que sostienen', 1, 6, 1, 2, ''), p('carga', 'Carga', 10, 300, 10, 80, 'kg')],
  ruedaEje: [p('rueda', 'Radio de la rueda (manivela)', 10, 60, 1, 40, 'cm'), p('eje', 'Radio del eje', 3, 20, 1, 8, 'cm'), p('carga', 'Carga', 5, 100, 5, 30, 'kg')],
  tornillo: [p('paso', 'Paso de la rosca', 1, 10, 0.5, 2, 'mm'), p('brazo', 'Largo del brazo', 5, 50, 1, 20, 'cm'), p('apriete', 'Fuerza de apriete', 50, 2000, 50, 500, 'kg')],
  cuna: [p('punta', 'Ángulo de la punta', 5, 60, 1, 15, '°'), p('golpe', 'Fuerza del golpe', 5, 100, 5, 20, 'kg')],
}

export const valoresPorDefecto = (id: SimpleId): Record<string, number> =>
  Object.fromEntries(PARAMS[id].map((x) => [x.id, x.def]))

export interface Fila {
  clave: string
  es: string
  valor: string
}

const G = 9.81
const rad = (g: number) => (g * Math.PI) / 180
const n = (v: number, d = 1) => v.toLocaleString(undefined, { maximumFractionDigits: d })
const fuerza = (kgf: number) => `${n(kgf)} kgf · ${n(kgf * G, 0)} N`
const f = (clave: string, es: string, valor: string): Fila => ({ clave: `taller.res.${clave}`, es, valor })

/** Largo de la barra de la palanca, en metros. */
export const LARGO_PALANCA = 4

/** Brazos de la palanca: dónde están fulcro, carga y esfuerzo (m desde la izquierda). */
export function brazosPalanca(v: Record<string, number>) {
  const L = LARGO_PALANCA
  const pos = v.pos * L
  if (v.clase === 1) return { fulcro: pos, carga: 0, esfuerzo: L, bc: pos, be: L - pos }
  if (v.clase === 2) return { fulcro: 0, carga: pos, esfuerzo: L, bc: pos, be: L }
  return { fulcro: 0, carga: L, esfuerzo: pos, bc: L, be: pos }
}

export function calcular(id: SimpleId, v: Record<string, number>): Fila[] {
  switch (id) {
    case 'palanca': {
      const b = brazosPalanca(v)
      const F = (v.carga * b.bc) / b.be
      return [
        f('fuerza', 'Fuerza que haces', fuerza(F)),
        f('vm', 'Ventaja mecánica', `×${n(b.be / b.bc, 2)}`),
        f('brazos', 'Brazo de esfuerzo / brazo de carga', `${n(b.be, 2)} m / ${n(b.bc, 2)} m`),
        f('recorrido', 'Por cada cm que sube la carga, tu mano recorre', `${n(b.be / b.bc, 2)} cm`),
      ]
    }
    case 'plano': {
      const s = Math.sin(rad(v.angulo))
      return [
        f('fuerza', 'Fuerza que haces', fuerza(v.masa * s)),
        f('sinRampa', 'Levantándolo a pulso', fuerza(v.masa)),
        f('largo', 'Largo de la rampa', `${n(v.altura / s, 2)} m`),
        f('vm', 'Ventaja mecánica', `×${n(1 / s, 2)}`),
        f('trabajo', 'Trabajo (igual con o sin rampa)', `${n(v.masa * G * v.altura, 0)} J`),
      ]
    }
    case 'poleas':
      return [
        f('fuerza', 'Fuerza que haces', fuerza(v.carga / v.segmentos)),
        f('vm', 'Ventaja mecánica', `×${n(v.segmentos, 0)}`),
        f('cuerda', 'Cuerda que jalas para subir 1 m', `${n(v.segmentos, 0)} m`),
      ]
    case 'ruedaEje':
      return [
        f('fuerza', 'Fuerza que haces', fuerza((v.carga * v.eje) / v.rueda)),
        f('vm', 'Ventaja mecánica', `×${n(v.rueda / v.eje, 2)}`),
        f('vueltas', 'Vueltas para subir 1 m', n(100 / (2 * Math.PI * v.eje), 1)),
      ]
    case 'tornillo': {
      const vm = (2 * Math.PI * v.brazo * 10) / v.paso
      return [
        f('fuerza', 'Fuerza que haces', fuerza(v.apriete / vm)),
        f('vm', 'Ventaja mecánica', `×${n(vm, 0)}`),
        f('vueltasCm', 'Vueltas para avanzar 1 cm', n(10 / v.paso, 1)),
      ]
    }
    case 'cuna': {
      const vm = 1 / (2 * Math.tan(rad(v.punta) / 2))
      return [
        f('separa', 'Fuerza que separa', fuerza(v.golpe * vm)),
        f('vm', 'Ventaja mecánica', `×${n(vm, 2)}`),
        f('abre', 'Por cada cm que entra, abre', `${n(1 / vm, 2)} cm`),
      ]
    }
  }
}

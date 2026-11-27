import type { Ejercicio, Generador } from '../../../../core/aprendizaje/tipos'
import { redondo, txDe } from '../../../_shared/aprendizaje/banco'

/**
 * Cálculos de salud con números aleatorios: pulso, calorías, IMC y ritmo de
 * RCP. Se corrigen con 1 % de tolerancia.
 */
const tx = txDe('biblioteca.ap')

const num = (respuesta: number, unidad: string, e: Omit<Ejercicio, 'tipo' | 'respuesta' | 'respuestaTex'>): Ejercicio => ({
  ...e,
  tipo: 'numero',
  respuesta: String(respuesta),
  respuestaTex: unidad ? `${respuesta} ${unidad}` : String(respuesta),
})

/** Pulso contado en 15 s, frecuencia máxima estimada (220 − edad) y un % de ella. */
const pulso: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const b = rng.entero(14, 30)
    return num(b * 4, '/min', {
      pregunta: tx('pulso.contar', 'Cuentas {b} latidos en 15 segundos. ¿Cuántas pulsaciones por minuto son?', { b }),
      pasos: [{ tex: '15 s · 4 = 60 s' }, { tex: `${b} · 4 = ${b * 4} /min` }],
    })
  }
  const e = rng.entero(15, 70)
  const max = 220 - e
  if (nivel === 2) {
    return num(max, '/min', {
      pregunta: tx('pulso.max', 'Con la fórmula 220 − edad, ¿cuál es la frecuencia cardiaca máxima estimada a los {e} años?', { e }),
      pasos: [{ tex: `220 − ${e} = ${max} /min` }],
    })
  }
  const pct = rng.elegir([50, 60, 70, 80])
  const r = redondo((max * pct) / 100, 0)
  return num(r, '/min', {
    pregunta: tx('pulso.zona', 'A los {e} años (FCmáx = 220 − edad), ¿cuántas pulsaciones son el {pct} % de la frecuencia máxima?', { e, pct }),
    pasos: [{ tex: `220 − ${e} = ${max} /min` }, { tex: `${max} · ${pct} / 100 ≈ ${r} /min` }],
  })
}

/** Energía de los macronutrientes: 4 kcal/g carbohidratos y proteína, 9 kcal/g grasa. */
const kcal: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const g = rng.entero(2, 30)
    return num(g * 9, 'kcal', {
      pregunta: tx('kcal.grasa', '¿Cuántas kcal aportan {g} g de grasa? (1 g de grasa = 9 kcal)', { g }),
      pasos: [{ tex: `${g} · 9 = ${g * 9} kcal` }],
    })
  }
  const c = rng.entero(5, nivel === 2 ? 40 : 90)
  const p = rng.entero(2, nivel === 2 ? 20 : 40)
  const g = rng.entero(1, nivel === 2 ? 15 : 35)
  const total = 4 * c + 4 * p + 9 * g
  return num(total, 'kcal', {
    pregunta: tx('kcal.total', 'Un plato tiene {c} g de carbohidratos, {p} g de proteína y {g} g de grasa. ¿Cuántas kcal aporta? (4, 4 y 9 kcal por gramo)', { c, p, g }),
    pasos: [{ tex: `4 · ${c} + 4 · ${p} + 9 · ${g}` }, { tex: `${4 * c} + ${4 * p} + ${9 * g} = ${total} kcal` }],
  })
}

/** IMC = peso / talla²; en el nivel 3, el peso que da un IMC de 25 con esa talla. */
const imc: Generador = (rng, nivel) => {
  const talla = nivel === 1 ? rng.elegir([1.5, 1.6, 1.7, 1.8]) : redondo(rng.entero(150, 195) / 100, 2)
  if (nivel === 3) {
    const peso = redondo(25 * talla * talla, 1)
    return num(peso, 'kg', {
      pregunta: tx('imc.peso', 'Con una estatura de {t} m, ¿qué peso en kg corresponde a un IMC de 25?', { t: talla }),
      pasos: [{ tex: `25 · ${talla}² = ${peso} kg` }],
    })
  }
  const peso = rng.entero(45, 110)
  const r = redondo(peso / (talla * talla), 1)
  return num(r, '', {
    pregunta: tx('imc.calc', 'Una persona pesa {p} kg y mide {t} m. ¿Cuál es su IMC? (redondea a una cifra decimal)', { p: peso, t: talla }),
    pasos: [{ tex: `${talla}² = ${redondo(talla * talla, 4)}` }, { tex: `${peso} / ${redondo(talla * talla, 4)} = ${r}` }],
  })
}

/** RCP: compresiones en ciclos de 30:2, o al ritmo de 100–120 por minuto. */
const rcp: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const c = rng.entero(2, 10)
    return num(30 * c, '', {
      pregunta: tx('rcp.ciclos', '¿Cuántas compresiones das en {c} ciclos de 30 compresiones y 2 respiraciones?', { c }),
      pasos: [{ tex: `30 · ${c} = ${30 * c}` }],
    })
  }
  const r = rng.elegir([100, 110, 120])
  const s = rng.elegir(nivel === 2 ? [30, 60] : [45, 90, 120, 150])
  const n = redondo((r * s) / 60, 0)
  return num(n, '', {
    pregunta: tx('rcp.ritmo', 'A un ritmo de {r} compresiones por minuto, ¿cuántas das en {s} segundos?', { r, s }),
    pasos: [{ tex: `${r} / 60 = ${redondo(r / 60, 2)} /s` }, { tex: `${r} · ${s} / 60 = ${n}` }],
  })
}

export const GEN_SALUD: Record<string, Generador> = { pulso, kcal, imc, rcp }

import type { Ejercicio, Generador } from '../../../../core/aprendizaje/tipos'
import { redondo, txDe } from '../../../_shared/aprendizaje/banco'

/**
 * Cálculos de ciencias sociales con números aleatorios: tasas de población,
 * equilibrio de oferta y demanda, e inflación y PIB per cápita. Los pasos van
 * solo con números (sin texto que traducir).
 */
const tx = txDe('biblioteca.ap')

const num = (respuesta: number, unidad: string, e: Omit<Ejercicio, 'tipo' | 'respuesta' | 'respuestaTex'>): Ejercicio => ({
  ...e,
  tipo: 'numero',
  respuesta: String(respuesta),
  respuestaTex: unidad ? `${respuesta} ${unidad}` : String(respuesta),
})

/** «1 250 000»: espacio de millares, igual en todos los idiomas. */
const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ')

/** Natalidad (‰), crecimiento natural (%) y densidad (hab/km²). */
const poblacion: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const tasa = rng.entero(7, 30)
    const p = rng.entero(20, 500) * 1000
    const b = (tasa * p) / 1000
    return num(tasa, '‰', {
      pregunta: tx('poblacion.natalidad', 'En una ciudad de {p} habitantes nacen {b} bebés en un año. ¿Cuál es la tasa de natalidad por cada 1000 habitantes?', { p: miles(p), b: miles(b) }),
      pasos: [{ tex: `${b} / ${p} · 1000 = ${tasa} ‰` }],
    })
  }
  if (nivel === 2) {
    const m = rng.entero(5, 15)
    const n = m + rng.entero(-4, 20)
    const c = redondo((n - m) / 10, 1)
    return num(c, '%', {
      pregunta: tx('poblacion.crecimiento', 'Con una natalidad de {n} ‰ y una mortalidad de {m} ‰, ¿cuál es el crecimiento natural en %?', { n, m }),
      pasos: [{ tex: `${n} − ${m} = ${n - m} ‰` }, { tex: `${n - m} / 10 = ${c} %` }],
    })
  }
  const d = rng.entero(5, 400)
  const a = rng.entero(10, 900) * 100
  const p = d * a
  return num(d, '/km²', {
    pregunta: tx('poblacion.densidad', 'Un país tiene {p} habitantes y {a} km². ¿Cuál es su densidad de población en habitantes por km²?', { p: miles(p), a: miles(a) }),
    pasos: [{ tex: `${p} / ${a} = ${d}` }],
  })
}

/** Demanda Qd = a − b·P y oferta Qs = c + d·P, con equilibrio entero. */
const equilibrio: Generador = (rng, nivel) => {
  const precio = rng.entero(2, 20)
  const b = rng.entero(1, 5)
  const d = rng.entero(1, 5)
  const c = rng.entero(0, 20)
  const q = c + d * precio
  const a = q + b * precio
  const vars = { a, b, c, d }
  const pasos = [{ tex: `${a} − ${b}·P = ${c} + ${d}·P` }, { tex: `${a - c} = ${b + d}·P` }, { tex: `P = ${precio}` }]
  if (nivel === 1) {
    return num(precio, '', {
      pregunta: tx('equilibrio.precio', 'La demanda es Qd = {a} − {b}·P y la oferta es Qs = {c} + {d}·P. ¿Cuál es el precio de equilibrio?', vars),
      pasos,
    })
  }
  if (nivel === 2) {
    return num(q, '', {
      pregunta: tx('equilibrio.cantidad', 'La demanda es Qd = {a} − {b}·P y la oferta es Qs = {c} + {d}·P. ¿Qué cantidad se intercambia en el equilibrio?', vars),
      pasos: [...pasos, { tex: `Q = ${c} + ${d} · ${precio} = ${q}` }],
    })
  }
  // Un precio máximo por debajo del equilibrio: la demanda supera a la oferta.
  const p = rng.entero(Math.max(0, precio - 5), precio - 1)
  const qd = a - b * p
  const qs = c + d * p
  return num(qd - qs, '', {
    pregunta: tx('equilibrio.escasez', 'La demanda es Qd = {a} − {b}·P y la oferta es Qs = {c} + {d}·P. Si el precio se fija por ley en {p}, ¿cuántas unidades faltan?', { ...vars, p }),
    pasos: [{ tex: `Qd = ${a} − ${b} · ${p} = ${qd}` }, { tex: `Qs = ${c} + ${d} · ${p} = ${qs}` }, { tex: `${qd} − ${qs} = ${qd - qs}` }],
  })
}

/** Inflación entre dos precios, precio futuro y PIB per cápita. */
const inflacion: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const k = rng.entero(1, 20)
    const r = rng.entero(2, 15)
    const a = k * 100
    const b = a + k * r
    return num(r, '%', {
      pregunta: tx('inflacion.tasa', 'Una canasta de productos costaba {a} y un año después cuesta {b}. ¿Cuál fue la inflación en %?', { a, b }),
      pasos: [{ tex: `(${b} − ${a}) / ${a} · 100 = ${r} %` }],
    })
  }
  if (nivel === 2) {
    const r = rng.entero(2, 12)
    const p = rng.entero(10, 500)
    const f = redondo(p * (1 + r / 100), 2)
    return num(f, '', {
      pregunta: tx('inflacion.precio', 'Con una inflación del {r} % anual, ¿cuánto costará dentro de un año algo que hoy cuesta {p}?', { r, p }),
      pasos: [{ tex: `${p} · (1 + ${r} / 100) = ${f}` }],
    })
  }
  const pob = rng.entero(2, 80)
  const pc = rng.entero(20, 600) * 100
  const pib = pc * pob
  return num(pc, '', {
    pregunta: tx('inflacion.percapita', 'Un país tiene un PIB de {pib} millones y {pob} millones de habitantes. ¿Cuál es su PIB per cápita?', { pib: miles(pib), pob }),
    pasos: [{ tex: `${pib} / ${pob} = ${pc}` }],
  })
}

export const GEN_SOCIALES: Record<string, Generador> = { poblacion, equilibrio, inflacion }

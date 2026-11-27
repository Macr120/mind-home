import type { Ejercicio, Generador } from '../../../core/aprendizaje/tipos'
import { redondo, txDe } from '../../_shared/aprendizaje/banco'

/**
 * Cálculos de física y química con números aleatorios. Las respuestas se
 * redondean a 2 decimales y se corrigen con 1 % de tolerancia.
 */
const tx = txDe('laboratorio.ap')

const num = (respuesta: number, unidad: string, e: Omit<Ejercicio, 'tipo' | 'respuesta' | 'respuestaTex'>): Ejercicio => ({
  ...e,
  tipo: 'numero',
  respuesta: String(respuesta),
  respuestaTex: `${respuesta} ${unidad}`,
})

/** ρ = m / V (g/cm³); en el nivel 3 se despeja la masa. */
const densidad: Generador = (rng, nivel) => {
  const v = rng.entero(2, nivel === 1 ? 10 : 50)
  const rho = nivel === 1 ? rng.entero(1, 9) : redondo(rng.entero(5, 120) / 10, 1)
  const m = redondo(rho * v, 2)
  if (nivel === 3) {
    return num(m, 'g', {
      pregunta: tx('densidad.masa', 'Un material tiene densidad {rho} g/cm³. ¿Cuántos gramos pesan {v} cm³?', { rho, v }),
      pasos: [{ tex: 'm = ρ · V' }, { tex: `m = ${rho} · ${v} = ${m} g` }],
    })
  }
  return num(rho, 'g/cm³', {
    pregunta: tx('densidad.rho', 'Un objeto de {m} g ocupa {v} cm³. ¿Cuál es su densidad en g/cm³?', { m, v }),
    pasos: [{ tex: 'ρ = m / V' }, { tex: `ρ = ${m} / ${v} = ${rho} g/cm³` }],
  })
}

/** v = d / t, y en el nivel 3 la distancia con la velocidad en km/h. */
const velocidad: Generador = (rng, nivel) => {
  if (nivel === 3) {
    const v = rng.entero(4, 24) * 5
    const t = rng.elegir([0.5, 1.5, 2, 2.5, 3])
    const d = redondo(v * t)
    return num(d, 'km', {
      pregunta: tx('velocidad.distancia', 'Un auto va a {v} km/h durante {t} h. ¿Cuántos km recorre?', { v, t }),
      pasos: [{ tex: 'd = v · t' }, { tex: `d = ${v} · ${t} = ${d} km` }],
    })
  }
  const t = rng.entero(2, nivel === 1 ? 10 : 40)
  const v = nivel === 1 ? rng.entero(1, 12) : redondo(rng.entero(10, 300) / 10, 1)
  const d = redondo(v * t)
  return num(v, 'm/s', {
    pregunta: tx('velocidad.v', 'Recorres {d} m en {t} s. ¿Cuál es tu velocidad media en m/s?', { d, t }),
    pasos: [{ tex: 'v = d / t' }, { tex: `v = ${d} / ${t} = ${v} m/s` }],
  })
}

/** Segunda ley de Newton: F = m · a, o la aceleración despejada. */
const fuerza: Generador = (rng, nivel) => {
  const m = rng.entero(2, nivel === 1 ? 20 : 120)
  const a = nivel === 1 ? rng.entero(1, 10) : redondo(rng.entero(5, 95) / 10, 1)
  const f = redondo(m * a)
  if (nivel >= 2 && rng.sig() < 0.5) {
    return num(a, 'm/s²', {
      pregunta: tx('fuerza.a', 'Empujas {m} kg con una fuerza neta de {f} N. ¿Qué aceleración tiene en m/s²?', { m, f }),
      pasos: [{ tex: 'a = F / m' }, { tex: `a = ${f} / ${m} = ${a} m/s²` }],
    })
  }
  return num(f, 'N', {
    pregunta: tx('fuerza.f', '¿Qué fuerza neta, en newtons, acelera {m} kg a {a} m/s²?', { m, a }),
    pasos: [{ tex: 'F = m · a' }, { tex: `F = ${m} · ${a} = ${f} N` }],
  })
}

/** Energía cinética (½ m v²) y potencial (m g h, con g = 9.8). */
const energia: Generador = (rng, nivel) => {
  if (nivel === 1 || rng.sig() < 0.4) {
    const m = rng.entero(1, 20)
    const h = rng.entero(1, nivel === 1 ? 10 : 50)
    const ep = redondo(m * 9.8 * h)
    return num(ep, 'J', {
      pregunta: tx('energia.ep', '¿Cuánta energía potencial, en julios, gana una masa de {m} kg al subir {h} m? (g = 9.8 m/s²)', { m, h }),
      pasos: [{ tex: 'Ep = m · g · h' }, { tex: `Ep = ${m} · 9.8 · ${h} = ${ep} J` }],
    })
  }
  const m = rng.entero(1, nivel === 2 ? 10 : 80)
  const v = rng.entero(2, nivel === 2 ? 10 : 30)
  const ec = redondo(0.5 * m * v * v)
  return num(ec, 'J', {
    pregunta: tx('energia.ec', '¿Cuánta energía cinética, en julios, lleva una masa de {m} kg a {v} m/s?', { m, v }),
    pasos: [{ tex: 'Ec = ½ · m · v²' }, { tex: `Ec = 0.5 · ${m} · ${v}² = ${ec} J` }],
  })
}

/** Compuestos con su masa molar (g/mol); la fórmula no se traduce. */
const COMPUESTOS: [string, number][] = [
  ['H₂O', 18],
  ['CO₂', 44],
  ['NaCl', 58.5],
  ['O₂', 32],
  ['CH₄', 16],
  ['NH₃', 17],
  ['C₆H₁₂O₆', 180],
]

/** n = m / M; en el nivel 3 se despeja la masa. */
const moles: Generador = (rng, nivel) => {
  const [f, M] = rng.elegir(COMPUESTOS)
  const n = nivel === 1 ? rng.entero(1, 5) : redondo(rng.entero(1, 20) / 4, 2)
  const m = redondo(n * M, 2)
  if (nivel === 3) {
    return num(m, 'g', {
      pregunta: tx('moles.m', '¿Cuántos gramos pesan {n} mol de {f}? (masa molar {M} g/mol)', { n, f, M }),
      pasos: [{ tex: 'm = n · M' }, { tex: `m = ${n} · ${M} = ${m} g` }],
    })
  }
  return num(n, 'mol', {
    pregunta: tx('moles.n', '¿Cuántos moles hay en {m} g de {f}? (masa molar {M} g/mol)', { m, f, M }),
    pasos: [{ tex: 'n = m / M' }, { tex: `n = ${m} / ${M} = ${n} mol` }],
  })
}

/** Cada unidad de pH es un factor 10: veces más ácida = 10^(diferencia). */
const ph: Generador = (rng, nivel) => {
  const dif = nivel
  const a = rng.entero(1, 13 - dif)
  const b = a + dif
  const veces = 10 ** dif
  return num(veces, '×', {
    pregunta: tx('ph.veces', '¿Cuántas veces más ácida es una solución de pH {a} que una de pH {b}?', { a, b }),
    pasos: [{ tex: `${b} − ${a} = ${dif}` }, { tex: `10^${dif} = ${veces}` }],
  })
}

/** Calor para el agua: Q = m · c · ΔT con c = 4.18 J/(g·°C); en el nivel 3 se despeja ΔT. */
const calor: Generador = (rng, nivel) => {
  const m = rng.entero(1, nivel === 1 ? 10 : 50) * 10
  const dt = rng.entero(2, nivel === 1 ? 20 : 60)
  const q = redondo(m * 4.18 * dt)
  if (nivel === 3) {
    return num(dt, '°C', {
      pregunta: tx('calor.dt', 'Le das {q} J a {m} g de agua. ¿Cuántos grados sube su temperatura? (c = 4.18 J/g·°C)', { q, m }),
      pasos: [{ tex: 'ΔT = Q / (m · c)' }, { tex: `ΔT = ${q} / (${m} · 4.18) = ${dt} °C` }],
    })
  }
  return num(q, 'J', {
    pregunta: tx('calor.q', '¿Cuántos julios hacen falta para calentar {m} g de agua {dt} °C? (c = 4.18 J/g·°C)', { m, dt }),
    pasos: [{ tex: 'Q = m · c · ΔT' }, { tex: `Q = ${m} · 4.18 · ${dt} = ${q} J` }],
  })
}

/** v = f · λ: la longitud de un sonido en el aire (340 m/s) o la velocidad de una onda. */
const ondas: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const f = rng.elegir([85, 100, 170, 200, 340, 500, 680, 1000])
    const l = redondo(340 / f, 2)
    return num(l, 'm', {
      pregunta: tx('ondas.lambda', 'Un sonido de {f} Hz viaja por el aire a 340 m/s. ¿Cuál es su longitud de onda en metros?', { f }),
      pasos: [{ tex: 'λ = v / f' }, { tex: `λ = 340 / ${f} = ${l} m` }],
    })
  }
  const l = nivel === 2 ? rng.entero(1, 20) : redondo(rng.entero(1, 50) / 10, 1)
  const f = rng.entero(2, nivel === 2 ? 30 : 400)
  const v = redondo(l * f)
  return num(v, 'm/s', {
    pregunta: tx('ondas.v', 'Una onda mide {l} m de longitud y tiene una frecuencia de {f} Hz. ¿A qué velocidad viaja, en m/s?', { l, f }),
    pasos: [{ tex: 'v = f · λ' }, { tex: `v = ${f} · ${l} = ${v} m/s` }],
  })
}

export const GEN_LABORATORIO: Record<string, Generador> = { densidad, velocidad, fuerza, energia, moles, ph, calor, ondas }

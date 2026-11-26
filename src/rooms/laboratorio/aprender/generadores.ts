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

export const GEN_LABORATORIO: Record<string, Generador> = { densidad, velocidad, fuerza, energia }

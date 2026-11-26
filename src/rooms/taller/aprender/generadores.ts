import type { Ejercicio, Generador } from '../../../core/aprendizaje/tipos'
import { redondo, txDe } from '../../_shared/aprendizaje/banco'

/**
 * Cálculos de taller con números aleatorios: ley de Ohm, potencia y consumo,
 * pulgadas y pintura. Respuestas redondeadas a 2 decimales, 1 % de tolerancia.
 */
const tx = txDe('taller.ap')

const num = (respuesta: number, unidad: string, e: Omit<Ejercicio, 'tipo' | 'respuesta' | 'respuestaTex'>): Ejercicio => ({
  ...e,
  tipo: 'numero',
  respuesta: String(respuesta),
  respuestaTex: unidad ? `${respuesta} ${unidad}` : String(respuesta),
})

/** V = I · R, despejando cualquiera de las tres según el nivel. */
const ohm: Generador = (rng, nivel) => {
  const r = rng.elegir(nivel === 1 ? [2, 4, 5, 10, 20] : [3, 6, 8, 12, 15, 22, 47, 100])
  const i = nivel === 1 ? rng.entero(1, 6) : redondo(rng.entero(1, 40) / 10, 1)
  const v = redondo(i * r)
  const cual = nivel === 1 ? 'v' : rng.elegir(['v', 'i', 'r'] as const)
  if (cual === 'i') {
    return num(i, 'A', {
      pregunta: tx('ohm.i', 'Una resistencia de {r} Ω se conecta a {v} V. ¿Cuánta corriente pasa, en amperios?', { r, v }),
      pasos: [{ tex: 'I = V / R' }, { tex: `I = ${v} / ${r} = ${i} A` }],
    })
  }
  if (cual === 'r') {
    return num(r, 'Ω', {
      pregunta: tx('ohm.r', 'Con {v} V pasan {i} A por un aparato. ¿Cuál es su resistencia en ohmios?', { v, i }),
      pasos: [{ tex: 'R = V / I' }, { tex: `R = ${v} / ${i} = ${r} Ω` }],
    })
  }
  return num(v, 'V', {
    pregunta: tx('ohm.v', 'Por una resistencia de {r} Ω pasan {i} A. ¿Qué voltaje tiene, en voltios?', { r, i }),
    pasos: [{ tex: 'V = I · R' }, { tex: `V = ${i} · ${r} = ${v} V` }],
  })
}

/** P = V · I, y en el nivel 3 la corriente que pide un aparato. */
const potencia: Generador = (rng, nivel) => {
  const v = rng.elegir([120, 127, 220, 230])
  if (nivel === 3) {
    const p = rng.elegir([600, 1000, 1200, 1500, 2000, 2400])
    const i = redondo(p / v)
    return num(i, 'A', {
      pregunta: tx('potencia.i', 'Un aparato de {p} W se enchufa a {v} V. ¿Cuántos amperios pide?', { p, v }),
      pasos: [{ tex: 'I = P / V' }, { tex: `I = ${p} / ${v} ≈ ${i} A` }],
    })
  }
  const i = nivel === 1 ? rng.entero(1, 10) : redondo(rng.entero(5, 150) / 10, 1)
  const p = redondo(v * i)
  return num(p, 'W', {
    pregunta: tx('potencia.p', 'Un aparato a {v} V consume {i} A. ¿Cuál es su potencia en vatios?', { v, i }),
    pasos: [{ tex: 'P = V · I' }, { tex: `P = ${v} · ${i} = ${p} W` }],
  })
}

/** kWh = W · horas / 1000; en el nivel 3, lo que cuesta al mes. */
const consumo: Generador = (rng, nivel) => {
  const w = rng.elegir([9, 60, 100, 150, 800, 1200, 2000])
  const h = rng.entero(1, nivel === 1 ? 5 : 12)
  const kwh = redondo((w * h) / 1000, 3)
  if (nivel === 3) {
    const precio = rng.elegir([0.8, 1.2, 1.5, 2, 2.5])
    const mes = redondo(kwh * 30 * precio)
    return num(mes, '', {
      pregunta: tx('consumo.costo', 'Un aparato de {w} W se usa {h} h al día. Si el kWh cuesta {precio}, ¿cuánto cuesta en 30 días?', { w, h, precio }),
      pasos: [{ tex: `${w} · ${h} / 1000 = ${kwh} kWh` }, { tex: `${kwh} · 30 · ${precio} = ${mes}` }],
    })
  }
  return num(kwh, 'kWh', {
    pregunta: tx('consumo.kwh', '¿Cuántos kWh gasta un aparato de {w} W encendido {h} h?', { w, h }),
    pasos: [{ tex: 'E = P · t / 1000' }, { tex: `E = ${w} · ${h} / 1000 = ${kwh} kWh` }],
  })
}

/** 1 pulgada = 25.4 mm, en las dos direcciones. */
const pulgadas: Generador = (rng, nivel) => {
  const pulg = nivel === 1 ? rng.entero(1, 12) : rng.elegir([0.25, 0.5, 0.75, 1.5, 2.5, 3.5, 5.5])
  const mm = redondo(pulg * 25.4)
  if (nivel === 3) {
    return num(pulg, 'in', {
      pregunta: tx('pulgadas.in', 'Una broca mide {mm} mm. ¿Cuántas pulgadas son?', { mm }),
      pasos: [{ tex: 'in = mm / 25.4' }, { tex: `${mm} / 25.4 = ${pulg} in` }],
    })
  }
  return num(mm, 'mm', {
    pregunta: tx('pulgadas.mm', '¿Cuántos milímetros son {pulg} pulgadas?', { pulg }),
    pasos: [{ tex: 'mm = in · 25.4' }, { tex: `${pulg} · 25.4 = ${mm} mm` }],
  })
}

/** Litros de pintura para una pared: área × manos / rendimiento. */
const pintura: Generador = (rng, nivel) => {
  const ancho = rng.entero(2, nivel === 1 ? 5 : 8)
  const alto = nivel === 1 ? 2.5 : rng.elegir([2.4, 2.5, 2.7, 3])
  const manos = nivel === 1 ? 1 : 2
  const rinde = rng.elegir([8, 10, 12])
  const area = redondo(ancho * alto)
  const litros = redondo((area * manos) / rinde)
  return num(litros, 'L', {
    pregunta:
      manos === 1
        ? tx('pintura.una', 'Una pared mide {ancho} × {alto} m. La pintura rinde {rinde} m² por litro. ¿Cuántos litros necesitas para una mano?', { ancho, alto, rinde })
        : tx('pintura.dos', 'Una pared mide {ancho} × {alto} m. La pintura rinde {rinde} m² por litro. ¿Cuántos litros necesitas para dos manos?', { ancho, alto, rinde }),
    pasos: [{ tex: `${ancho} · ${alto} = ${area} m²` }, { tex: `${area} · ${manos} / ${rinde} = ${litros} L` }],
  })
}

export const GEN_TALLER: Record<string, Generador> = { ohm, potencia, consumo, pulgadas, pintura }

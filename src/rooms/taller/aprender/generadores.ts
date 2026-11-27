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

/** Tiempo de llenado (t = V / Q) y, en el nivel 3, el agua que tira una fuga en un día. */
const caudal: Generador = (rng, nivel) => {
  if (nivel === 3) {
    const ml = rng.elegir([5, 10, 15, 20, 30, 50])
    const litros = redondo((ml * 1440) / 1000, 2)
    return num(litros, 'L', {
      pregunta: tx('caudal.fuga', 'Una llave gotea {ml} mL por minuto. ¿Cuántos litros se pierden en un día?', { ml }),
      pasos: [{ tex: `${ml} · 1440 = ${ml * 1440} mL` }, { tex: `${ml * 1440} / 1000 = ${litros} L` }],
    })
  }
  const q = rng.elegir(nivel === 1 ? [10, 20, 25, 50] : [8, 12, 15, 18, 24, 30])
  const t = rng.entero(nivel === 1 ? 4 : 10, nivel === 1 ? 40 : 90)
  const v = q * t
  return num(t, 'min', {
    pregunta: tx('caudal.min', 'Un tinaco de {v} L se llena con una llave que da {q} L/min. ¿Cuántos minutos tarda?', { v, q }),
    pasos: [{ tex: 't = V / Q' }, { tex: `t = ${v} / ${q} = ${t} min` }],
  })
}

/** Piezas que salen de una tabla: sin la vía de la sierra (nivel 1) o restándola (3 mm). */
const cortes: Generador = (rng, nivel) => {
  const tabla = rng.elegir([122, 183, 244, 300])
  const pieza = rng.entero(nivel === 1 ? 10 : 15, 60)
  if (nivel === 1) {
    const n = Math.floor(tabla / pieza)
    return num(n, '', {
      pregunta: tx('cortes.simple', '¿Cuántas piezas de {pieza} cm salen de una tabla de {tabla} cm, sin contar lo que se come el corte?', { pieza, tabla }),
      pasos: [{ tex: `${tabla} / ${pieza} = ${redondo(tabla / pieza)}` }, { tex: `→ ${n}` }],
    })
  }
  const n = Math.floor((tabla + 0.3) / (pieza + 0.3))
  return num(n, '', {
    pregunta: tx('cortes.sierra', '¿Cuántas piezas de {pieza} cm salen de una tabla de {tabla} cm si cada corte se lleva 3 mm?', { pieza, tabla }),
    pasos: [{ tex: `(${tabla} + 0.3) / (${pieza} + 0.3) = ${redondo((tabla + 0.3) / (pieza + 0.3))}` }, { tex: `→ ${n}` }],
  })
}

/** Proporción 1:2:3 (cemento : arena : grava) medida en botes. */
const mezcla: Generador = (rng, nivel) => {
  const c = rng.entero(1, nivel === 1 ? 6 : 12)
  if (nivel === 1) {
    return num(3 * c, '', {
      pregunta: tx('mezcla.grava', 'Con la proporción 1:2:3 (cemento : arena : grava), ¿cuántos botes de grava van con {c} botes de cemento?', { c }),
      pasos: [{ tex: `${c} · 3 = ${3 * c}` }],
    })
  }
  if (nivel === 2) {
    const g = 3 * c
    return num(c, '', {
      pregunta: tx('mezcla.cemento', 'Con la proporción 1:2:3 (cemento : arena : grava), ¿cuántos botes de cemento van con {g} botes de grava?', { g }),
      pasos: [{ tex: `${g} / 3 = ${c}` }],
    })
  }
  const total = 6 * c
  return num(2 * c, '', {
    pregunta: tx('mezcla.arena', 'Quieres {total} botes de mezcla seca en proporción 1:2:3 (cemento : arena : grava). ¿Cuántos botes de arena necesitas?', { total }),
    pasos: [{ tex: `1 + 2 + 3 = 6 → ${total} / 6 = ${c}` }, { tex: `${c} · 2 = ${2 * c}` }],
  })
}

/** Paneles solares: lo que da uno al día (W × horas de sol) y cuántos cubren un consumo. */
const solar: Generador = (rng, nivel) => {
  const w = rng.elegir([300, 400, 450, 500, 550])
  const h = rng.elegir([4, 4.5, 5, 5.5, 6])
  const kwh = redondo((w * h) / 1000, 2)
  if (nivel === 1) {
    return num(kwh, 'kWh', {
      pregunta: tx('solar.kwh', '¿Cuántos kWh produce al día un panel de {w} W con {h} horas de sol?', { w, h }),
      pasos: [{ tex: `${w} · ${h} = ${w * h} Wh` }, { tex: `${w * h} / 1000 = ${kwh} kWh` }],
    })
  }
  const e = rng.entero(nivel === 2 ? 3 : 8, nivel === 2 ? 10 : 30)
  const n = Math.ceil(e / kwh)
  return num(n, '', {
    pregunta: tx('solar.paneles', 'Tu casa gasta {e} kWh al día. Cada panel de {w} W recibe {h} horas de sol. ¿Cuántos paneles necesitas como mínimo?', { e, w, h }),
    pasos: [{ tex: `${w} · ${h} / 1000 = ${kwh} kWh` }, { tex: `${e} / ${kwh} = ${redondo(e / kwh)} → ${n}` }],
  })
}

/** Ahorro al cambiar focos por LED, en kWh o en dinero, a 30 días. */
const ahorro: Generador = (rng, nivel) => {
  const n = nivel === 1 ? 1 : rng.entero(2, 10)
  const [a, b] = rng.elegir([[60, 9], [75, 11], [100, 14], [40, 6]] as const)
  const h = rng.entero(2, 8)
  const kwh = redondo((n * (a - b) * h * 30) / 1000, 2)
  if (nivel === 3) {
    const precio = rng.elegir([0.8, 1.2, 1.5, 2, 2.5])
    const dinero = redondo(kwh * precio)
    return num(dinero, '', {
      pregunta: tx('ahorro.dinero', 'Cambias {n} focos de {a} W por LED de {b} W y los usas {h} h al día. Si el kWh cuesta {precio}, ¿cuánto ahorras en 30 días?', { n, a, b, h, precio }),
      pasos: [{ tex: `${n} · (${a} − ${b}) · ${h} · 30 / 1000 = ${kwh} kWh` }, { tex: `${kwh} · ${precio} = ${dinero}` }],
    })
  }
  return num(kwh, 'kWh', {
    pregunta: tx('ahorro.kwh', 'Cambias {n} focos de {a} W por LED de {b} W y los usas {h} h al día. ¿Cuántos kWh ahorras en 30 días?', { n, a, b, h }),
    pasos: [{ tex: `${n} · (${a} − ${b}) · ${h} = ${n * (a - b) * h} Wh/día` }, { tex: `${n * (a - b) * h} · 30 / 1000 = ${kwh} kWh` }],
  })
}

export const GEN_TALLER: Record<string, Generador> = { ohm, potencia, consumo, pulgadas, pintura, caudal, cortes, mezcla, solar, ahorro }

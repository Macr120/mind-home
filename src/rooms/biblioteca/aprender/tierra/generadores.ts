import type { Ejercicio, Generador } from '../../../../core/aprendizaje/tipos'
import { redondo, txDe } from '../../../_shared/aprendizaje/banco'

/**
 * Cálculos de ciencias de la Tierra con números aleatorios: distancia a un
 * sismo, datación por carbono 14, temperatura con la altitud, escalas de mapa
 * y husos horarios. Los pasos van solo con números (sin texto que traducir).
 */
const tx = txDe('biblioteca.ap')

const num = (respuesta: number, unidad: string, e: Omit<Ejercicio, 'tipo' | 'respuesta' | 'respuestaTex'>): Ejercicio => ({
  ...e,
  tipo: 'numero',
  respuesta: String(respuesta),
  respuestaTex: unidad ? `${respuesta} ${unidad}` : String(respuesta),
})

/** Regla práctica: cada segundo entre las ondas P y S son unos 8 km; cada grado de magnitud, ~32 veces más energía. */
const sismo: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const t = rng.entero(3, 40)
    return num(t * 8, 'km', {
      pregunta: tx('sismo.dist', 'Las ondas S llegan {t} s después de las ondas P. Si cada segundo de diferencia son unos 8 km, ¿a cuántos km está el sismo?', { t }),
      pasos: [{ tex: `${t} · 8 = ${t * 8} km` }],
    })
  }
  if (nivel === 2) {
    const t = rng.entero(3, 60)
    const d = t * 8
    return num(t, 's', {
      pregunta: tx('sismo.lag', 'Un sismo ocurre a {d} km. Si cada segundo de diferencia entre las ondas P y S son unos 8 km, ¿cuántos segundos después de las P llegan las S?', { d }),
      pasos: [{ tex: `${d} / 8 = ${t} s` }],
    })
  }
  const b = rng.entero(3, 6)
  const dif = rng.entero(1, 3)
  const a = b + dif
  const veces = 32 ** dif
  return num(veces, '', {
    pregunta: tx('sismo.energia', 'Cada grado de magnitud libera unas 32 veces más energía. ¿Cuántas veces más energía libera un sismo de magnitud {a} que uno de magnitud {b}?', { a, b }),
    pasos: [{ tex: `${a} − ${b} = ${dif}` }, { tex: `32^${dif} = ${veces}` }],
  })
}

/** Carbono 14: la mitad se desintegra cada 5730 años. */
const datacion: Generador = (rng, nivel) => {
  const n = rng.entero(1, 4)
  const resto = redondo(100 / 2 ** n, 2)
  if (nivel === 1) {
    return num(n * 5730, '', {
      pregunta: tx('datacion.edad', 'La vida media del carbono 14 es de 5730 años. Si un fósil ha pasado por {n} vidas medias, ¿cuántos años tiene?', { n }),
      pasos: [{ tex: `${n} · 5730 = ${n * 5730}` }],
    })
  }
  if (nivel === 2) {
    return num(resto, '%', {
      pregunta: tx('datacion.resto', 'Tras {n} vidas medias, ¿qué porcentaje del carbono 14 original queda en una muestra?', { n }),
      pasos: [{ tex: `100 / 2^${n} = ${resto} %` }],
    })
  }
  return num(n * 5730, '', {
    pregunta: tx('datacion.desde', 'A un hueso le queda el {r} % de su carbono 14 original. Con una vida media de 5730 años, ¿cuántos años tiene?', { r: resto }),
    pasos: [{ tex: `100 / 2^${n} = ${resto} %` }, { tex: `${n} · 5730 = ${n * 5730}` }],
  })
}

/** En la troposfera la temperatura baja unos 6,5 °C por cada km de altura. */
const altitud: Generador = (rng, nivel) => {
  const t0 = rng.entero(10, 32)
  if (nivel === 3) {
    const h = rng.entero(1, 8)
    const t = redondo(t0 - 6.5 * h, 1)
    return num(h, 'km', {
      pregunta: tx('altitud.altura', 'Al nivel del mar hay {t0} °C y la temperatura baja 6,5 °C por km. ¿A qué altura, en km, habrá {t} °C?', { t0, t }),
      pasos: [{ tex: `${t0} − (${t}) = ${redondo(t0 - t, 1)} °C` }, { tex: `${redondo(t0 - t, 1)} / 6.5 = ${h} km` }],
    })
  }
  const h = nivel === 1 ? rng.entero(1, 6) : redondo(rng.entero(5, 45) / 10, 1)
  const t = redondo(t0 - 6.5 * h, 2)
  return num(t, '°C', {
    pregunta: tx('altitud.temp', 'Al nivel del mar hay {t0} °C y la temperatura baja 6,5 °C por km. ¿Qué temperatura habrá a {h} km de altura?', { t0, h }),
    pasos: [{ tex: `6.5 · ${h} = ${redondo(6.5 * h, 2)} °C` }, { tex: `${t0} − ${redondo(6.5 * h, 2)} = ${t} °C` }],
  })
}

/** Escala numérica 1:E: 1 cm del mapa son E cm reales (100 000 cm = 1 km). */
const escala: Generador = (rng, nivel) => {
  const e = nivel === 1 ? 100000 : rng.elegir([25000, 50000, 200000, 250000])
  // «1:100 000», con espacio de millares, igual en todos los idiomas.
  const eTxt = String(e).replace(/\B(?=(\d{3})+$)/g, ' ')
  if (nivel === 3) {
    const km = rng.entero(1, 20)
    const cm = redondo((km * 100000) / e, 2)
    return num(cm, 'cm', {
      pregunta: tx('escala.kmcm', 'En un mapa a escala 1:{e}, ¿cuántos cm mide una distancia real de {km} km?', { e: eTxt, km }),
      pasos: [{ tex: `${km} km = ${km * 100000} cm` }, { tex: `${km * 100000} / ${e} = ${cm} cm` }],
    })
  }
  const cm = rng.entero(2, 15)
  const km = redondo((cm * e) / 100000, 2)
  return num(km, 'km', {
    pregunta: tx('escala.cmkm', 'En un mapa a escala 1:{e}, dos pueblos están a {cm} cm. ¿A cuántos km están en la realidad?', { e: eTxt, cm }),
    pasos: [{ tex: `${cm} · ${e} = ${cm * e} cm` }, { tex: `${cm * e} / 100000 = ${km} km` }],
  })
}

/** La Tierra gira 15° por hora: cada 15° de longitud, una hora de diferencia. */
const husos: Generador = (rng, nivel) => {
  const horas = rng.entero(1, nivel === 1 ? 6 : 9)
  const grados = horas * 15
  if (nivel === 1) {
    return num(horas, 'h', {
      pregunta: tx('husos.dif', 'La Tierra gira 15° por hora. ¿Cuántas horas de diferencia solar hay entre dos lugares separados {g}° de longitud?', { g: grados }),
      pasos: [{ tex: `${grados} / 15 = ${horas} h` }],
    })
  }
  if (nivel === 2) {
    return num(12 + horas, 'h', {
      pregunta: tx('husos.este', 'Son las 12 h en el meridiano 0°. ¿Qué hora solar es a {g}° al este? (responde de 0 a 23)', { g: grados }),
      pasos: [{ tex: `${grados} / 15 = ${horas} h` }, { tex: `12 + ${horas} = ${12 + horas} h` }],
    })
  }
  return num(12 - horas, 'h', {
    pregunta: tx('husos.oeste', 'Son las 12 h en el meridiano 0°. ¿Qué hora solar es a {g}° al oeste? (responde de 0 a 23)', { g: grados }),
    pasos: [{ tex: `${grados} / 15 = ${horas} h` }, { tex: `12 − ${horas} = ${12 - horas} h` }],
  })
}

export const GEN_TIERRA: Record<string, Generador> = { sismo, datacion, altitud, escala, husos }

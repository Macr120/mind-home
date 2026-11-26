import type { Generador } from '../../../../core/aprendizaje/tipos'
import { decTex, fracExpr, fracTex, limpio, tx } from '../util'

/** Unidad 6 · Probabilidad y estadística. */

const centrales: Generador = (rng, nivel) => {
  const n = nivel === 1 ? 5 : nivel === 2 ? 6 : 7
  const datos = Array.from({ length: n }, () => rng.entero(1, 20))
  const que = nivel === 1 ? 'media' : nivel === 2 ? 'mediana' : 'moda'
  if (que === 'moda') {
    // Una moda clara: un valor repetido tres veces y el resto distintos.
    const m = rng.entero(1, 20)
    const otros = [...new Set(datos.filter((d) => d !== m))].slice(0, 4)
    while (otros.length < 4) otros.push(21 + otros.length)
    const lista = [m, ...otros.slice(0, 2), m, otros[2], m, otros[3]]
    return {
      pregunta: tx('p.moda', '¿Cuál es la moda de los datos?'),
      tex: lista.join(',\\; '),
      tipo: 'numero',
      respuesta: String(m),
      respuestaTex: String(m),
      pasos: [{ texto: tx('paso.moda', 'La moda es el valor que más se repite:'), tex: `${m} \\;(\\times 3)` }],
    }
  }
  const orden = [...datos].sort((a, b) => a - b)
  if (que === 'media') {
    const suma = datos.reduce((a, b) => a + b, 0)
    return {
      pregunta: tx('p.media', '¿Cuál es la media (el promedio) de los datos?'),
      tex: datos.join(',\\; '),
      tipo: 'numero',
      respuesta: fracExpr(suma, n),
      respuestaTex: decTex(limpio(suma / n)),
      pasos: [{ texto: tx('paso.media', 'Suma todos los datos y divide entre cuántos son:'), tex: `\\frac{${suma}}{${n}} = ${decTex(limpio(suma / n))}` }],
    }
  }
  const r = (orden[n / 2 - 1] + orden[n / 2]) / 2
  return {
    pregunta: tx('p.mediana', '¿Cuál es la mediana de los datos?'),
    tex: datos.join(',\\; '),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: decTex(r),
    pasos: [
      { texto: tx('paso.ordena', 'Ordena los datos:'), tex: orden.join(',\\; ') },
      { texto: tx('paso.medianaPar', 'Con una cantidad par, la mediana es el promedio de los dos del centro:'), tex: `\\frac{${orden[n / 2 - 1]} + ${orden[n / 2]}}{2} = ${decTex(r)}` },
    ],
  }
}

const probabilidad: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const r = rng.entero(1, 8)
    const a = rng.entero(1, 8)
    const v = rng.entero(1, 8)
    const total = r + a + v
    return {
      pregunta: tx('p.bolsa', 'Una bolsa tiene {r} canicas rojas, {a} azules y {v} verdes. ¿Probabilidad de sacar una roja? (fracción o decimal)', { r, a, v }),
      tipo: 'numero',
      respuesta: fracExpr(r, total),
      respuestaTex: fracTex(r, total),
      pasos: [{ texto: tx('paso.casos', 'Casos favorables entre casos posibles:'), tex: `P = \\frac{${r}}{${total}} = ${fracTex(r, total)}` }],
    }
  }
  if (nivel === 2) {
    const s = rng.entero(3, 11)
    const casos = 6 - Math.abs(7 - s)
    return {
      pregunta: tx('p.dados', 'Se lanzan dos dados. ¿Probabilidad de que sumen {s}? (fracción o decimal)', { s }),
      tipo: 'numero',
      respuesta: fracExpr(casos, 36),
      respuestaTex: fracTex(casos, 36),
      pasos: [
        { texto: tx('paso.dados', 'Hay 36 resultados posibles; cuenta las parejas que suman {s}:', { s }), tex: `${casos}` },
        { tex: `P = \\frac{${casos}}{36} = ${fracTex(casos, 36)}` },
      ],
    }
  }
  const r = rng.entero(2, 6)
  const otras = rng.entero(2, 8)
  const t = r + otras
  const [num, den] = [r * (r - 1), t * (t - 1)]
  return {
    pregunta: tx('p.sinReemplazo', 'Una bolsa tiene {r} rojas y {o} de otros colores. Se sacan dos sin devolver. ¿Probabilidad de que ambas sean rojas?', { r, o: otras }),
    tipo: 'numero',
    respuesta: fracExpr(num, den),
    respuestaTex: fracTex(num, den),
    pasos: [{ texto: tx('paso.sinReemplazo', 'Multiplica: la segunda tiene una roja y una bola menos.'), tex: `\\frac{${r}}{${t}} \\cdot \\frac{${r - 1}}{${t - 1}} = ${fracTex(num, den)}` }],
  }
}

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1))

const combinatoria: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const n = rng.entero(3, 7)
    return {
      pregunta: tx('p.ordenar', '¿De cuántas formas se pueden ordenar {n} libros en un estante?', { n }),
      tipo: 'numero',
      respuesta: String(fact(n)),
      respuestaTex: `${n}! = ${fact(n)}`,
      pasos: [{ texto: tx('paso.factorial', 'Son permutaciones: n! = n · (n − 1) · … · 1.'), tex: `${Array.from({ length: n }, (_, i) => n - i).join(' \\cdot ')} = ${fact(n)}` }],
    }
  }
  const n = rng.entero(5, 10)
  const k = rng.entero(2, 4)
  if (nivel === 2) {
    const r = fact(n) / fact(n - k)
    return {
      pregunta: tx('p.podio', 'En una carrera hay {n} corredores. ¿De cuántas formas puede quedar un podio de {k} lugares?', { n, k }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [{ texto: tx('paso.variacion', 'Importa el orden: n · (n − 1) · … (k factores).'), tex: `${Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ')} = ${r}` }],
    }
  }
  const r = fact(n) / (fact(k) * fact(n - k))
  return {
    pregunta: tx('p.comite', 'De {n} personas se elige un equipo de {k}. ¿Cuántos equipos distintos hay?', { n, k }),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: `\\binom{${n}}{${k}} = ${r}`,
    pasos: [{ texto: tx('paso.combinacion', 'No importa el orden: combinaciones n! / (k! (n − k)!).'), tex: `\\binom{${n}}{${k}} = \\frac{${n}!}{${k}!\\,${n - k}!} = ${r}` }],
  }
}

const normal: Generador = (rng, nivel) => {
  const mu = rng.entero(5, 20) * 10
  const sigma = rng.entero(2, 15)
  if (nivel === 2) {
    const z = rng.noCero(-6, 6) / 2
    const x = mu + z * sigma
    return {
      pregunta: tx('p.zscore', 'Con media {mu} y desviación estándar {s}, ¿cuál es el puntaje z de {x}?', { mu, s: sigma, x }),
      tipo: 'numero',
      respuesta: String(z),
      respuestaTex: `z = ${decTex(z)}`,
      pasos: [{ texto: tx('paso.zscore', 'Resta la media y divide entre la desviación:'), tex: `z = \\frac{${x} - ${mu}}{${sigma}} = ${decTex(z)}` }],
    }
  }
  const k = nivel === 1 ? rng.elegir([1, 2, 3]) : 1
  const dentro = { 1: 68, 2: 95, 3: 99.7 }[k] ?? 68
  if (nivel === 1) {
    return {
      pregunta: tx('p.regla', 'Media {mu}, desviación {s}. ¿Qué porcentaje de los datos cae entre {a} y {b}? (solo el número)', {
        mu,
        s: sigma,
        a: mu - k * sigma,
        b: mu + k * sigma,
      }),
      tipo: 'numero',
      respuesta: String(dentro),
      respuestaTex: `${dentro}\\,\\%`,
      tolerancia: 0.01,
      pasos: [{ texto: tx('paso.regla', 'Regla 68-95-99.7: a 1, 2 y 3 desviaciones de la media.'), tex: `\\mu \\pm ${k}\\sigma \\Rightarrow ${dentro}\\,\\%` }],
    }
  }
  return {
    pregunta: tx('p.cola', 'Media {mu}, desviación {s}. ¿Qué porcentaje de los datos supera {b}? (solo el número)', { mu, s: sigma, b: mu + sigma }),
    tipo: 'numero',
    respuesta: '16',
    respuestaTex: '16\\,\\%',
    tolerancia: 0.02,
    pasos: [
      { texto: tx('paso.regla', 'Regla 68-95-99.7: a 1, 2 y 3 desviaciones de la media.'), tex: `\\mu \\pm \\sigma \\Rightarrow 68\\,\\%` },
      { texto: tx('paso.cola', 'Fuera queda el 32 %, repartido en dos colas iguales:'), tex: `32 \\div 2 = 16` },
    ],
  }
}

export const GEN_PROBABILIDAD: Record<string, Generador> = {
  centrales,
  probabilidad,
  combinatoria,
  normal,
}

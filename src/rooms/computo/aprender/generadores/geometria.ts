import type { Generador } from '../../../../core/aprendizaje/tipos'
import { decTex, fracExpr, fracTex, limpio, tx } from '../util'

/** Unidad 5 · Geometría. Las respuestas con π aceptan el valor redondeado. */

/**
 * Tolerancia de quien redondea a 2 decimales: ±0,01 en valor absoluto. El
 * corrector la mide relativa al resultado, así que se divide entre él.
 */
const tolRedondeo = (v: number) => 0.011 / Math.max(1, Math.abs(v))

const angulos: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const a = rng.entero(10, 80)
    const sup = rng.sig() < 0.5
    const r = (sup ? 180 : 90) - a
    return {
      pregunta: sup
        ? tx('p.suplemento', '¿Cuánto mide el suplemento de un ángulo de {a}°?', { a })
        : tx('p.complemento', '¿Cuánto mide el complemento de un ángulo de {a}°?', { a }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: `${r}^\\circ`,
      pasos: [
        sup
          ? { texto: tx('paso.suplemento', 'Dos ángulos suplementarios suman 180°:'), tex: `180 - ${a} = ${r}` }
          : { texto: tx('paso.complemento', 'Dos ángulos complementarios suman 90°:'), tex: `90 - ${a} = ${r}` },
      ],
    }
  }
  if (nivel === 2) {
    const a = rng.entero(20, 90)
    const b = rng.entero(20, 150 - a)
    const r = 180 - a - b
    return {
      pregunta: tx('p.tercerAngulo', 'Dos ángulos de un triángulo miden {a}° y {b}°. ¿Cuánto mide el tercero?', { a, b }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: `${r}^\\circ`,
      pasos: [{ texto: tx('paso.sumaTriangulo', 'Los ángulos de un triángulo suman 180°:'), tex: `180 - ${a} - ${b} = ${r}` }],
    }
  }
  const n = rng.elegir([5, 6, 8, 9, 10, 12])
  const r = (180 * (n - 2)) / n
  return {
    pregunta: tx('p.poligono', '¿Cuánto mide cada ángulo interior de un polígono regular de {n} lados?', { n }),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: `${r}^\\circ`,
    pasos: [
      { texto: tx('paso.sumaPoligono', 'La suma de sus ángulos es 180° · (n − 2):'), tex: `180 \\cdot ${n - 2} = ${180 * (n - 2)}` },
      { texto: tx('paso.repartir', 'Repártela entre los {n} ángulos:', { n }), tex: `${180 * (n - 2)} \\div ${n} = ${r}` },
    ],
  }
}

const areas: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const b = rng.entero(3, 20)
    const h = rng.entero(3, 20)
    const perimetro = rng.sig() < 0.5
    const r = perimetro ? 2 * (b + h) : b * h
    return {
      pregunta: perimetro
        ? tx('p.perimetroRect', 'Un rectángulo mide {b} por {h}. ¿Cuál es su perímetro?', { b, h })
        : tx('p.areaRect', 'Un rectángulo mide {b} por {h}. ¿Cuál es su área?', { b, h }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [perimetro ? { tex: `P = 2(${b} + ${h}) = ${r}` } : { tex: `A = ${b} \\times ${h} = ${r}` }],
    }
  }
  if (nivel === 2) {
    const b = rng.entero(3, 20)
    const h = rng.entero(2, 15)
    const r = limpio((b * h) / 2)
    return {
      pregunta: tx('p.areaTriangulo', 'Un triángulo tiene base {b} y altura {h}. ¿Cuál es su área?', { b, h }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: decTex(r),
      pasos: [{ texto: tx('paso.areaTriangulo', 'Base por altura entre dos:'), tex: `A = \\frac{${b} \\cdot ${h}}{2} = ${decTex(r)}` }],
    }
  }
  const radio = rng.entero(1, 12)
  return {
    pregunta: tx('p.areaCirculo', 'Un círculo tiene radio {r}. ¿Cuál es su área? (puedes escribir pi)', { r: radio }),
    tipo: 'numero',
    respuesta: `${radio * radio}*pi`,
    respuestaTex: `${radio * radio}\\pi \\approx ${(radio * radio * Math.PI).toFixed(2)}`,
    tolerancia: tolRedondeo(radio * radio * Math.PI),
    pasos: [{ texto: tx('paso.areaCirculo', 'Área del círculo: π por el radio al cuadrado:'), tex: `A = \\pi \\cdot ${radio}^2 = ${radio * radio}\\pi` }],
  }
}

const TERNAS = [
  [3, 4, 5],
  [5, 12, 13],
  [6, 8, 10],
  [8, 15, 17],
  [9, 12, 15],
  [7, 24, 25],
]

const pitagoras: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const [a, b, c] = rng.elegir(TERNAS)
    if (nivel === 1) {
      return {
        pregunta: tx('p.hipotenusa', 'Los catetos miden {a} y {b}. ¿Cuánto mide la hipotenusa?', { a, b }),
        tipo: 'numero',
        respuesta: String(c),
        respuestaTex: String(c),
        pasos: [{ texto: tx('paso.pitagoras', 'Teorema de Pitágoras: c² = a² + b².'), tex: `c = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}` }],
      }
    }
    return {
      pregunta: tx('p.cateto', 'La hipotenusa mide {c} y un cateto {a}. ¿Cuánto mide el otro cateto?', { c, a }),
      tipo: 'numero',
      respuesta: String(b),
      respuestaTex: String(b),
      pasos: [{ texto: tx('paso.cateto', 'Despeja: b² = c² − a².'), tex: `b = \\sqrt{${c * c} - ${a * a}} = \\sqrt{${b * b}} = ${b}` }],
    }
  }
  const a = rng.entero(2, 9)
  let b = rng.entero(2, 9)
  if ((a * a + b * b) ** 0.5 % 1 === 0) b++
  const s = a * a + b * b
  return {
    pregunta: tx('p.hipotenusaDec', 'Los catetos miden {a} y {b}. ¿Cuánto mide la hipotenusa? (puedes escribir sqrt o redondear a 2 decimales)', { a, b }),
    tipo: 'numero',
    respuesta: `sqrt(${s})`,
    respuestaTex: `\\sqrt{${s}} \\approx ${Math.sqrt(s).toFixed(2)}`,
    tolerancia: tolRedondeo(Math.sqrt(s)),
    pasos: [{ texto: tx('paso.pitagoras', 'Teorema de Pitágoras: c² = a² + b².'), tex: `c = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${s}}` }],
  }
}

const volumenes: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const [l, w, h] = [rng.entero(2, 12), rng.entero(2, 12), rng.entero(2, 12)]
    const r = l * w * h
    return {
      pregunta: tx('p.volPrisma', 'Una caja mide {l} × {w} × {h}. ¿Cuál es su volumen?', { l, w, h }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [{ texto: tx('paso.volPrisma', 'Largo por ancho por alto:'), tex: `V = ${l} \\cdot ${w} \\cdot ${h} = ${r}` }],
    }
  }
  const r = rng.entero(1, 6)
  const h = rng.entero(2, 12)
  const figura = nivel === 2 ? 'cilindro' : rng.elegir(['cono', 'esfera'] as const)
  const [num, den] = figura === 'cilindro' ? [r * r * h, 1] : figura === 'cono' ? [r * r * h, 3] : [4 * r ** 3, 3]
  const pregunta =
    figura === 'cilindro'
      ? tx('p.volCilindro', 'Un cilindro tiene radio {r} y altura {h}. ¿Cuál es su volumen? (puedes escribir pi)', { r, h })
      : figura === 'cono'
        ? tx('p.volCono', 'Un cono tiene radio {r} y altura {h}. ¿Cuál es su volumen? (puedes escribir pi)', { r, h })
        : tx('p.volEsfera', 'Una esfera tiene radio {r}. ¿Cuál es su volumen? (puedes escribir pi)', { r })
  const formula =
    figura === 'cilindro' ? `V = \\pi r^2 h = \\pi \\cdot ${r}^2 \\cdot ${h}` : figura === 'cono' ? `V = \\tfrac{1}{3}\\pi r^2 h = \\tfrac{1}{3}\\pi \\cdot ${r}^2 \\cdot ${h}` : `V = \\tfrac{4}{3}\\pi r^3 = \\tfrac{4}{3}\\pi \\cdot ${r}^3`
  return {
    pregunta,
    tipo: 'numero',
    respuesta: `${fracExpr(num, den)}*pi`,
    respuestaTex: `${fracTex(num, den)}\\pi \\approx ${((num / den) * Math.PI).toFixed(2)}`,
    tolerancia: tolRedondeo((num / den) * Math.PI),
    pasos: [{ tex: `${formula} = ${fracTex(num, den)}\\pi` }],
  }
}

const trigTriangulo: Generador = (rng, nivel) => {
  const h = rng.entero(4, 20)
  if (nivel === 1) {
    const g = rng.elegir([30, 60])
    const f = rng.elegir(['sin', 'cos'] as const)
    const val = f === 'sin' ? (g === 30 ? 0.5 : Math.sqrt(3) / 2) : g === 30 ? Math.sqrt(3) / 2 : 0.5
    const r = limpio(h * val)
    const opuesto = f === 'sin'
    return {
      pregunta: opuesto
        ? tx('p.opuesto', 'La hipotenusa mide {h} y el ángulo {g}°. ¿Cuánto mide el cateto opuesto? (redondea a 2 decimales)', { h, g })
        : tx('p.adyacente', 'La hipotenusa mide {h} y el ángulo {g}°. ¿Cuánto mide el cateto adyacente? (redondea a 2 decimales)', { h, g }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: decTex(Number(r.toFixed(2))),
      tolerancia: tolRedondeo(r),
      pasos: [
        opuesto
          ? { texto: tx('paso.seno', 'Seno = opuesto / hipotenusa, así que opuesto = h · sen(θ):'), tex: `${h} \\cdot \\sin(${g}^\\circ) \\approx ${r.toFixed(2)}` }
          : { texto: tx('paso.coseno', 'Coseno = adyacente / hipotenusa, así que adyacente = h · cos(θ):'), tex: `${h} \\cdot \\cos(${g}^\\circ) \\approx ${r.toFixed(2)}` },
      ],
    }
  }
  const g = nivel === 2 ? rng.elegir([20, 35, 40, 50, 55, 70]) : rng.entero(15, 75)
  const r = h * Math.tan((g * Math.PI) / 180)
  return {
    pregunta: tx('p.tangente', 'El cateto adyacente mide {h} y el ángulo {g}°. ¿Cuánto mide el cateto opuesto? (redondea a 2 decimales)', { h, g }),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: r.toFixed(2),
    tolerancia: tolRedondeo(r),
    pasos: [{ texto: tx('paso.tangente', 'Tangente = opuesto / adyacente, así que opuesto = adyacente · tan(θ):'), tex: `${h} \\cdot \\tan(${g}^\\circ) \\approx ${r.toFixed(2)}` }],
  }
}

export const GEN_GEOMETRIA: Record<string, Generador> = {
  angulos,
  areas,
  pitagoras,
  volumenes,
  trigTriangulo,
}

import type { Generador } from '../../../../core/aprendizaje/tipos'
import { conSigno, decTex, fracExpr, fracTex, limpio, opciones, polTex, tx } from '../util'

/** Unidad 4 · Funciones. */

const evaluar: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const coefs = nivel === 1 ? [rng.noCero(-5, 5), rng.entero(-9, 9)] : [rng.noCero(-3, 3), rng.entero(-6, 6), rng.entero(-9, 9)]
    const x = rng.entero(-4, 4)
    const r = coefs.reduce((acc, c) => acc * x + c, 0)
    return {
      pregunta: tx('p.evaluaF', 'Calcula f({x}):', { x }),
      tex: `f(x) = ${polTex(coefs)}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: `f(${x}) = ${r}`,
      pasos: [{ texto: tx('paso.sustituye', 'Sustituye x por {x}, con paréntesis:', { x }), tex: `${polTex(coefs).replace(/x/g, `(${x})`)} = ${r}` }],
    }
  }
  // Composición f(g(k)).
  const a = rng.noCero(-3, 3)
  const b = rng.entero(-5, 5)
  const c = rng.noCero(-3, 3)
  const d = rng.entero(-5, 5)
  const k = rng.entero(-3, 3)
  const g = c * k + d
  const r = a * g + b
  return {
    pregunta: tx('p.compone', 'Con f y g así, calcula f(g({k})):', { k }),
    tex: `f(x) = ${polTex([a, b])},\\quad g(x) = ${polTex([c, d])}`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.adentro', 'Primero la función de adentro:'), tex: `g(${k}) = ${g}` },
      { texto: tx('paso.afuera', 'Luego la de afuera con ese resultado:'), tex: `f(${g}) = ${r}` },
    ],
  }
}

const dominio: Generador = (rng) => {
  const a = rng.noCero(-6, 6)
  const tipo = rng.elegir(['raiz', 'cociente', 'log'] as const)
  const base = `x ${conSigno(-a)}`
  const f = tipo === 'raiz' ? `\\sqrt{${base}}` : tipo === 'cociente' ? `\\frac{1}{${base}}` : `\\ln(${base})`
  const correcta = tipo === 'raiz' ? `x \\ge ${a}` : tipo === 'cociente' ? `x \\ne ${a}` : `x > ${a}`
  const { opciones: ops, respuesta } = opciones(rng, correcta, [`x \\ge ${a}`, `x \\ne ${a}`, `x > ${a}`, `x \\le ${a}`, `x > ${-a}`])
  return {
    pregunta: tx('p.dominio', '¿Cuál es el dominio de la función?'),
    tex: `f(x) = ${f}`,
    tipo: 'opcion',
    respuesta,
    respuestaTex: correcta,
    opciones: ops,
    pasos: [
      tipo === 'raiz'
        ? { texto: tx('paso.domRaiz', 'Dentro de una raíz cuadrada no puede haber negativos:'), tex: `${base} \\ge 0` }
        : tipo === 'cociente'
          ? { texto: tx('paso.domCociente', 'No se puede dividir entre cero:'), tex: `${base} \\ne 0` }
          : { texto: tx('paso.domLog', 'El logaritmo solo existe para positivos:'), tex: `${base} > 0` },
      { tex: correcta },
    ],
  }
}

/** Pendiente entre dos puntos; en el nivel 3, la ecuación entera de la recta. */
const pendiente: Generador = (rng, nivel) => {
  const x1 = rng.entero(-5, 5)
  let x2 = rng.entero(-5, 5)
  if (x2 === x1) x2 = x1 + rng.noCero(1, 3)
  const m = nivel === 1 ? rng.noCero(-4, 4) : rng.noCero(-6, 6) / rng.elegir([1, 2])
  const b = rng.entero(-6, 6)
  const y1 = limpio(m * x1 + b)
  const y2 = limpio(m * x2 + b)
  const [mn, md] = [Math.round((y2 - y1) * 6), (x2 - x1) * 6]
  const pasoM = { texto: tx('paso.pendiente', 'Pendiente = cambio en y entre cambio en x:'), tex: `m = \\frac{${decTex(y2)} - (${decTex(y1)})}{${x2} - (${x1})} = ${fracTex(mn, md)}` }
  if (nivel < 3) {
    return {
      pregunta: tx('p.pendiente', 'Calcula la pendiente de la recta que pasa por los dos puntos:'),
      tex: `(${x1}, ${decTex(y1)}),\\; (${x2}, ${decTex(y2)})`,
      tipo: 'numero',
      respuesta: fracExpr(mn, md),
      respuestaTex: `m = ${fracTex(mn, md)}`,
      pasos: [pasoM],
    }
  }
  const respuesta = `(${fracExpr(mn, md)})*x + (${decTex(b)})`
  return {
    pregunta: tx('p.recta', 'Escribe la ecuación de la recta (y = …) que pasa por los dos puntos:'),
    tex: `(${x1}, ${decTex(y1)}),\\; (${x2}, ${decTex(y2)})`,
    tipo: 'expresion',
    variable: 'x',
    respuesta,
    respuestaTex: `y = ${fracTex(mn, md)}x ${conSigno(b)}`,
    pasos: [
      pasoM,
      { texto: tx('paso.ordenada', 'Despeja b sustituyendo un punto en y = mx + b:'), tex: `b = ${decTex(y1)} - (${fracTex(mn, md)})(${x1}) = ${b}` },
    ],
  }
}

/** Vértice de una parábola dada en forma expandida. */
const vertice: Generador = (rng, nivel) => {
  const a = nivel === 1 ? 1 : rng.noCero(-3, 3)
  const h = rng.entero(-5, 5)
  const k = rng.entero(-9, 9)
  const coefs = [a, -2 * a * h, a * h * h + k]
  if (nivel === 3) {
    const disc = coefs[1] ** 2 - 4 * coefs[0] * coefs[2]
    const n = disc > 0 ? 2 : disc === 0 ? 1 : 0
    const { opciones: ops, respuesta } = opciones(rng, String(n), ['0', '1', '2'])
    return {
      pregunta: tx('p.cortes', '¿Cuántas veces corta la parábola al eje x?'),
      tex: `y = ${polTex(coefs)}`,
      tipo: 'opcion',
      respuesta,
      respuestaTex: String(n),
      opciones: ops,
      pasos: [
        { texto: tx('paso.discriminante', 'Calcula el discriminante:'), tex: `\\Delta = b^2 - 4ac = ${disc}` },
        { texto: tx('paso.signoDisc', 'Si es positivo corta dos veces; si es cero, una; si es negativo, ninguna.') },
      ],
    }
  }
  return {
    pregunta: tx('p.vertice', 'Encuentra el vértice de la parábola. Escribe h, k separados por coma:'),
    tex: `y = ${polTex(coefs)}`,
    tipo: 'lista',
    ordenado: true,
    respuesta: `${h}, ${k}`,
    respuestaTex: `(${h}, ${k})`,
    pasos: [
      { texto: tx('paso.verticeX', 'La x del vértice es −b/(2a):'), tex: `h = \\frac{${-coefs[1]}}{${2 * a}} = ${h}` },
      { texto: tx('paso.verticeY', 'Sustituye h en la función para obtener la y:'), tex: `k = f(${h}) = ${k}` },
    ],
  }
}

const exponencial: Generador = (rng, nivel) => {
  const b = rng.elegir([2, 3, 5, 10])
  const n = rng.entero(2, b === 2 ? 7 : 4)
  if (nivel === 1) {
    return {
      pregunta: tx('p.resuelveExp', 'Resuelve para x:'),
      tex: `${b}^{x} = ${b ** n}`,
      tipo: 'numero',
      respuesta: String(n),
      respuestaTex: `x = ${n}`,
      pasos: [{ texto: tx('paso.mismaBase', 'Escribe el número como potencia de la misma base:'), tex: `${b ** n} = ${b}^{${n}} \\Rightarrow x = ${n}` }],
    }
  }
  if (nivel === 2) {
    return {
      pregunta: tx('p.calcula', 'Calcula:'),
      tex: `\\log_{${b}} ${b ** n}`,
      tipo: 'numero',
      respuesta: String(n),
      respuestaTex: String(n),
      pasos: [{ texto: tx('paso.logDef', 'El logaritmo pregunta a qué exponente hay que elevar la base:'), tex: `${b}^{${n}} = ${b ** n}` }],
    }
  }
  const m = rng.entero(2, 3)
  const p = rng.entero(1, 3)
  return {
    pregunta: tx('p.calcula', 'Calcula:'),
    tex: `\\log_{10} ${10 ** m} + \\log_{10} ${10 ** p}`,
    tipo: 'numero',
    respuesta: String(m + p),
    respuestaTex: String(m + p),
    pasos: [{ texto: tx('paso.logSuma', 'La suma de logaritmos es el logaritmo del producto:'), tex: `\\log_{10} 10^{${m + p}} = ${m + p}` }],
  }
}

const NOTABLES: { g: number; sin: [string, string]; cos: [string, string] }[] = [
  { g: 30, sin: ['1/2', '\\frac{1}{2}'], cos: ['sqrt(3)/2', '\\frac{\\sqrt{3}}{2}'] },
  { g: 45, sin: ['sqrt(2)/2', '\\frac{\\sqrt{2}}{2}'], cos: ['sqrt(2)/2', '\\frac{\\sqrt{2}}{2}'] },
  { g: 60, sin: ['sqrt(3)/2', '\\frac{\\sqrt{3}}{2}'], cos: ['1/2', '\\frac{1}{2}'] },
  { g: 90, sin: ['1', '1'], cos: ['0', '0'] },
]

const trigonometricas: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const a = rng.elegir(NOTABLES)
    const f = rng.elegir(['sin', 'cos'] as const)
    const [expr, tex] = a[f]
    return {
      pregunta: tx('p.trigNotable', 'Calcula (puedes escribir sqrt(3)/2):'),
      tex: `\\${f}(${a.g}^\\circ)`,
      tipo: 'numero',
      respuesta: expr,
      respuestaTex: tex,
      pasos: [{ texto: tx('paso.trigNotable', 'Es un ángulo notable: sale del triángulo equilátero o del cuadrado.'), tex: `\\${f}(${a.g}^\\circ) = ${tex}` }],
    }
  }
  if (nivel === 2) {
    const g = rng.elegir([30, 45, 60, 90, 120, 135, 150, 180, 270])
    const [n, d] = [g, 180]
    return {
      pregunta: tx('p.aRadianes', 'Convierte a radianes (puedes escribir pi/3):'),
      tex: `${g}^\\circ`,
      tipo: 'numero',
      respuesta: `${fracExpr(n, d)}*pi`,
      respuestaTex: `${fracTex(n, d)}\\pi`,
      pasos: [{ texto: tx('paso.radianes', 'Multiplica por π/180:'), tex: `${g} \\cdot \\frac{\\pi}{180} = ${fracTex(n, d)}\\pi` }],
    }
  }
  const b = rng.entero(2, 6)
  return {
    pregunta: tx('p.periodo', '¿Cuál es el periodo de la función? (puedes escribir pi/2)'),
    tex: `f(x) = \\sin(${b}x)`,
    tipo: 'numero',
    respuesta: `${fracExpr(2, b)}*pi`,
    respuestaTex: `${fracTex(2, b)}\\pi`,
    pasos: [{ texto: tx('paso.periodo', 'El periodo de sin(bx) es 2π entre b:'), tex: `T = \\frac{2\\pi}{${b}} = ${fracTex(2, b)}\\pi` }],
  }
}

export const GEN_FUNCIONES: Record<string, Generador> = {
  evaluar,
  dominio,
  pendiente,
  vertice,
  exponencial,
  trigonometricas,
}

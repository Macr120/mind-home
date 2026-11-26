import type { Generador } from '../../../../core/aprendizaje/tipos'
import { conSigno, fracExpr, fracTex, opciones, polTex, tx } from '../util'

/** Unidad 3 · Álgebra. */

const valorNumerico: Generador = (rng, nivel) => {
  const coefs = nivel === 1 ? [rng.noCero(-5, 5), rng.entero(-9, 9)] : [rng.noCero(-4, 4), rng.entero(-6, 6), rng.entero(-9, 9)]
  const x = rng.noCero(nivel === 3 ? -4 : -3, nivel === 3 ? 4 : 3)
  const r = coefs.reduce((acc, c) => acc * x + c, 0)
  return {
    pregunta: tx('p.valor', 'Calcula el valor de la expresión para x = {x}:', { x }),
    tex: polTex(coefs),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.sustituye', 'Sustituye x por {x}, con paréntesis:', { x }), tex: polTex(coefs).replace(/x/g, `(${x})`) },
      { texto: tx('paso.opera', 'Opera respetando la jerarquía:'), tex: `= ${r}` },
    ],
  }
}

/** (x + a)(x + b) expandido; se elige la factorización correcta. */
const factorizar: Generador = (rng, nivel) => {
  const a = rng.noCero(-9, 9)
  let b = rng.noCero(-9, 9)
  // En el nivel 1 nada de diferencias de cuadrados (sin término en x).
  if (nivel === 1 && b === -a) b = a
  const binom = (n: number) => `(x ${conSigno(n)})`
  const correcta = `${binom(a)}${binom(b)}`
  const sugeridas = [`${binom(-a)}${binom(-b)}`, `${binom(a)}${binom(-b)}`, `${binom(-a)}${binom(b)}`, `${binom(a + b)}${binom(1)}`]
  const { opciones: ops, respuesta } = opciones(rng, correcta, sugeridas)
  return {
    pregunta: tx('p.factoriza', 'Elige la factorización correcta:'),
    tex: polTex([1, a + b, a * b]),
    tipo: 'opcion',
    respuesta,
    respuestaTex: correcta,
    opciones: ops,
    pasos: [
      { texto: tx('paso.sumaProducto', 'Busca dos números que sumen {s} y multiplicados den {p}:', { s: a + b, p: a * b }), tex: `${a} + ${b} = ${a + b},\\quad ${a} \\cdot ${b} = ${a * b}` },
      { tex: `${polTex([1, a + b, a * b])} = ${correcta}` },
    ],
  }
}

/** Términos semejantes: se elige la expresión reducida. */
const semejantes: Generador = (rng) => {
  const a = rng.noCero(-6, 6)
  const b = rng.noCero(-6, 6)
  const c = rng.entero(-9, 9)
  const d = rng.entero(-9, 9)
  const tex = `${polTex([a, c])} ${conSigno(b)}x ${conSigno(d)}`
  const correcta = polTex([a + b, c + d])
  const { opciones: ops, respuesta } = opciones(rng, correcta, [
    polTex([a - b, c + d]),
    polTex([a + b, c - d]),
    polTex([a + b + c + d, 0]),
    polTex([a * b, c + d]),
  ])
  return {
    pregunta: tx('p.reduce', 'Reduce los términos semejantes:'),
    tex,
    tipo: 'opcion',
    respuesta,
    respuestaTex: correcta,
    opciones: ops,
    pasos: [
      { texto: tx('paso.juntaX', 'Junta los términos con x y, aparte, los números:'), tex: `(${a} ${conSigno(b)})x + (${c} ${conSigno(d)})` },
      { tex: `= ${correcta}` },
    ],
  }
}

const lineal: Generador = (rng, nivel) => {
  const a = rng.noCero(-7, 7)
  if (nivel === 1) {
    const x = rng.entero(-9, 9)
    const b = rng.entero(-15, 15)
    const c = a * x + b
    return {
      pregunta: tx('p.despeja', 'Resuelve para x:'),
      tex: `${polTex([a, b])} = ${c}`,
      tipo: 'numero',
      respuesta: String(x),
      respuestaTex: `x = ${x}`,
      pasos: [
        { texto: tx('paso.pasaNum', 'Pasa el número al otro lado (cambia de signo):'), tex: `${polTex([a, 0])} = ${c} ${conSigno(-b)} = ${c - b}` },
        { texto: tx('paso.divideCoef', 'Divide entre el coeficiente de x:'), tex: `x = \\frac{${c - b}}{${a}} = ${x}` },
      ],
    }
  }
  // a(x + b) = c·x + d, con x = p/q (entera en el nivel 2, fraccionaria en el 3).
  const q = nivel === 3 ? rng.elegir([2, 3, 4]) : 1
  const p = rng.noCero(-9, 9)
  const b = rng.noCero(-6, 6)
  let c = rng.noCero(-5, 5)
  if (c === a) c = a > 0 ? a - 1 || -1 : a + 1
  // d = (a − c)·x + a·b  →  como fracción dn/q.
  const dn = (a - c) * p + a * b * q
  const dTex = fracTex(Math.abs(dn), q)
  const lado = `${polTex([c, 0])} ${dn < 0 ? '-' : '+'} ${dTex}`
  return {
    pregunta: tx('p.despeja', 'Resuelve para x:'),
    tex: `${a}(x ${conSigno(b)}) = ${lado}`,
    tipo: 'numero',
    respuesta: fracExpr(p, q),
    respuestaTex: `x = ${fracTex(p, q)}`,
    pasos: [
      { texto: tx('paso.distribuye', 'Reparte el {a} dentro del paréntesis:', { a }), tex: `${polTex([a, a * b])} = ${lado}` },
      { texto: tx('paso.agrupa', 'Agrupa las x a la izquierda y los números a la derecha:'), tex: `${polTex([a - c, 0])} = ${fracTex((a - c) * p, q)}` },
      { texto: tx('paso.divideCoef', 'Divide entre el coeficiente de x:'), tex: `x = ${fracTex(p, q)}` },
    ],
  }
}

const cuadratica: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const r1 = rng.entero(-9, 9)
    const r2 = rng.entero(-9, 9)
    const k = nivel === 2 ? rng.elegir([1, 2, 3, -1]) : 1
    const coefs = [k, -k * (r1 + r2), k * r1 * r2]
    const raices = r1 === r2 ? [r1] : [r1, r2]
    return {
      pregunta: tx('p.raices', 'Encuentra las soluciones (sepáralas con coma):'),
      tex: `${polTex(coefs)} = 0`,
      tipo: 'lista',
      respuesta: raices.join(', '),
      respuestaTex: `x = ${raices.join(',\\; ')}`,
      pasos: [
        ...(k !== 1 ? [{ texto: tx('paso.divideTodo', 'Divide toda la ecuación entre {k}:', { k }), tex: `${polTex([1, -(r1 + r2), r1 * r2])} = 0` }] : []),
        { texto: tx('paso.factorizaIgual', 'Factoriza:'), tex: `(x ${conSigno(-r1)})(x ${conSigno(-r2)}) = 0` },
        { texto: tx('paso.cadaFactor', 'Cada factor puede valer cero:'), tex: `x = ${raices.join(',\\; ')}` },
      ],
    }
  }
  // Fórmula general con discriminante no cuadrado: respuesta redondeada.
  let a = rng.noCero(1, 3)
  let b = rng.entero(-9, 9)
  let c = rng.entero(-9, 9)
  while (b * b - 4 * a * c <= 0 || Number.isInteger(Math.sqrt(b * b - 4 * a * c))) {
    a = rng.noCero(1, 3)
    b = rng.entero(-9, 9)
    c = rng.entero(-9, 9)
  }
  const disc = b * b - 4 * a * c
  const x1 = (-b + Math.sqrt(disc)) / (2 * a)
  const x2 = (-b - Math.sqrt(disc)) / (2 * a)
  return {
    pregunta: tx('p.raicesDec', 'Resuelve con la fórmula general (redondea a 2 decimales, separa con coma):'),
    tex: `${polTex([a, b, c])} = 0`,
    tipo: 'lista',
    respuesta: `${x1}, ${x2}`,
    respuestaTex: `x = \\frac{${-b} \\pm \\sqrt{${disc}}}{${2 * a}} \\approx ${x1.toFixed(2)},\\; ${x2.toFixed(2)}`,
    tolerancia: 0.01,
    pasos: [
      { texto: tx('paso.discriminante', 'Calcula el discriminante:'), tex: `\\Delta = b^2 - 4ac = ${disc}` },
      { texto: tx('paso.formula', 'Aplica la fórmula general:'), tex: `x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{${-b} \\pm \\sqrt{${disc}}}{${2 * a}}` },
    ],
  }
}

const sistema: Generador = (rng, nivel) => {
  const x = rng.entero(-6, 6)
  const y = rng.entero(-6, 6)
  let a = rng.noCero(-4, 4)
  let b = rng.noCero(-4, 4)
  let c = rng.noCero(-4, 4)
  let d = rng.noCero(-4, 4)
  if (nivel === 1) {
    a = 1
    c = 1
    b = rng.noCero(1, 4)
    d = -rng.noCero(1, 4)
  }
  while (a * d - b * c === 0) d++
  const e = a * x + b * y
  const f = c * x + d * y
  const fila = (p: number, q: number, r: number) => `${polTex([p, 0])} ${conSigno(q)}y = ${r}`.replace(/(^|\s)1y/, '$1y')
  return {
    pregunta: tx('p.sistema', 'Resuelve el sistema. Escribe x, y separados por coma:'),
    tex: `\\begin{cases} ${fila(a, b, e)} \\\\ ${fila(c, d, f)} \\end{cases}`,
    tipo: 'lista',
    ordenado: true,
    respuesta: `${x}, ${y}`,
    respuestaTex: `x = ${x},\\; y = ${y}`,
    pasos: [
      { texto: tx('paso.elimina', 'Multiplica las ecuaciones para que una incógnita se cancele al sumarlas o restarlas.') },
      { texto: tx('paso.despejaY', 'Al eliminar x queda una ecuación solo en y:'), tex: `${(a * d - b * c)}y = ${a * f - c * e} \\Rightarrow y = ${y}` },
      { texto: tx('paso.sustituyeX', 'Sustituye y en una ecuación para hallar x:'), tex: `x = ${x}` },
    ],
  }
}

const desigualdad: Generador = (rng) => {
  const a = rng.noCero(-6, 6)
  const k = rng.entero(-8, 8)
  const b = rng.entero(-10, 10)
  const c = a * k + b
  const signos = ['<', '>', '\\le', '\\ge'] as const
  const s = rng.elegir(signos)
  type Signo = (typeof signos)[number]
  const OPUESTO: Record<Signo, Signo> = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' }
  const invierte = (x: Signo): Signo => OPUESTO[x]
  const final = a < 0 ? invierte(s) : s
  const correcta = `x ${final} ${k}`
  const { opciones: ops, respuesta } = opciones(rng, correcta, [`x ${invierte(final)} ${k}`, `x ${final} ${-k}`, `x ${final} ${k + (a > 0 ? 1 : -1)}`, `x ${invierte(final)} ${-k}`])
  return {
    pregunta: tx('p.desigualdad', 'Resuelve la desigualdad:'),
    tex: `${polTex([a, b])} ${s} ${c}`,
    tipo: 'opcion',
    respuesta,
    respuestaTex: correcta,
    opciones: ops,
    pasos: [
      { texto: tx('paso.pasaNum', 'Pasa el número al otro lado (cambia de signo):'), tex: `${polTex([a, 0])} ${s} ${c - b}` },
      a < 0
        ? { texto: tx('paso.inviertes', 'Al dividir entre un número negativo, el signo de la desigualdad se invierte:'), tex: correcta }
        : { texto: tx('paso.divideCoef', 'Divide entre el coeficiente de x:'), tex: correcta },
    ],
  }
}

export const GEN_ALGEBRA: Record<string, Generador> = {
  valorNumerico,
  factorizar,
  semejantes,
  lineal,
  cuadratica,
  sistema,
  desigualdad,
}

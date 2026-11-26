import type { Generador } from '../../../../core/aprendizaje/tipos'
import { limpio, mcd, mcm, tx } from '../util'

/** Unidad 1 · Aritmética. */

const P_CALCULA = () => tx('p.calcula', 'Calcula:')

/** a + b·c − d, con paréntesis y potencias según el nivel. */
const jerarquia: Generador = (rng, nivel) => {
  const a = rng.entero(2, 12)
  const b = rng.entero(2, 9)
  const c = rng.entero(2, 9)
  const d = rng.entero(1, 20)
  if (nivel === 1) {
    const r = a + b * c - d
    return {
      pregunta: P_CALCULA(),
      tex: `${a} + ${b} \\times ${c} - ${d}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [
        { texto: tx('paso.multPrimero', 'Primero las multiplicaciones:'), tex: `${b} \\times ${c} = ${b * c}` },
        { texto: tx('paso.izqDer', 'Después sumas y restas, de izquierda a derecha:'), tex: `${a} + ${b * c} - ${d} = ${r}` },
      ],
    }
  }
  if (nivel === 2) {
    const r = (a + b) * c - d
    return {
      pregunta: P_CALCULA(),
      tex: `(${a} + ${b}) \\times ${c} - ${d}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [
        { texto: tx('paso.parentesis', 'Primero lo que está entre paréntesis:'), tex: `${a} + ${b} = ${a + b}` },
        { texto: tx('paso.multPrimero', 'Primero las multiplicaciones:'), tex: `${a + b} \\times ${c} = ${(a + b) * c}` },
        { texto: tx('paso.izqDer', 'Después sumas y restas, de izquierda a derecha:'), tex: `${(a + b) * c} - ${d} = ${r}` },
      ],
    }
  }
  const e = rng.entero(2, 3)
  const base = rng.entero(2, 5)
  const r = a + base ** e * c - (b + d)
  return {
    pregunta: P_CALCULA(),
    tex: `${a} + ${base}^{${e}} \\times ${c} - (${b} + ${d})`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.parentesis', 'Primero lo que está entre paréntesis:'), tex: `${b} + ${d} = ${b + d}` },
      { texto: tx('paso.potencias', 'Luego las potencias:'), tex: `${base}^{${e}} = ${base ** e}` },
      { texto: tx('paso.multPrimero', 'Primero las multiplicaciones:'), tex: `${base ** e} \\times ${c} = ${base ** e * c}` },
      { texto: tx('paso.izqDer', 'Después sumas y restas, de izquierda a derecha:'), tex: `${a} + ${base ** e * c} - ${b + d} = ${r}` },
    ],
  }
}

/** Factores primos de n como [primo, exponente][]. */
function factores(n: number): [number, number][] {
  const out: [number, number][] = []
  for (let p = 2; p * p <= n; p++) {
    let e = 0
    while (n % p === 0) {
      n /= p
      e++
    }
    if (e) out.push([p, e])
  }
  if (n > 1) out.push([n, 1])
  return out
}

const factTex = (f: [number, number][]) => f.map(([p, e]) => (e > 1 ? `${p}^{${e}}` : String(p))).join(' \\cdot ')

const PRIMOS = [2, 3, 5, 7]

/** Un número armado con primos pequeños, para que la factorización sea a mano. */
function compuesto(rng: { entero(a: number, b: number): number; elegir<T>(l: readonly T[]): T }, nivel: number) {
  let n = 1
  for (let i = 0; i < nivel + 1; i++) n *= rng.elegir(PRIMOS)
  return n * rng.elegir([1, 2, 3])
}

const mcdGen: Generador = (rng, nivel) => {
  const g = rng.entero(2, 6 * nivel)
  let a = g * rng.entero(2, 9)
  let b = g * rng.entero(2, 9)
  if (a === b) b += g
  ;[a, b] = [Math.max(a, b), Math.min(a, b)]
  const r = mcd(a, b)
  return {
    pregunta: tx('p.mcd', 'Encuentra el máximo común divisor:'),
    tex: `\\gcd(${a}, ${b})`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.factoriza', 'Descompón cada número en primos:'), tex: `${a} = ${factTex(factores(a))},\\quad ${b} = ${factTex(factores(b))}` },
      { texto: tx('paso.mcd', 'Multiplica los primos comunes con su menor exponente:'), tex: `\\gcd = ${r}` },
    ],
  }
}

const mcmGen: Generador = (rng, nivel) => {
  const a = rng.entero(2, 6 + 3 * nivel)
  let b = rng.entero(2, 6 + 3 * nivel)
  if (a === b) b++
  const r = mcm(a, b)
  return {
    pregunta: tx('p.mcm', 'Encuentra el mínimo común múltiplo:'),
    tex: `\\operatorname{lcm}(${a}, ${b})`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.factoriza', 'Descompón cada número en primos:'), tex: `${a} = ${factTex(factores(a))},\\quad ${b} = ${factTex(factores(b))}` },
      { texto: tx('paso.mcm', 'Multiplica todos los primos con su mayor exponente:'), tex: `\\operatorname{lcm} = ${r}` },
    ],
  }
}

const mayorPrimo: Generador = (rng, nivel) => {
  const n = compuesto(rng, nivel)
  const f = factores(n)
  const r = f[f.length - 1][0]
  return {
    pregunta: tx('p.mayorPrimo', '¿Cuál es el mayor factor primo de este número?'),
    tex: String(n),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.dividePrimos', 'Divide entre primos (2, 3, 5, 7…) mientras se pueda:'), tex: `${n} = ${factTex(f)}` },
    ],
  }
}

const potencias: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const b = rng.entero(2, 9)
    const e = rng.entero(2, 3)
    return {
      pregunta: P_CALCULA(),
      tex: `${b}^{${e}}`,
      tipo: 'numero',
      respuesta: String(b ** e),
      respuestaTex: String(b ** e),
      pasos: [{ texto: tx('paso.potencia', 'Multiplica la base por sí misma tantas veces como indica el exponente:'), tex: `${Array(e).fill(b).join(' \\times ')} = ${b ** e}` }],
    }
  }
  if (nivel === 2) {
    const r = rng.entero(2, 15)
    return {
      pregunta: P_CALCULA(),
      tex: `\\sqrt{${r * r}}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [{ texto: tx('paso.raiz', 'Busca el número que, multiplicado por sí mismo, da el radicando:'), tex: `${r} \\times ${r} = ${r * r}` }],
    }
  }
  const b = rng.elegir(['a', 'x', 'y'])
  const m = rng.entero(2, 7)
  const n = rng.entero(2, 7)
  const k = rng.entero(1, Math.min(m + n - 1, 5))
  const r = m + n - k
  return {
    pregunta: tx('p.exponente', 'Simplifica y escribe solo el exponente final:'),
    tex: `\\frac{${b}^{${m}} \\cdot ${b}^{${n}}}{${b}^{${k}}} = ${b}^{\\,?}`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: `${b}^{${r}}`,
    pasos: [
      { texto: tx('paso.sumaExp', 'Al multiplicar potencias de la misma base, se suman los exponentes:'), tex: `${b}^{${m}} \\cdot ${b}^{${n}} = ${b}^{${m + n}}` },
      { texto: tx('paso.restaExp', 'Al dividir, se restan:'), tex: `${b}^{${m + n} - ${k}} = ${b}^{${r}}` },
    ],
  }
}

const cientifica: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const m = limpio(rng.entero(11, 99) / 10)
    const e = nivel === 1 ? rng.entero(3, 7) : -rng.entero(2, 6)
    const n = limpio(m * 10 ** e)
    return {
      pregunta: tx('p.cientExp', 'Escribe el número en notación científica. ¿Cuál es el exponente n?'),
      tex: `${n} = ${m} \\times 10^{\\,n}`,
      tipo: 'numero',
      respuesta: String(e),
      respuestaTex: String(e),
      pasos: [
        {
          texto:
            e > 0
              ? tx('paso.cientIzq', 'El punto decimal se mueve {n} lugares a la izquierda: el exponente es positivo.', { n: e })
              : tx('paso.cientDer', 'El punto decimal se mueve {n} lugares a la derecha: el exponente es negativo.', { n: -e }),
          tex: `${n} = ${m} \\times 10^{${e}}`,
        },
      ],
    }
  }
  const a = rng.entero(2, 9)
  const b = rng.entero(2, 9)
  const m = rng.entero(2, 8)
  const n = -rng.entero(1, 5)
  const r = limpio(a * b * 10 ** (m + n))
  return {
    pregunta: tx('p.cientMult', 'Multiplica (puedes responder en notación científica, p. ej. 3.5*10^4):'),
    tex: `(${a} \\times 10^{${m}}) \\cdot (${b} \\times 10^{${n}})`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: `${a * b} \\times 10^{${m + n}}`,
    pasos: [
      { texto: tx('paso.multMantisas', 'Multiplica los números y suma los exponentes de 10:'), tex: `${a} \\cdot ${b} = ${a * b},\\quad 10^{${m} + (${n})} = 10^{${m + n}}` },
    ],
  }
}

export const GEN_ARITMETICA: Record<string, Generador> = {
  jerarquia,
  mcd: mcdGen,
  mcm: mcmGen,
  mayorPrimo,
  potencias,
  cientifica,
}

import type { Generador } from '../../../../core/aprendizaje/tipos'
import { tx } from '../util'

/** Unidad 9 · Lógica y matemática discreta. */

type Formula = { tex: string; f: (p: boolean, q: boolean) => boolean }

const SIMPLES: Formula[] = [
  { tex: 'p \\land q', f: (p, q) => p && q },
  { tex: 'p \\lor q', f: (p, q) => p || q },
  { tex: '\\lnot p', f: (p) => !p },
  { tex: '\\lnot q', f: (_, q) => !q },
]

const COMPUESTAS: Formula[] = [
  { tex: 'p \\rightarrow q', f: (p, q) => !p || q },
  { tex: 'p \\leftrightarrow q', f: (p, q) => p === q },
  { tex: '\\lnot (p \\land q)', f: (p, q) => !(p && q) },
  { tex: '\\lnot p \\lor q', f: (p, q) => !p || q },
  { tex: '(p \\lor q) \\land \\lnot q', f: (p, q) => (p || q) && !q },
  { tex: 'q \\rightarrow p', f: (p, q) => !q || p },
  { tex: '(p \\rightarrow q) \\land (q \\rightarrow p)', f: (p, q) => p === q },
  { tex: 'p \\lor \\lnot p', f: (p) => p || !p },
  { tex: 'p \\land \\lnot q', f: (p, q) => p && !q },
]

/** 1 = verdadera, 0 = falsa: así no depende del idioma. */
const uno = (b: boolean) => (b ? '1' : '0')

const proposiciones: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const { tex, f } = rng.elegir(nivel === 1 ? SIMPLES : COMPUESTAS)
    const p = rng.sig() < 0.5
    const q = rng.sig() < 0.5
    const r = f(p, q)
    return {
      pregunta: tx('p.verdad', 'Con p = {p} y q = {q}, ¿la proposición es verdadera? Escribe 1 si es verdadera y 0 si es falsa:', { p: uno(p), q: uno(q) }),
      tex,
      tipo: 'numero',
      respuesta: uno(r),
      respuestaTex: uno(r),
      pasos: [
        { texto: tx('paso.conectivos', '∧ solo es verdadera si ambas lo son; ∨, si al menos una; → solo es falsa cuando de algo verdadero sale algo falso; ↔, cuando coinciden.') },
        { tex: `${tex.replace(/\bp\b/g, uno(p)).replace(/\bq\b/g, uno(q))} \\equiv ${uno(r)}` },
      ],
    }
  }
  const { tex, f } = rng.elegir(COMPUESTAS)
  const filas = [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
  ] as const
  const n = filas.filter(([p, q]) => f(p, q)).length
  return {
    pregunta: tx('p.filasVerdad', '¿En cuántas de las 4 filas de su tabla de verdad es verdadera la proposición?'),
    tex,
    tipo: 'numero',
    respuesta: String(n),
    respuestaTex: String(n),
    pasos: [
      { texto: tx('paso.tabla', 'Prueba las cuatro combinaciones de p y q:'), tex: filas.map(([p, q]) => `(${uno(p)}, ${uno(q)}) \\to ${uno(f(p, q))}`).join(',\\quad ') },
      ...(n === 4 ? [{ texto: tx('paso.tautologia', 'Es verdadera siempre: es una tautología.') }] : []),
    ],
  }
}

const conjuntos: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const universo = Array.from({ length: 12 }, (_, i) => i + 1)
    const A = universo.filter(() => rng.sig() < 0.4)
    const B = universo.filter(() => rng.sig() < 0.4)
    if (!A.length) A.push(1)
    if (!B.length) B.push(2)
    const union = new Set([...A, ...B]).size
    const inter = A.filter((x) => B.includes(x)).length
    const cual = rng.sig() < 0.5
    const set = (s: number[]) => `\\{${s.join(', ')}\\}`
    return {
      pregunta: cual ? tx('p.cardUnion', '¿Cuántos elementos tiene A ∪ B?') : tx('p.cardInter', '¿Cuántos elementos tiene A ∩ B?'),
      tex: `A = ${set(A)},\\quad B = ${set(B)}`,
      tipo: 'numero',
      respuesta: String(cual ? union : inter),
      respuestaTex: String(cual ? union : inter),
      pasos: [
        cual
          ? { texto: tx('paso.union', 'La unión junta los elementos de los dos, sin repetir:'), tex: `A \\cup B = ${set([...new Set([...A, ...B])].sort((a, b) => a - b))}` }
          : { texto: tx('paso.inter', 'La intersección se queda con los que están en ambos:'), tex: `A \\cap B = ${set(A.filter((x) => B.includes(x)))}` },
      ],
    }
  }
  if (nivel === 2) {
    const ambos = rng.entero(2, 12)
    const a = ambos + rng.entero(3, 20)
    const b = ambos + rng.entero(3, 20)
    const r = a + b - ambos
    return {
      pregunta: tx('p.inclusion', 'En un grupo, {a} personas hablan inglés, {b} francés y {c} hablan los dos. ¿Cuántas hablan al menos uno?', { a, b, c: ambos }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [
        { texto: tx('paso.inclusion', 'Suma los dos grupos y resta los que contaste dos veces:'), tex: `|A \\cup B| = ${a} + ${b} - ${ambos} = ${r}` },
      ],
    }
  }
  if (rng.sig() < 0.5) {
    const n = rng.entero(3, 8)
    return {
      pregunta: tx('p.subconjuntos', 'Un conjunto tiene {n} elementos. ¿Cuántos subconjuntos tiene (contando el vacío y él mismo)?', { n }),
      tipo: 'numero',
      respuesta: String(2 ** n),
      respuestaTex: `2^{${n}} = ${2 ** n}`,
      pasos: [{ texto: tx('paso.subconjuntos', 'Cada elemento puede estar o no estar: son 2 opciones por elemento.'), tex: `2^{${n}} = ${2 ** n}` }],
    }
  }
  const m = rng.entero(2, 9)
  const n = rng.entero(2, 9)
  return {
    pregunta: tx('p.cartesiano', 'A tiene {m} elementos y B tiene {n}. ¿Cuántos pares ordenados tiene A × B?', { m, n }),
    tipo: 'numero',
    respuesta: String(m * n),
    respuestaTex: String(m * n),
    pasos: [{ texto: tx('paso.cartesiano', 'Cada elemento de A se empareja con cada uno de B:'), tex: `${m} \\cdot ${n} = ${m * n}` }],
  }
}

const bases: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const n = rng.entero(5, 63)
    const bin = n.toString(2)
    const terminos = [...bin].map((d, i) => (d === '1' ? `2^{${bin.length - 1 - i}}` : '')).filter(Boolean)
    return {
      pregunta: tx('p.binADec', 'Pasa el número binario a decimal:'),
      tex: `${bin}_{2}`,
      tipo: 'numero',
      respuesta: String(n),
      respuestaTex: `${n}_{10}`,
      pasos: [{ texto: tx('paso.posiciones', 'Cada posición vale una potencia de 2; suma las que tienen un 1:'), tex: `${terminos.join(' + ')} = ${n}` }],
    }
  }
  if (nivel === 2) {
    const n = rng.entero(5, 63)
    const bin = n.toString(2)
    // Divisiones sucesivas entre 2: los restos, de abajo arriba.
    const restos: string[] = []
    for (let k = n; k > 0; k = Math.floor(k / 2)) restos.push(`${k} \\div 2 \\to ${k % 2}`)
    return {
      pregunta: tx('p.decABin', 'Pasa el número a binario (escribe solo los dígitos 0 y 1):'),
      tex: `${n}_{10}`,
      tipo: 'numero',
      respuesta: bin,
      respuestaTex: `${bin}_{2}`,
      pasos: [
        { texto: tx('paso.divisiones', 'Divide entre 2 una y otra vez y anota los restos:'), tex: restos.join(',\\; ') },
        { texto: tx('paso.restos', 'Lee los restos de abajo arriba:'), tex: `${bin}_{2}` },
      ],
    }
  }
  const n = rng.entero(17, 255)
  const hex = n.toString(16).toUpperCase()
  const [a, b] = [parseInt(hex[0], 16), parseInt(hex[1], 16)]
  return {
    pregunta: tx('p.hexADec', 'Pasa el número hexadecimal a decimal (A = 10 … F = 15):'),
    tex: `\\text{${hex}}_{16}`,
    tipo: 'numero',
    respuesta: String(n),
    respuestaTex: `${n}_{10}`,
    pasos: [{ texto: tx('paso.hex', 'La primera cifra vale por 16 y la segunda por 1:'), tex: `${a} \\cdot 16 + ${b} = ${n}` }],
  }
}

const induccion: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const n = rng.entero(10, 100)
    const r = (n * (n + 1)) / 2
    return {
      pregunta: tx('p.gauss', 'Calcula la suma 1 + 2 + 3 + … + {n}:', { n }),
      tex: `\\sum_{k=1}^{${n}} k`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [{ texto: tx('paso.gauss', 'La fórmula de Gauss (se demuestra por inducción):'), tex: `\\frac{n(n+1)}{2} = \\frac{${n} \\cdot ${n + 1}}{2} = ${r}` }],
    }
  }
  if (nivel === 2) {
    const n = rng.entero(5, 40)
    return {
      pregunta: tx('p.impares', 'Suma los primeros {n} números impares (1 + 3 + 5 + …):', { n }),
      tex: `\\sum_{k=1}^{${n}} (2k - 1)`,
      tipo: 'numero',
      respuesta: String(n * n),
      respuestaTex: String(n * n),
      pasos: [
        { texto: tx('paso.impares', 'Mira el patrón: 1, 1 + 3 = 4, 1 + 3 + 5 = 9… la suma de los primeros n impares es n².'), tex: `${n}^{2} = ${n * n}` },
      ],
    }
  }
  // Recurrencia a₁ = c, aₙ₊₁ = 2aₙ + d.
  const c = rng.entero(1, 5)
  const d = rng.entero(-2, 3)
  const k = rng.entero(4, 6)
  const sucesion = [c]
  while (sucesion.length < k) sucesion.push(2 * sucesion[sucesion.length - 1] + d)
  const sumando = d === 0 ? '' : d > 0 ? ` + ${d}` : ` - ${-d}`
  return {
    pregunta: tx('p.recurrencia', 'Una sucesión empieza en a₁ = {c} y cada término es el doble del anterior{mas}. ¿Cuánto vale a{k}?', { c, mas: sumando, k: String(k).replace(/\d/g, (x) => '₀₁₂₃₄₅₆₇₈₉'[Number(x)]) }),
    tex: `a_{1} = ${c},\\quad a_{n+1} = 2a_{n}${sumando}`,
    tipo: 'numero',
    respuesta: String(sucesion[k - 1]),
    respuestaTex: `a_{${k}} = ${sucesion[k - 1]}`,
    pasos: [{ texto: tx('paso.recurrencia', 'Calcula término por término desde el primero:'), tex: sucesion.join(',\\; ') }],
  }
}

export const GEN_LOGICA: Record<string, Generador> = { proposiciones, conjuntos, bases, induccion }

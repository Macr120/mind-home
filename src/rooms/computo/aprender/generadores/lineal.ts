import type { Generador, Rng } from '../../../../core/aprendizaje/tipos'
import { fracExpr, fracTex, tx } from '../util'

/** Unidad 8 · Álgebra lineal. Las matrices se escriben por filas: a, b, c, d. */

const vecTex = (v: (number | string)[]) => `\\begin{pmatrix} ${v.join(' \\\\ ')} \\end{pmatrix}`
const matTex = (m: (number | string)[][]) => `\\begin{pmatrix} ${m.map((f) => f.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`
const matriz = (rng: Rng, n: number, r = 5) => Array.from({ length: n }, () => Array.from({ length: n }, () => rng.entero(-r, r)))
const det2 = (m: number[][]) => m[0][0] * m[1][1] - m[0][1] * m[1][0]

/** Ternas pitagóricas para que la magnitud salga entera en los niveles bajos. */
const TERNAS = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
]

const vectores: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const u = [rng.entero(-9, 9), rng.entero(-9, 9)]
    const v = [rng.entero(-9, 9), rng.entero(-9, 9)]
    const k = rng.entero(2, 3)
    const r = [u[0] + k * v[0], u[1] + k * v[1]]
    return {
      pregunta: tx('p.vecSuma', 'Calcula u + {k}v. Escribe las componentes separadas por coma:', { k }),
      tex: `u = ${vecTex(u)},\\quad v = ${vecTex(v)}`,
      tipo: 'lista',
      ordenado: true,
      respuesta: r.join(', '),
      respuestaTex: vecTex(r),
      pasos: [{ texto: tx('paso.vecComponentes', 'Se opera componente por componente:'), tex: `${vecTex([`${u[0]} + ${k}(${v[0]})`, `${u[1]} + ${k}(${v[1]})`])} = ${vecTex(r)}` }],
    }
  }
  if (nivel === 2) {
    const u = [rng.entero(-6, 6), rng.entero(-6, 6), rng.entero(-6, 6)]
    const v = [rng.entero(-6, 6), rng.entero(-6, 6), rng.entero(-6, 6)]
    const r = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
    return {
      pregunta: tx('p.punto', 'Calcula el producto punto u · v:'),
      tex: `u = ${vecTex(u)},\\quad v = ${vecTex(v)}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [
        { texto: tx('paso.punto', 'Multiplica componente con componente y suma:'), tex: `(${u[0]})(${v[0]}) + (${u[1]})(${v[1]}) + (${u[2]})(${v[2]}) = ${r}` },
        r === 0 ? { texto: tx('paso.perpendiculares', 'Da cero: los vectores son perpendiculares.') } : { texto: tx('paso.puntoSigno', 'Si da positivo forman un ángulo agudo; si da negativo, obtuso.') },
      ],
    }
  }
  const [a, b, c] = rng.elegir(TERNAS)
  const u = [a * rng.elegir([1, -1]), b * rng.elegir([1, -1])]
  return {
    pregunta: tx('p.magnitud', '¿Cuál es la magnitud (la longitud) del vector?'),
    tex: `u = ${vecTex(u)}`,
    tipo: 'numero',
    respuesta: String(c),
    respuestaTex: `\\lVert u \\rVert = ${c}`,
    pasos: [{ texto: tx('paso.magnitud', 'Es Pitágoras con las componentes:'), tex: `\\sqrt{(${u[0]})^2 + (${u[1]})^2} = \\sqrt{${c * c}} = ${c}` }],
  }
}

const matrices: Generador = (rng, nivel) => {
  const A = matriz(rng, 2)
  const B = matriz(rng, 2)
  if (nivel === 1) {
    const k = rng.entero(2, 3)
    const R = A.map((f, i) => f.map((x, j) => x + k * B[i][j]))
    return {
      pregunta: tx('p.matSuma', 'Calcula A + {k}B. Escribe las 4 entradas por filas, separadas por coma:', { k }),
      tex: `A = ${matTex(A)},\\quad B = ${matTex(B)}`,
      tipo: 'lista',
      ordenado: true,
      respuesta: R.flat().join(', '),
      respuestaTex: matTex(R),
      pasos: [{ texto: tx('paso.matEntrada', 'Se suma entrada por entrada, en la misma posición:'), tex: matTex(R) }],
    }
  }
  const P = A.map((f) => [0, 1].map((j) => f[0] * B[0][j] + f[1] * B[1][j]))
  if (nivel === 2) {
    const i = rng.entero(0, 1)
    const j = rng.entero(0, 1)
    return {
      pregunta: tx('p.matEntradaProd', '¿Cuánto vale la entrada de la fila {i}, columna {j} de AB?', { i: i + 1, j: j + 1 }),
      tex: `A = ${matTex(A)},\\quad B = ${matTex(B)}`,
      tipo: 'numero',
      respuesta: String(P[i][j]),
      respuestaTex: String(P[i][j]),
      pasos: [
        { texto: tx('paso.filaColumna', 'Fila de A por columna de B: multiplica en orden y suma.'), tex: `(${A[i][0]})(${B[0][j]}) + (${A[i][1]})(${B[1][j]}) = ${P[i][j]}` },
      ],
    }
  }
  return {
    pregunta: tx('p.matProd', 'Calcula el producto AB. Escribe las 4 entradas por filas, separadas por coma:'),
    tex: `A = ${matTex(A)},\\quad B = ${matTex(B)}`,
    tipo: 'lista',
    ordenado: true,
    respuesta: P.flat().join(', '),
    respuestaTex: matTex(P),
    pasos: [
      { texto: tx('paso.filaColumna', 'Fila de A por columna de B: multiplica en orden y suma.'), tex: `c_{11} = (${A[0][0]})(${B[0][0]}) + (${A[0][1]})(${B[1][0]}) = ${P[0][0]}` },
      { tex: matTex(P) },
    ],
  }
}

const determinante: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const A = matriz(rng, 2, nivel === 1 ? 5 : 9)
    const d = det2(A)
    return {
      pregunta: tx('p.det', 'Calcula el determinante:'),
      tex: `\\det ${matTex(A)}`,
      tipo: 'numero',
      respuesta: String(d),
      respuestaTex: String(d),
      pasos: [{ texto: tx('paso.det2', 'Diagonal principal menos diagonal secundaria:'), tex: `(${A[0][0]})(${A[1][1]}) - (${A[0][1]})(${A[1][0]}) = ${d}` }],
    }
  }
  const A = matriz(rng, 3, 4)
  const menor = (j: number) => det2([A[1].filter((_, k) => k !== j), A[2].filter((_, k) => k !== j)])
  const m = [menor(0), menor(1), menor(2)]
  const d = A[0][0] * m[0] - A[0][1] * m[1] + A[0][2] * m[2]
  return {
    pregunta: tx('p.det', 'Calcula el determinante:'),
    tex: `\\det ${matTex(A)}`,
    tipo: 'numero',
    respuesta: String(d),
    respuestaTex: String(d),
    pasos: [
      { texto: tx('paso.det3', 'Desarrolla por la primera fila, alternando signos (+ − +) y usando los menores 2×2:'), tex: `${A[0][0]}(${m[0]}) - (${A[0][1]})(${m[1]}) + (${A[0][2]})(${m[2]}) = ${d}` },
    ],
  }
}

const sistemaMatricial: Generador = (rng, nivel) => {
  // Coeficientes con determinante distinto de cero y solución entera.
  let A = matriz(rng, 2)
  while (det2(A) === 0) A = matriz(rng, 2)
  const d = det2(A)
  if (nivel === 3) {
    // La inversa de una 2×2.
    const inv = [A[1][1], -A[0][1], -A[1][0], A[0][0]]
    return {
      pregunta: tx('p.matInversa', 'Calcula la inversa de A. Escribe las 4 entradas por filas, separadas por coma (puedes usar fracciones):'),
      tex: `A = ${matTex(A)}`,
      tipo: 'lista',
      ordenado: true,
      respuesta: inv.map((x) => fracExpr(x, d)).join(', '),
      respuestaTex: `A^{-1} = ${matTex([inv.slice(0, 2), inv.slice(2)].map((f) => f.map((x) => fracTex(x, d))))}`,
      pasos: [
        { texto: tx('paso.det2', 'Diagonal principal menos diagonal secundaria:'), tex: `\\det A = ${d}` },
        { texto: tx('paso.matInversa', 'Intercambia la diagonal principal, cambia de signo la otra y divide todo entre el determinante:'), tex: `A^{-1} = \\frac{1}{${d}} ${matTex([inv.slice(0, 2), inv.slice(2)])}` },
      ],
    }
  }
  const x = rng.entero(-5, 5)
  const y = rng.entero(-5, 5)
  const b = [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y]
  const dx = det2([
    [b[0], A[0][1]],
    [b[1], A[1][1]],
  ])
  const dy = det2([
    [A[0][0], b[0]],
    [A[1][0], b[1]],
  ])
  const sistema = `${matTex(A)} ${vecTex(['x', 'y'])} = ${vecTex(b)}`
  if (nivel === 1) {
    return {
      pregunta: tx('p.cramerX', 'Resuelve con la regla de Cramer. ¿Cuánto vale x?'),
      tex: sistema,
      tipo: 'numero',
      respuesta: String(x),
      respuestaTex: `x = ${x}`,
      pasos: [
        { texto: tx('paso.cramer', 'Cramer: cambia la columna de la incógnita por los términos independientes y divide entre el determinante del sistema.'), tex: `x = \\frac{${dx}}{${d}} = ${x}` },
      ],
    }
  }
  return {
    pregunta: tx('p.sisMatriz', 'Resuelve el sistema. Escribe x, y separados por coma:'),
    tex: sistema,
    tipo: 'lista',
    ordenado: true,
    respuesta: `${x}, ${y}`,
    respuestaTex: `x = ${x},\\; y = ${y}`,
    pasos: [
      { texto: tx('paso.cramer', 'Cramer: cambia la columna de la incógnita por los términos independientes y divide entre el determinante del sistema.'), tex: `x = \\frac{${dx}}{${d}} = ${x},\\quad y = \\frac{${dy}}{${d}} = ${y}` },
    ],
  }
}

export const GEN_LINEAL: Record<string, Generador> = { vectores, matrices, determinante, sistemaMatricial }

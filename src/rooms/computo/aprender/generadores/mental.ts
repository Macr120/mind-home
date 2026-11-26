import type { Ejercicio, Generador, PasoEjercicio, TextoI18n } from '../../../../core/aprendizaje/tipos'
import { decTex, limpio, tx } from '../util'

/**
 * Unidad 0 · Cálculo mental. Todo se responde con un número y SIN la ayuda de
 * notaciones (`mental: true`): la gracia es hacerlo de cabeza. Los pasos
 * enseñan el truco, no la cuenta en columna.
 */

const P_MENTAL = () => tx('p.mental', 'Calcula de cabeza:')

function mental(tex: string, r: number, pasos: PasoEjercicio[], pregunta: TextoI18n = P_MENTAL()): Ejercicio {
  return { pregunta, tex, tipo: 'numero', respuesta: String(r), respuestaTex: decTex(r), mental: true, pasos }
}

/** Sumas y restas descomponiendo el segundo número en decenas y unidades. */
const sumaResta: Generador = (rng, nivel) => {
  const [minA, maxA, minB, maxB] = nivel === 1 ? [12, 89, 11, 49] : nivel === 2 ? [120, 899, 13, 99] : [210, 989, 110, 499]
  const a = rng.entero(minA, maxA)
  const b = rng.entero(minB, maxB)
  const resta = nivel > 1 && rng.sig() < 0.5 && a > b
  const r = resta ? a - b : a + b
  const op = resta ? '-' : '+'
  const cent = Math.floor(b / 100) * 100
  const dec = Math.floor((b % 100) / 10) * 10
  const uni = b % 10
  const partes = [cent, dec, uni].filter(Boolean)
  let acc = a
  const cadena = partes.map((p) => {
    acc = resta ? acc - p : acc + p
    return String(acc)
  })
  return mental(`${a} ${op} ${b}`, r, [
    { texto: tx('paso.descompon', 'Descompón el segundo número y ve por partes:'), tex: `${b} = ${partes.join(' + ')}` },
    { tex: `${a} \\to ${cadena.join(' \\to ')}` },
  ])
}

/** Tablas de multiplicar, partiendo el factor en dos más fáciles. */
const tablas: Generador = (rng, nivel) => {
  const a = nivel === 1 ? rng.entero(2, 5) : nivel === 2 ? rng.entero(6, 9) : rng.entero(11, 15)
  const b = nivel === 3 ? rng.entero(3, 9) : rng.entero(3, 10)
  const r = a * b
  const pasos: PasoEjercicio[] =
    b > 5 && b < 10
      ? [
          { texto: tx('paso.partir', 'Parte la cuenta en dos más fáciles:'), tex: `${a} \\times ${b} = ${a} \\times 5 + ${a} \\times ${b - 5}` },
          { tex: `= ${a * 5} + ${a * (b - 5)} = ${r}` },
        ]
      : a > 10
        ? [
            { texto: tx('paso.partir', 'Parte la cuenta en dos más fáciles:'), tex: `${a} \\times ${b} = 10 \\times ${b} + ${a - 10} \\times ${b}` },
            { tex: `= ${10 * b} + ${(a - 10) * b} = ${r}` },
          ]
        : [{ tex: `${a} \\times ${b} = ${r}` }]
  return mental(`${a} \\times ${b}`, r, pasos)
}

/** Trucos: ×5, ×9, ×11, ×25 y ×99. */
const trucos: Generador = (rng, nivel) => {
  const truco = nivel === 1 ? rng.elegir(['x5', 'x9'] as const) : nivel === 2 ? 'x11' : rng.elegir(['x25', 'x99'] as const)
  if (truco === 'x5') {
    const n = rng.entero(12, 98)
    return mental(`${n} \\times 5`, n * 5, [
      { texto: tx('paso.x5', 'Por 5 es por 10 y luego la mitad:'), tex: `${n} \\times 10 = ${n * 10},\\quad ${n * 10} \\div 2 = ${n * 5}` },
    ])
  }
  if (truco === 'x9') {
    const n = rng.entero(12, 98)
    return mental(`${n} \\times 9`, n * 9, [
      { texto: tx('paso.x9', 'Por 9 es por 10 menos una vez el número:'), tex: `${n * 10} - ${n} = ${n * 9}` },
    ])
  }
  if (truco === 'x11') {
    const n = rng.entero(12, 98)
    const [d, u] = [Math.floor(n / 10), n % 10]
    return mental(`${n} \\times 11`, n * 11, [
      {
        texto: tx('paso.x11', 'Por 11: suma las dos cifras y pon el resultado en medio (si pasa de 9, lleva 1):'),
        tex: `${d} + ${u} = ${d + u} \\;\\Rightarrow\\; ${n * 11}`,
      },
    ])
  }
  if (truco === 'x25') {
    const n = rng.entero(3, 40) * 4 + (rng.sig() < 0.3 ? 2 : 0)
    return mental(`${n} \\times 25`, n * 25, [
      { texto: tx('paso.x25', 'Por 25 es por 100 y luego entre 4:'), tex: `${n} \\times 100 = ${n * 100},\\quad ${n * 100} \\div 4 = ${n * 25}` },
    ])
  }
  const n = rng.entero(12, 98)
  return mental(`${n} \\times 99`, n * 99, [
    { texto: tx('paso.x99', 'Por 99 es por 100 menos una vez el número:'), tex: `${n * 100} - ${n} = ${n * 99}` },
  ])
}

/** Porcentajes de cabeza armados desde el 10 % y el 50 %. */
const porcentajeMental: Generador = (rng, nivel) => {
  const p = nivel === 1 ? rng.elegir([10, 50]) : nivel === 2 ? rng.elegir([5, 20, 25]) : rng.elegir([15, 30, 75])
  const n = rng.entero(2, 40) * (nivel === 1 ? 10 : 20)
  const r = limpio((p * n) / 100)
  const diez = limpio(n / 10)
  const como: Record<number, string> = {
    10: `${n} \\div 10 = ${decTex(r)}`,
    50: `${n} \\div 2 = ${decTex(r)}`,
    5: `10\\% = ${decTex(diez)},\\quad 5\\% = ${decTex(diez)} \\div 2 = ${decTex(r)}`,
    20: `10\\% = ${decTex(diez)},\\quad 20\\% = 2 \\times ${decTex(diez)} = ${decTex(r)}`,
    25: `25\\% = \\tfrac{1}{4}: \\; ${n} \\div 4 = ${decTex(r)}`,
    15: `10\\% + 5\\% = ${decTex(diez)} + ${decTex(diez / 2)} = ${decTex(r)}`,
    30: `3 \\times 10\\% = 3 \\times ${decTex(diez)} = ${decTex(r)}`,
    75: `50\\% + 25\\% = ${decTex(n / 2)} + ${decTex(n / 4)} = ${decTex(r)}`,
  }
  return mental(
    `${p}\\,\\% \\cdot ${n}`,
    r,
    [{ texto: tx('paso.armaPct', 'Ármalo desde el 10 % (correr el punto) y el 50 % (la mitad):'), tex: como[p] }],
    tx('p.porcentajeDe', '¿Cuánto es el {p} % de {n}?', { p, n }),
  )
}

export const GEN_MENTAL: Record<string, Generador> = {
  sumaResta,
  tablas,
  trucos,
  porcentajeMental,
}

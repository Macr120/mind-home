import type { Generador } from '../../../../core/aprendizaje/tipos'
import { decTex, fracExpr, fracTex, limpio, mcm, reducir, tx } from '../util'

/** Unidad 2 · Fracciones y proporciones. */

const P_CALCULA_FRAC = () => tx('p.calculaFrac', 'Calcula y simplifica (puedes escribir 7/12):')

const fraccion = (rng: { entero(a: number, b: number): number }, max: number) => {
  const d = rng.entero(2, max)
  return [rng.entero(1, d * 2 - 1), d] as const
}

const operarFracciones: Generador = (rng, nivel) => {
  const [a, b] = fraccion(rng, 4 + nivel * 2)
  const [c, d] = fraccion(rng, 4 + nivel * 2)
  const op = nivel === 1 ? rng.elegir(['+', '-'] as const) : rng.elegir(['+', '-', '×', '÷'] as const)
  let n: number
  let m: number
  const pasos = []
  if (op === '+' || op === '-') {
    const den = mcm(b, d)
    const n1 = a * (den / b)
    const n2 = c * (den / d)
    n = op === '+' ? n1 + n2 : n1 - n2
    m = den
    pasos.push(
      { texto: tx('paso.comunDen', 'Lleva las dos a un denominador común ({d}):', { d: den }), tex: `\\frac{${n1}}{${den}} ${op} \\frac{${n2}}{${den}}` },
      { texto: tx('paso.sumaNum', 'Opera los numeradores y simplifica:'), tex: `\\frac{${n}}{${den}} = ${fracTex(n, den)}` },
    )
  } else if (op === '×') {
    n = a * c
    m = b * d
    pasos.push({ texto: tx('paso.multFrac', 'Numerador por numerador y denominador por denominador:'), tex: `\\frac{${a} \\cdot ${c}}{${b} \\cdot ${d}} = \\frac{${n}}{${m}} = ${fracTex(n, m)}` })
  } else {
    n = a * d
    m = b * c
    pasos.push({ texto: tx('paso.divFrac', 'Dividir es multiplicar por la fracción invertida:'), tex: `\\frac{${a}}{${b}} \\cdot \\frac{${d}}{${c}} = \\frac{${n}}{${m}} = ${fracTex(n, m)}` })
  }
  const opTex = op === '×' ? '\\times' : op === '÷' ? '\\div' : op
  return {
    pregunta: P_CALCULA_FRAC(),
    tex: `\\frac{${a}}{${b}} ${opTex} \\frac{${c}}{${d}}`,
    tipo: 'numero',
    respuesta: fracExpr(n, m),
    respuestaTex: fracTex(n, m),
    pasos,
  }
}

const simplificar: Generador = (rng, nivel) => {
  const [p, q] = reducir(rng.entero(1, 9), rng.entero(2, 11))
  const k = rng.entero(2, 3 + nivel * 3)
  const respuesta = fracExpr(p, q)
  return {
    pregunta: tx('p.simplifica', 'Simplifica la fracción:'),
    tex: `\\frac{${p * k}}{${q * k}}`,
    tipo: 'numero',
    respuesta,
    respuestaTex: fracTex(p, q),
    pasos: [{ texto: tx('paso.divideMcd', 'Divide arriba y abajo entre su máximo común divisor ({k}):', { k }), tex: `\\frac{${p * k} \\div ${k}}{${q * k} \\div ${k}} = ${fracTex(p, q)}` }],
  }
}

const aDecimal: Generador = (rng, nivel) => {
  const dens = nivel === 1 ? [2, 4, 5, 10] : nivel === 2 ? [4, 8, 20, 25] : [8, 16, 40, 125]
  const d = rng.elegir(dens)
  const n = rng.entero(1, d - 1)
  const r = limpio(n / d)
  return {
    pregunta: tx('p.aDecimal', 'Escribe la fracción como número decimal:'),
    tex: `\\frac{${n}}{${d}}`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: decTex(r),
    pasos: [{ texto: tx('paso.divideNum', 'Divide el numerador entre el denominador:'), tex: `${n} \\div ${d} = ${decTex(r)}` }],
  }
}

const multDecimales: Generador = (rng, nivel) => {
  const a = limpio(rng.entero(11, 99) / 10 ** (nivel === 3 ? 2 : 1))
  const b = limpio(rng.entero(2, 30) / 10)
  const r = limpio(a * b)
  return {
    pregunta: tx('p.calcula', 'Calcula:'),
    tex: `${decTex(a)} \\times ${decTex(b)}`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: decTex(r),
    pasos: [
      { texto: tx('paso.sinPunto', 'Multiplica como si no hubiera punto y luego cuenta las cifras decimales de los dos factores:'), tex: `${decTex(a)} \\times ${decTex(b)} = ${decTex(r)}` },
    ],
  }
}

const porcentaje: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const p = rng.elegir([10, 20, 25, 50, 75, 5, 15])
    const n = rng.entero(2, 40) * 20
    const r = limpio((p * n) / 100)
    return {
      pregunta: tx('p.porcentajeDe', '¿Cuánto es el {p} % de {n}?', { p, n }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: decTex(r),
      pasos: [{ texto: tx('paso.porCien', 'Multiplica por el porcentaje y divide entre 100:'), tex: `\\frac{${p}}{100} \\times ${n} = ${decTex(r)}` }],
    }
  }
  if (nivel === 2) {
    const p = rng.elegir([5, 10, 12, 15, 16, 20, 30])
    const n = rng.entero(5, 60) * 10
    const sube = rng.sig() < 0.5
    const r = limpio(n * (1 + (sube ? p : -p) / 100))
    return {
      pregunta: sube
        ? tx('p.aumento', 'Un precio de {n} sube un {p} %. ¿Cuál es el precio nuevo?', { n, p })
        : tx('p.descuento', 'Un precio de {n} tiene un descuento del {p} %. ¿Cuánto se paga?', { n, p }),
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: decTex(r),
      pasos: [{ texto: tx('paso.factorPct', 'Multiplica por el factor de cambio:'), tex: `${n} \\times ${decTex(1 + (sube ? p : -p) / 100)} = ${decTex(r)}` }],
    }
  }
  const total = rng.entero(4, 40) * 5
  const parte = rng.entero(1, total / 5) * 5
  const r = limpio((parte / total) * 100)
  return {
    pregunta: tx('p.quePorcentaje', '¿Qué porcentaje de {total} es {parte}? (responde solo el número)', { total, parte }),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: `${decTex(r)}\\,\\%`,
    tolerancia: 0.005,
    pasos: [{ texto: tx('paso.parteTotal', 'Divide la parte entre el total y multiplica por 100:'), tex: `\\frac{${parte}}{${total}} \\times 100 = ${decTex(r)}` }],
  }
}

const reglaTres: Generador = (rng, nivel) => {
  if (nivel < 3) {
    const a = rng.entero(2, 9)
    const k = rng.entero(2, 6) * (nivel === 1 ? 1 : 1.5)
    const b = limpio(a * k)
    const c = rng.entero(2, 12)
    const r = limpio((b * c) / a)
    return {
      pregunta: tx('p.directa', 'Si {a} cuadernos cuestan {b}, ¿cuánto cuestan {c}?', { a, b, c }),
      tex: `\\frac{${a}}{${b}} = \\frac{${c}}{x}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: decTex(r),
      pasos: [{ texto: tx('paso.directa', 'Es proporción directa: multiplica en cruz y divide.'), tex: `x = \\frac{${b} \\times ${c}}{${a}} = ${decTex(r)}` }],
    }
  }
  const t = rng.entero(2, 6) * 2
  const w = rng.elegir([2, 3, 4, 6])
  const total = t * w
  const w2 = rng.elegir([2, 3, 4, 6, 8, 12].filter((x) => x !== w && total % x === 0))
  const r = total / w2
  return {
    pregunta: tx('p.inversa', '{w} personas pintan una casa en {t} días. ¿Cuántos días tardan {w2} personas?', { w, t, w2 }),
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.inversa', 'Es proporción inversa: más personas, menos días. El producto se mantiene.'), tex: `${w} \\times ${t} = ${w2} \\times x \\;\\Rightarrow\\; x = \\frac{${total}}{${w2}} = ${r}` },
    ],
  }
}

export const GEN_FRACCIONES: Record<string, Generador> = {
  operarFracciones,
  simplificar,
  aDecimal,
  multDecimales,
  porcentaje,
  reglaTres,
}

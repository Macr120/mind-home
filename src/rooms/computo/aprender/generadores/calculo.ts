import type { Generador } from '../../../../core/aprendizaje/tipos'
import { fracExpr, fracTex, polExpr, polTex, tx } from '../util'

/** Unidad 7 · Cálculo. */

/** Derivada de un polinomio (coeficientes de mayor a menor grado). */
const derivarPol = (c: number[]) => c.slice(0, -1).map((a, i) => a * (c.length - 1 - i))

/** Valor de un polinomio en x (Horner). */
const evalPol = (c: number[], x: number) => c.reduce((acc, a) => acc * x + a, 0)

const limite: Generador = (rng, nivel) => {
  if (nivel === 1) {
    // Polinomio: basta sustituir.
    const coefs = [rng.noCero(-3, 3), rng.entero(-6, 6), rng.entero(-9, 9)]
    const a = rng.entero(-4, 4)
    const r = evalPol(coefs, a)
    return {
      pregunta: tx('p.limite', 'Calcula el límite:'),
      tex: `\\lim_{x \\to ${a}} \\left(${polTex(coefs)}\\right)`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [{ texto: tx('paso.limSustituye', 'Un polinomio es continuo: basta sustituir x por {a}.', { a }), tex: `${polTex(coefs).replace(/x/g, `(${a})`)} = ${r}` }],
    }
  }
  if (nivel === 2) {
    // Indeterminación 0/0 que se quita factorizando: (x² − a²)/(x − a) → 2a, o (x² + bx + c)/(x − a).
    const a = rng.noCero(-6, 6)
    const b = rng.entero(-5, 5)
    // (x − a)(x − b) / (x − a) → a − b.
    const num = [1, -(a + b), a * b]
    const r = a - b
    return {
      pregunta: tx('p.limite', 'Calcula el límite:'),
      tex: `\\lim_{x \\to ${a}} \\frac{${polTex(num)}}{${polTex([1, -a])}}`,
      tipo: 'numero',
      respuesta: String(r),
      respuestaTex: String(r),
      pasos: [
        { texto: tx('paso.limIndet', 'Al sustituir sale 0/0: factoriza el numerador.'), tex: `\\frac{(${polTex([1, -a])})(${polTex([1, -b])})}{${polTex([1, -a])}} = ${polTex([1, -b])}` },
        { texto: tx('paso.limSimplifica', 'Ya simplificado, sustituye:'), tex: `${a} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${r}` },
      ],
    }
  }
  // Al infinito: cociente de polinomios del mismo grado → cociente de los coeficientes principales.
  const p = rng.noCero(-6, 6)
  const q = rng.noCero(-5, 5)
  const num = [p, rng.entero(-9, 9), rng.entero(-9, 9)]
  const den = [q, rng.entero(-9, 9), rng.noCero(-9, 9)]
  return {
    pregunta: tx('p.limite', 'Calcula el límite:'),
    tex: `\\lim_{x \\to \\infty} \\frac{${polTex(num)}}{${polTex(den)}}`,
    tipo: 'numero',
    respuesta: fracExpr(p, q),
    respuestaTex: fracTex(p, q),
    pasos: [
      { texto: tx('paso.limInfinito', 'Al infinito mandan los términos de mayor grado; como son del mismo grado, queda el cociente de sus coeficientes:'), tex: `\\frac{${polTex([p, 0, 0])}}{${polTex([q, 0, 0])}} = ${fracTex(p, q)}` },
    ],
  }
}

const derivada: Generador = (rng, nivel) => {
  if (nivel < 3) {
    // Nivel 1: un monomio más una constante (a·xⁿ + c); nivel 2: un cúbico completo.
    const coefs =
      nivel === 1
        ? [rng.noCero(-6, 6), ...Array(rng.entero(1, 3)).fill(0), rng.entero(-9, 9)]
        : [rng.noCero(-4, 4), rng.entero(-6, 6), rng.entero(-9, 9), rng.entero(-9, 9)]
    const d = derivarPol(coefs)
    return {
      pregunta: tx('p.deriva', 'Deriva la función. Escribe f′(x):'),
      tex: `f(x) = ${polTex(coefs)}`,
      tipo: 'expresion',
      variable: 'x',
      respuesta: polExpr(d),
      respuestaTex: `f'(x) = ${polTex(d)}`,
      pasos: [
        { texto: tx('paso.reglaPotencia', 'Regla de la potencia: baja el exponente y réstale uno. Las constantes desaparecen.'), tex: `\\frac{d}{dx}\\,a x^{n} = n a x^{n-1}` },
        { tex: `f'(x) = ${polTex(d)}` },
      ],
    }
  }
  // Pendiente de la tangente en un punto.
  const coefs = [rng.noCero(-3, 3), rng.entero(-5, 5), rng.entero(-6, 6)]
  const a = rng.entero(-3, 3)
  const d = derivarPol(coefs)
  const m = evalPol(d, a)
  return {
    pregunta: tx('p.pendTangente', '¿Cuál es la pendiente de la recta tangente en x = {a}?', { a }),
    tex: `f(x) = ${polTex(coefs)}`,
    tipo: 'numero',
    respuesta: String(m),
    respuestaTex: `f'(${a}) = ${m}`,
    pasos: [
      { texto: tx('paso.derivaPrimero', 'La pendiente de la tangente es la derivada. Primero deriva:'), tex: `f'(x) = ${polTex(d)}` },
      { texto: tx('paso.evaluaDerivada', 'Luego evalúa la derivada en el punto:'), tex: `f'(${a}) = ${m}` },
    ],
  }
}

const reglas: Generador = (rng, nivel) => {
  const a = rng.noCero(-5, 5)
  if (nivel === 1) {
    // Funciones básicas con argumento ax: e^{ax}, sin(ax), cos(ax).
    const f = rng.elegir(['exp', 'sin', 'cos'] as const)
    const ftex = { exp: `e^{${a}x}`, sin: `\\sin(${a}x)`, cos: `\\cos(${a}x)` }[f]
    const resp = { exp: `${a}*e^(${a}*x)`, sin: `${a}*cos(${a}*x)`, cos: `${-a}*sin(${a}*x)` }[f]
    const rtex = { exp: `${a}e^{${a}x}`, sin: `${a}\\cos(${a}x)`, cos: `${-a}\\sin(${a}x)` }[f]
    return {
      pregunta: tx('p.deriva', 'Deriva la función. Escribe f′(x):'),
      tex: `f(x) = ${ftex}`,
      tipo: 'expresion',
      variable: 'x',
      respuesta: resp,
      respuestaTex: `f'(x) = ${rtex}`,
      pasos: [
        { texto: tx('paso.cadenaSimple', 'Deriva la función de afuera y multiplica por la derivada de lo de adentro ({a}x → {a}):', { a }), tex: `f'(x) = ${rtex}` },
      ],
    }
  }
  if (nivel === 2) {
    // Regla del producto: x^n · e^x o x^n · sin x.
    const n = rng.entero(1, 3)
    const g = rng.elegir(['exp', 'sin'] as const)
    const xn = n === 1 ? 'x' : `x^{${n}}`
    const dxn = n === 1 ? '1' : n === 2 ? '2x' : `${n}x^{${n - 1}}`
    const gt = g === 'exp' ? 'e^{x}' : '\\sin x'
    const dg = g === 'exp' ? 'e^{x}' : '\\cos x'
    const resp = g === 'exp' ? `${n}*x^${n - 1}*e^x + x^${n}*e^x` : `${n}*x^${n - 1}*sin(x) + x^${n}*cos(x)`
    return {
      pregunta: tx('p.deriva', 'Deriva la función. Escribe f′(x):'),
      tex: `f(x) = ${xn}\\,${gt}`,
      tipo: 'expresion',
      variable: 'x',
      respuesta: resp,
      respuestaTex: `f'(x) = ${dxn}\\,${gt} + ${xn}\\,${dg}`,
      pasos: [
        { texto: tx('paso.producto', 'Regla del producto: la derivada del primero por el segundo, más el primero por la derivada del segundo.'), tex: `(uv)' = u'v + uv'` },
        { tex: `f'(x) = ${dxn}\\,${gt} + ${xn}\\,${dg}` },
      ],
    }
  }
  // Regla de la cadena: (ax + b)^n.
  const b = rng.entero(-6, 6)
  const n = rng.entero(2, 5)
  const base = polTex([a, b])
  return {
    pregunta: tx('p.deriva', 'Deriva la función. Escribe f′(x):'),
    tex: `f(x) = (${base})^{${n}}`,
    tipo: 'expresion',
    variable: 'x',
    respuesta: `${n * a}*(${polExpr([a, b])})^${n - 1}`,
    respuestaTex: `f'(x) = ${n * a}(${base})^{${n - 1}}`,
    pasos: [
      { texto: tx('paso.cadena', 'Regla de la cadena: deriva la potencia dejando adentro igual, y multiplica por la derivada de lo de adentro.'), tex: `${n}(${base})^{${n - 1}} \\cdot ${a}` },
      { tex: `f'(x) = ${n * a}(${base})^{${n - 1}}` },
    ],
  }
}

const integral: Generador = (rng, nivel) => {
  if (nivel < 3) {
    // Indefinida de un polinomio con coeficientes que se dividen exacto.
    const g = nivel === 1 ? 1 : 2
    // Integrando: k_i · (e+1) x^e para que la primitiva tenga enteros.
    const prim = Array.from({ length: g + 2 }, (_, i) => (i === g + 1 ? 0 : i === 0 ? rng.noCero(-4, 4) : rng.entero(-5, 5)))
    const integrando = derivarPol(prim)
    return {
      pregunta: tx('p.integra', 'Calcula la integral (la constante C no hace falta):'),
      tex: `\\int \\left(${polTex(integrando)}\\right) dx`,
      tipo: 'expresion',
      variable: 'x',
      comparar: 'integral',
      integrando: polExpr(integrando),
      respuesta: polExpr(prim),
      respuestaTex: `${polTex(prim)} + C`,
      pasos: [
        { texto: tx('paso.integraPotencia', 'Súbele uno al exponente y divide entre el nuevo exponente:'), tex: `\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C` },
        { tex: `${polTex(prim)} + C` },
      ],
    }
  }
  // Definida: ∫_0^b (p x + q) dx o de un monomio cuadrático.
  const prim = [rng.noCero(-2, 2), rng.entero(-4, 4), rng.entero(-6, 6), 0]
  const integrando = derivarPol(prim)
  const lo = rng.entero(-2, 1)
  const hi = lo + rng.entero(1, 3)
  const r = evalPol(prim, hi) - evalPol(prim, lo)
  return {
    pregunta: tx('p.integralDef', 'Calcula la integral definida:'),
    tex: `\\int_{${lo}}^{${hi}} \\left(${polTex(integrando)}\\right) dx`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.primitiva', 'Encuentra una primitiva:'), tex: `F(x) = ${polTex(prim)}` },
      { texto: tx('paso.barrow', 'Resta F en el límite de abajo a F en el de arriba:'), tex: `F(${hi}) - F(${lo}) = ${evalPol(prim, hi)} - (${evalPol(prim, lo)}) = ${r}` },
    ],
  }
}

const aplicaciones: Generador = (rng, nivel) => {
  if (nivel === 1) {
    // Máximo o mínimo de una parábola: f'(x) = 0.
    const a = rng.noCero(-3, 3)
    const h = rng.entero(-5, 5)
    const coefs = [a, -2 * a * h, rng.entero(-9, 9)]
    return {
      pregunta: a > 0 ? tx('p.minimoEn', '¿En qué x alcanza su mínimo la función?') : tx('p.maximoEn', '¿En qué x alcanza su máximo la función?'),
      tex: `f(x) = ${polTex(coefs)}`,
      tipo: 'numero',
      respuesta: String(h),
      respuestaTex: `x = ${h}`,
      pasos: [
        { texto: tx('paso.critico', 'En un máximo o un mínimo la tangente es horizontal: iguala la derivada a cero.'), tex: `f'(x) = ${polTex(derivarPol(coefs))} = 0` },
        { tex: `x = ${h}` },
      ],
    }
  }
  if (nivel === 2) {
    // Puntos críticos de x³ − 3k²x: x = ±k.
    const k = rng.entero(1, 4)
    const c = rng.entero(-9, 9)
    const coefs = [1, 0, -3 * k * k, c]
    return {
      pregunta: tx('p.criticos', 'Encuentra los puntos críticos (donde f′(x) = 0). Sepáralos con coma:'),
      tex: `f(x) = ${polTex(coefs)}`,
      tipo: 'lista',
      respuesta: `${-k}, ${k}`,
      respuestaTex: `x = \\pm ${k}`,
      pasos: [
        { texto: tx('paso.critico', 'En un máximo o un mínimo la tangente es horizontal: iguala la derivada a cero.'), tex: `f'(x) = 3x^{2} - ${3 * k * k} = 0` },
        { tex: `x^{2} = ${k * k} \\Rightarrow x = \\pm ${k}` },
      ],
    }
  }
  // Área bajo una parábola positiva entre 0 y b: ∫ (k x²) = k b³/3.
  const k = rng.entero(1, 3) * 3
  const b = rng.entero(1, 3)
  const c = rng.entero(0, 4)
  const r = (k * b ** 3) / 3 + c * b
  return {
    pregunta: tx('p.area', '¿Cuál es el área bajo la curva entre x = 0 y x = {b}?', { b }),
    tex: `f(x) = ${polTex([k, 0, c])}`,
    tipo: 'numero',
    respuesta: String(r),
    respuestaTex: String(r),
    pasos: [
      { texto: tx('paso.areaIntegral', 'El área bajo una curva positiva es su integral definida:'), tex: `\\int_{0}^{${b}} \\left(${polTex([k, 0, c])}\\right) dx` },
      { tex: `\\left[${polTex([k / 3, 0, c, 0])}\\right]_{0}^{${b}} = ${r}` },
    ],
  }
}

export const GEN_CALCULO: Record<string, Generador> = { limite, derivada, reglas, integral, aplicaciones }

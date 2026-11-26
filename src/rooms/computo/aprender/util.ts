import type { Rng, TextoI18n } from '../../../core/aprendizaje/tipos'

/** Utilidades puras de los generadores: aritmética exacta y LaTeX bien formado. */

export const mcd = (a: number, b: number): number => {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a
}

export const mcm = (a: number, b: number) => Math.abs(a * b) / mcd(a, b)

/** Fracción reducida [num, den] con el signo en el numerador. */
export function reducir(n: number, d: number): [number, number] {
  if (d < 0) {
    n = -n
    d = -d
  }
  const g = mcd(n, d) || 1
  return [n / g, d / g]
}

/** LaTeX de n/d reducida («-\frac{3}{4}», o un entero si d = 1). */
export function fracTex(n: number, d = 1): string {
  const [a, b] = reducir(n, d)
  if (b === 1) return String(a)
  return `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`
}

/** Expresión evaluable de n/d reducida. */
export function fracExpr(n: number, d = 1): string {
  const [a, b] = reducir(n, d)
  return b === 1 ? String(a) : `${a}/${b}`
}

/**
 * Polinomio en LaTeX desde coeficientes de MAYOR a menor grado, sin «+ -3»,
 * sin «1x» y sin términos nulos: [1, -5, 6] → «x^{2} - 5x + 6».
 */
export function polTex(coefs: number[], v = 'x'): string {
  const g = coefs.length - 1
  const partes: string[] = []
  coefs.forEach((c, i) => {
    if (c === 0) return
    const e = g - i
    const abs = Math.abs(c)
    const num = e > 0 && abs === 1 ? '' : String(abs)
    const lit = e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`
    const signo = c < 0 ? '-' : '+'
    partes.push(partes.length === 0 ? `${c < 0 ? '-' : ''}${num}${lit}` : `${signo} ${num}${lit}`)
  })
  return partes.length ? partes.join(' ') : '0'
}

/** El mismo polinomio, evaluable por mathjs. */
export function polExpr(coefs: number[], v = 'x'): string {
  const g = coefs.length - 1
  const partes = coefs
    .map((c, i) => ({ c, e: g - i }))
    .filter((p) => p.c !== 0)
    .map(({ c, e }) => (e === 0 ? `(${c})` : `(${c})*${v}${e > 1 ? `^${e}` : ''}`))
  return partes.length ? partes.join(' + ') : '0'
}

/** «+ 3» / «- 3» para pegar a la derecha de otro término. */
export const conSigno = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`)

/** Número decimal sin ruido binario (0.1 + 0.2 → 0.3). */
export const limpio = (n: number) => Number(n.toPrecision(12))

/** Decimal con coma o punto según convenga en LaTeX (siempre punto: es notación). */
export const decTex = (n: number) => String(limpio(n))

/** Atajo para un texto traducible de paso o pregunta. */
export const tx = (clave: string, es: string, vars?: Record<string, string | number>): TextoI18n => ({
  clave: `computo.ap.${clave}`,
  es,
  vars: vars && Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, String(v)])),
})

/** Baraja una copia. */
export function barajar<T>(rng: Rng, lista: T[]): T[] {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng.sig() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Opciones de una pregunta de elección: la correcta y distractores únicos,
 * barajados. Devuelve las opciones y el índice correcto como texto.
 */
export function opciones(rng: Rng, correcta: string, distractores: string[]): { opciones: string[]; respuesta: string } {
  const unicos = [...new Set(distractores.filter((d) => d !== correcta))].slice(0, 3)
  const todas = barajar(rng, [correcta, ...unicos])
  return { opciones: todas, respuesta: String(todas.indexOf(correcta)) }
}

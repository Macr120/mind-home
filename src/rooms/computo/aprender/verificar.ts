import type { Ejercicio } from '../../../core/aprendizaje/tipos'
import type { Motor } from '../motor'

/**
 * Corrige una respuesta con el motor de la calculadora. Se acepta cualquier
 * forma EQUIVALENTE: 3/4, 0.75 y 6/8 valen lo mismo; x^2-1 y (x-1)(x+1)
 * también. Las integrales se comprueban derivando lo que escribió el usuario
 * (mathjs no integra en simbólico, pero sí deriva).
 */

/** Lo que el teclado del móvil o la costumbre escriben distinto. */
export function normalizar(s: string): string {
  return s
    .trim()
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
    .replace(/^[a-z]\s*=\s*/i, '') // «x = 3» → «3»
}

const TOL_DEF = 1e-9

const cerca = (a: number, b: number, tol: number) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))

function numero(motor: Motor, expr: string): number {
  try {
    return motor.compilar(expr)({})
  } catch {
    return NaN
  }
}

/** Puntos de prueba fijos (no aleatorios: la misma respuesta siempre corrige igual). */
const PUNTOS = [-2.7, -1.3, -0.6, 0.4, 0.9, 1.7, 2.3, 3.1]

function mismaFuncion(motor: Motor, a: string, b: string, v: string, tol: number): boolean {
  let fa: (s: Record<string, unknown>) => number
  let fb: (s: Record<string, unknown>) => number
  try {
    fa = motor.compilar(a)
    fb = motor.compilar(b)
  } catch {
    return false
  }
  let validos = 0
  try {
    for (const x of PUNTOS) {
      const ya = fa({ [v]: x })
      const yb = fb({ [v]: x })
      if (!Number.isFinite(yb)) continue
      if (!cerca(ya, yb, tol)) return false
      validos++
    }
  } catch {
    // Un símbolo que no es la variable (escribió «y» en vez de «x»).
    return false
  }
  return validos >= 4
}

export function corregir(motor: Motor, e: Ejercicio, valor: string): boolean {
  const tol = e.tolerancia ?? TOL_DEF
  const v = normalizar(valor)
  if (!v) return false
  switch (e.tipo) {
    case 'opcion':
      return v === e.respuesta
    case 'numero':
      // La coma decimal de medio mundo («0,75»): en un número suelto no hay listas.
      return cerca(numero(motor, v.replace(/,/g, '.')), numero(motor, e.respuesta), tol)
    case 'lista': {
      // Con coma decimal, el separador es «;».
      const partes = (v.includes(';') ? v.split(';').map((p) => p.replace(/,/g, '.')) : v.split(',')).map((p) => numero(motor, normalizar(p)))
      const esperadas = e.respuesta.split(',').map((p) => numero(motor, p))
      if (partes.length !== esperadas.length || partes.some((p) => !Number.isFinite(p))) return false
      if (e.ordenado) return partes.every((p, i) => cerca(p, esperadas[i], tol))
      const pendientes = [...esperadas]
      return partes.every((p) => {
        const k = pendientes.findIndex((q) => cerca(p, q, tol))
        if (k < 0) return false
        pendientes.splice(k, 1)
        return true
      })
    }
    case 'expresion': {
      const variable = e.variable ?? 'x'
      if (e.comparar === 'integral' && e.integrando) {
        const d = motor.derivar(v, variable)
        return d != null && mismaFuncion(motor, d, e.integrando, variable, 1e-4)
      }
      return mismaFuncion(motor, v, e.respuesta, variable, Math.max(tol, 1e-9))
    }
  }
}

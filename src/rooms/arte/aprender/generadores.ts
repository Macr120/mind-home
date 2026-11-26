import type { Generador } from '../../../core/aprendizaje/tipos'
import { txDe } from '../../_shared/aprendizaje/banco'

const tx = txDe('arte.ap')

/** Serie de aperturas: cada número deja pasar la mitad de luz que el anterior (un paso). */
const APERTURAS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22]

/** Serie de velocidades (denominadores de 1/x s): cada una deja entrar el doble de luz que la anterior. */
const VELOCIDADES = [1000, 500, 250, 125, 60, 30, 15]

/**
 * Pasos de luz en la exposición: cada paso duplica o reduce a la mitad la luz.
 * Nivel 1: ISO; nivel 2: velocidad de obturación; nivel 3: apertura.
 */
const exposicion: Generador = (rng, nivel) => {
  if (nivel === 1) {
    const a = rng.elegir([100, 200, 400])
    const n = rng.entero(1, 3)
    const b = a * 2 ** n
    return {
      pregunta: tx('p.pasosIso', '¿Cuántos pasos de luz ganas al subir de ISO {a} a ISO {b}?', { a, b }),
      tipo: 'numero',
      respuesta: String(n),
      respuestaTex: String(n),
      pasos: [{ texto: tx('paso.duplica', 'Cada paso duplica la luz: cuenta cuántas veces se duplica el número.'), tex: `${a} → ${Array.from({ length: n }, (_, i) => a * 2 ** (i + 1)).join(' → ')}` }],
    }
  }
  if (nivel === 2) {
    const i = rng.entero(0, VELOCIDADES.length - 4)
    const n = rng.entero(1, 3)
    const [b, a] = [VELOCIDADES[i], VELOCIDADES[i + n]]
    return {
      pregunta: tx('p.pasosVelocidad', 'Pasas de 1/{b} s a 1/{a} s. ¿Cuántos pasos de luz ganas?', { a, b }),
      tipo: 'numero',
      respuesta: String(n),
      respuestaTex: String(n),
      pasos: [{ texto: tx('paso.velocidad', 'Un tiempo el doble de largo deja entrar el doble de luz: cuenta las veces que se duplica.'), tex: VELOCIDADES.slice(i, i + n + 1).map((v) => `1/${v}`).join(' → ') }],
    }
  }
  const i = rng.entero(0, APERTURAS.length - 4)
  const n = rng.entero(1, 3)
  const [a, b] = [APERTURAS[i], APERTURAS[i + n]]
  return {
    pregunta: tx('p.pasosApertura', 'Cierras el diafragma de f/{a} a f/{b}. ¿Cuántos pasos de luz pierdes?', { a, b }),
    tipo: 'numero',
    respuesta: String(n),
    respuestaTex: String(n),
    pasos: [{ texto: tx('paso.apertura', 'En la serie de aperturas, cada número siguiente es un paso menos de luz:'), tex: APERTURAS.slice(i, i + n + 1).map((f) => `f/${f}`).join(' → ') }],
  }
}

export const GEN_ARTE: Record<string, Generador> = { exposicion }

import type { Rng } from './tipos'

/**
 * PRNG mulberry32 con semilla: el mismo número da el mismo ejercicio, así una
 * ronda se puede repetir y un generador roto se reproduce en una prueba.
 */
export function crearRng(semilla: number): Rng {
  let a = semilla >>> 0
  const sig = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const entero = (x: number, y: number) => x + Math.floor(sig() * (y - x + 1))
  return {
    sig,
    entero,
    noCero(x, y) {
      for (;;) {
        const n = entero(x, y)
        if (n !== 0) return n
      }
    },
    elegir: (lista) => lista[Math.floor(sig() * lista.length)],
  }
}

/** Semilla nueva para una ronda. */
export const semillaNueva = () => Math.floor(Math.random() * 2 ** 31)

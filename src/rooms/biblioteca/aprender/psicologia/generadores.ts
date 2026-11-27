import type { Generador } from '../../../../core/aprendizaje/tipos'
import { txDe } from '../../../_shared/aprendizaje/banco'

const tx = txDe('biblioteca.ap')

/**
 * Repaso espaciado: el primer repaso va 1 día después de estudiar y cada
 * intervalo se multiplica (×2, o ×3 en el nivel 3). ¿Qué día cae el repaso n?
 */
const repaso: Generador = (rng, nivel) => {
  const factor = nivel === 3 ? 3 : 2
  // Con ×3 los repasos se alejan rápido: hasta el quinto (121 días) basta.
  const n = nivel === 1 ? rng.entero(2, 5) : nivel === 2 ? rng.entero(4, 7) : rng.entero(3, 5)
  const intervalos = Array.from({ length: n }, (_, i) => factor ** i)
  const dia = intervalos.reduce((a, b) => a + b, 0)
  return {
    tipo: 'numero',
    respuesta: String(dia),
    respuestaTex: String(dia),
    pregunta:
      factor === 2
        ? tx('repaso.doble', 'Repasas 1 día después de estudiar y cada intervalo dura el doble que el anterior. ¿Cuántos días después de estudiar toca el repaso número {n}?', { n })
        : tx('repaso.triple', 'Repasas 1 día después de estudiar y cada intervalo dura el triple que el anterior. ¿Cuántos días después de estudiar toca el repaso número {n}?', { n }),
    pasos: [{ tex: intervalos.join(' + ') }, { tex: `= ${dia}` }],
  }
}

export const GEN_PSICOLOGIA: Record<string, Generador> = { repaso }

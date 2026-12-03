import { PILARES } from '../pilares'

/**
 * Pilar de fábrica de cada pilar, rama y tema de `pilares.ts`. Sirve aunque el
 * usuario haya borrado el nodo de su árbol (el índice vivo ya no lo tendría).
 */
const PILAR_DE_NODO = new Map(
  PILARES.flatMap((p) => [
    [p.id, p.id] as const,
    ...p.ramas.flatMap((r) => [[r.id, p.id] as const, ...r.temas.map((x) => [x.id, p.id] as const)]),
  ]),
)

export const pilarDeTema = (temaId: string): string | undefined => PILAR_DE_NODO.get(temaId)

import { useMemo } from 'react'
import { claveLS } from '../../../core/edicion'
import type { MaquinaTaller } from '../../../core/data/db'
import {
  borrarMaquinaTaller,
  guardarMaquinaTaller,
  maquinasTallerRepo,
  retosTallerRepo,
  VACIO,
} from '../../../core/data/repository'
import type { Diseno, Enlace, Pieza } from './modelo'

/**
 * Las máquinas que armas en el constructor y los retos superados. Viven en la
 * base local (tablas `maquinasTaller` y `retosTaller`) y viajan con la cuenta.
 */

const aFila = (d: Diseno): Omit<MaquinaTaller, 'id'> => ({
  maquinaId: d.id,
  nombre: d.nombre,
  piezas: d.piezas,
  enlaces: d.enlaces,
  editado: Date.now(),
})

const aDiseno = (m: MaquinaTaller): Diseno => ({
  id: m.maquinaId,
  nombre: m.nombre,
  piezas: m.piezas as Pieza[],
  enlaces: m.enlaces as Enlace[],
  editado: m.editado,
})

// Hasta nov 2026 se guardaban en localStorage: se pasan a la base una sola vez.
const LS_VIEJO = claveLS('mh.taller.disenos')
let migrado = false
function migrarLocalStorage() {
  if (migrado) return
  migrado = true
  const raw = localStorage.getItem(LS_VIEJO)
  if (!raw) return
  void (async () => {
    try {
      for (const d of JSON.parse(raw) as Diseno[]) await guardarMaquinaTaller({ ...aFila(d), editado: d.editado ?? Date.now() })
      localStorage.removeItem(LS_VIEJO)
    } catch {
      // Si el JSON viejo está roto, se deja donde está; no hay nada que rescatar.
    }
  })()
}

export function useMisDisenos() {
  migrarLocalStorage()
  const filas = maquinasTallerRepo.useAll() ?? VACIO
  const disenos = useMemo(() => filas.map(aDiseno), [filas])
  return {
    disenos,
    guardar: (d: Diseno) => void guardarMaquinaTaller(aFila(d)),
    borrar: (id: string) => void borrarMaquinaTaller(id),
  }
}

/** Ids de los retos ya superados. */
export function useRetosSuperados(): Set<string> {
  const filas = retosTallerRepo.useAll() ?? VACIO
  return useMemo(() => new Set(filas.map((r) => r.retoId)), [filas])
}

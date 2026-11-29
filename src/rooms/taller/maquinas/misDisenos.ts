import { create } from 'zustand'
import { claveLS } from '../../../core/edicion'
import type { Diseno } from './modelo'

/**
 * Las máquinas que armas en el constructor. Viven en localStorage, como la
 * colección del Museo: son pocas, ligeras y del dispositivo.
 */
const LS = claveLS('mh.taller.disenos')

function leer(): Diseno[] {
  try {
    const raw = localStorage.getItem(LS)
    return raw ? (JSON.parse(raw) as Diseno[]) : []
  } catch {
    return []
  }
}

interface MisDisenosState {
  disenos: Diseno[]
  guardar: (d: Diseno) => void
  borrar: (id: string) => void
}

export const useMisDisenos = create<MisDisenosState>((set) => {
  const escribir = (disenos: Diseno[]) => {
    localStorage.setItem(LS, JSON.stringify(disenos))
    return { disenos }
  }
  return {
    disenos: leer(),
    guardar: (d) =>
      set((s) => {
        const nuevo = { ...d, editado: Date.now() }
        return escribir([nuevo, ...s.disenos.filter((x) => x.id !== d.id)])
      }),
    borrar: (id) => set((s) => escribir(s.disenos.filter((x) => x.id !== id))),
  }
})

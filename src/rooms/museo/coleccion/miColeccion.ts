import { create } from 'zustand'
import { claveLS } from '../../../core/edicion'
import type { TipoObra } from './tipos'

/**
 * Lo que encuentras en el buscador (o en las salas) y quieres conservar. Las
 * obras curadas se guardan solo por id (`c:<id>`) para que salgan en el idioma
 * activo; las del buscador guardan su ficha completa, porque el catálogo de
 * origen puede no volver a darlas igual. Vive en localStorage, como una
 * preferencia del dispositivo.
 */
export interface PiezaExterna {
  clave: string
  tipo: TipoObra
  titulo: string
  autor: string
  anio?: string
  img?: string
  audio?: string
  /** Página de la obra en su catálogo (o el texto en Wikisource). */
  enlace: string
  licencia?: string
  /** Nombre del catálogo de origen. */
  origen: string
}

export type Guardada = { clave: string } | PiezaExterna

const LS = claveLS('mh.museo.coleccion')

function leer(): Guardada[] {
  try {
    const raw = localStorage.getItem(LS)
    return raw ? (JSON.parse(raw) as Guardada[]) : []
  } catch {
    return []
  }
}

interface MiColeccionState {
  piezas: Guardada[]
  alternar: (p: Guardada) => void
}

export const useMiColeccion = create<MiColeccionState>((set) => ({
  piezas: leer(),
  alternar: (p) =>
    set((s) => {
      const piezas = s.piezas.some((x) => x.clave === p.clave)
        ? s.piezas.filter((x) => x.clave !== p.clave)
        : [p, ...s.piezas]
      localStorage.setItem(LS, JSON.stringify(piezas))
      return { piezas }
    }),
}))

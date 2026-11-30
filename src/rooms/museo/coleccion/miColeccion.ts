import { useMemo } from 'react'
import { claveLS } from '../../../core/edicion'
import { alternarObraColeccion, coleccionMuseoRepo, VACIO } from '../../../core/data/repository'
import type { TipoObra } from './tipos'

/**
 * Lo que encuentras en el buscador (o en las salas) y quieres conservar. Vive
 * en la tabla `coleccionMuseo` y viaja con la cuenta. Las obras curadas se
 * guardan solo por id (`c:<id>`) para que salgan en el idioma activo; las del
 * buscador guardan su ficha completa, porque el catálogo de origen puede no
 * volver a darlas igual.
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

/**
 * Obra que el usuario sube a su museo (una foto suya). Clave `u:<id>`; los Blobs
 * viajan solos con el sync (se suben a R2 y vuelven como Blob).
 */
export interface PiezaPropia {
  clave: string
  propia: true
  tipo: TipoObra
  titulo: string
  autor: string
  anio?: string
  nota?: string
  foto: Blob
  miniatura: Blob
}

export type Guardada = { clave: string } | PiezaExterna | PiezaPropia

// Hasta nov 2026 vivía en localStorage: se pasa a la base una sola vez.
const LS_VIEJO = claveLS('mh.museo.coleccion')
let migrado = false
function migrarLocalStorage() {
  if (migrado) return
  migrado = true
  const raw = localStorage.getItem(LS_VIEJO)
  if (!raw) return
  void (async () => {
    try {
      // Del más viejo al más nuevo, para que la más reciente quede arriba.
      for (const p of (JSON.parse(raw) as Guardada[]).reverse()) await alternarObraColeccion(p.clave, p)
      localStorage.removeItem(LS_VIEJO)
    } catch {
      // JSON viejo roto: se deja donde está; no hay nada que rescatar.
    }
  })()
}

/** Las obras guardadas (la más reciente primero) y cómo guardar o quitar una. */
export function useMiColeccion() {
  migrarLocalStorage()
  const filas = coleccionMuseoRepo.useAll() ?? VACIO
  const piezas = useMemo(() => filas.map((f) => f.pieza as Guardada), [filas])
  const claves = useMemo(() => new Set(filas.map((f) => f.clave)), [filas])
  return {
    piezas,
    tiene: (clave: string) => claves.has(clave),
    alternar: (p: Guardada) => void alternarObraColeccion(p.clave, p),
  }
}

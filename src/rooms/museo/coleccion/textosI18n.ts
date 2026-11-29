import { useEffect, useState } from 'react'
import { useAjustes } from '../../../core/state/ajustesStore'
import { TEXTOS_ES } from './textos'
import type { Obra, TextosColeccion } from './tipos'

type Cargadores = Record<string, () => Promise<{ TEXTOS: Partial<TextosColeccion> }>>

// Cada `textos.<xx>.ts` baja solo cuando hace falta; lo que le falte se queda en español.
const CARGADORES = import.meta.glob('./textos.*.ts') as Cargadores
const cache = new Map<string, TextosColeccion>([['es', TEXTOS_ES]])

async function cargar(idioma: string): Promise<TextosColeccion> {
  const hecho = cache.get(idioma)
  if (hecho) return hecho
  const cargador = CARGADORES[`./textos.${idioma}.ts`]
  const t = cargador ? (await cargador()).TEXTOS : {}
  const c: TextosColeccion = {
    anio: t.anio ?? TEXTOS_ES.anio,
    autores: { ...TEXTOS_ES.autores, ...t.autores },
    salas: { ...TEXTOS_ES.salas, ...t.salas },
    obras: { ...TEXTOS_ES.obras, ...t.obras },
  }
  cache.set(idioma, c)
  return c
}

export function useTextosColeccion(): TextosColeccion {
  const idioma = useAjustes((s) => s.idioma)
  const [cargado, setCargado] = useState<{ idioma: string; c: TextosColeccion } | null>(null)
  useEffect(() => {
    let vivo = true
    void cargar(idioma).then((c) => vivo && setCargado({ idioma, c }))
    return () => {
      vivo = false
    }
  }, [idioma])
  return cargado?.idioma === idioma ? cargado.c : (cache.get(idioma) ?? TEXTOS_ES)
}

/** Pinta un año en formato neutro (`~1200–900aC`, `S15–16`) con las reglas del idioma. */
export function formatoAnio(anio: string, tx: TextosColeccion): string {
  const f = tx.anio
  let s = anio
  const aC = s.endsWith('aC')
  if (aC) s = s.slice(0, -2)
  const circa = s.startsWith('~')
  if (circa) s = s.slice(1)
  if (s.startsWith('S')) s = f.siglo(s.slice(1))
  if (aC) s = f.aC(s)
  return circa ? f.circa(s) : s
}

export const autorDe = (o: Obra, tx: TextosColeccion) => tx.autores[o.autor] ?? o.autor

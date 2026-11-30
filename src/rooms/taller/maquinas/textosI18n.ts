import { useEffect, useState } from 'react'
import { useAjustes } from '../../../core/state/ajustesStore'
import { TEXTOS_ES, type TextosTaller } from './textos'

type Cargadores = Record<string, () => Promise<{ TEXTOS: Partial<TextosTaller> }>>

// Cada `textos.<xx>.ts` baja solo cuando hace falta; lo que le falte se queda en español.
const CARGADORES = import.meta.glob('./textos.*.ts') as Cargadores
const cache = new Map<string, TextosTaller>([['es', TEXTOS_ES]])

async function cargar(idioma: string): Promise<TextosTaller> {
  const hecho = cache.get(idioma)
  if (hecho) return hecho
  const cargador = CARGADORES[`./textos.${idioma}.ts`]
  const t = cargador ? (await cargador()).TEXTOS : {}
  const c: TextosTaller = {
    maquinas: { ...TEXTOS_ES.maquinas, ...t.maquinas },
    retos: { ...TEXTOS_ES.retos, ...t.retos },
    piezas: { ...TEXTOS_ES.piezas, ...t.piezas },
    enlaces: { ...TEXTOS_ES.enlaces, ...t.enlaces },
  }
  cache.set(idioma, c)
  return c
}

export function useTextosTaller(): TextosTaller {
  const idioma = useAjustes((s) => s.idioma)
  const [cargado, setCargado] = useState<{ idioma: string; c: TextosTaller } | null>(null)
  useEffect(() => {
    let vivo = true
    void cargar(idioma).then((c) => vivo && setCargado({ idioma, c }))
    return () => {
      vivo = false
    }
  }, [idioma])
  return cargado?.idioma === idioma ? cargado.c : (cache.get(idioma) ?? TEXTOS_ES)
}

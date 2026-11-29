import { useEffect, useState } from 'react'
import { useAjustes } from '../../../core/state/ajustesStore'
import { TEXTOS_ES, type TextosLab } from './textos'

type Cargadores = Record<string, () => Promise<{ TEXTOS: Partial<TextosLab> }>>

// Cada `textos.<xx>.ts` baja solo cuando hace falta; lo que le falte se queda en español.
const CARGADORES = import.meta.glob('./textos.*.ts') as Cargadores
const cache = new Map<string, TextosLab>([['es', TEXTOS_ES]])

async function cargar(idioma: string): Promise<TextosLab> {
  const hecho = cache.get(idioma)
  if (hecho) return hecho
  const cargador = CARGADORES[`./textos.${idioma}.ts`]
  const t = cargador ? (await cargador()).TEXTOS : {}
  const c: TextosLab = {
    exps: { ...TEXTOS_ES.exps, ...t.exps },
    opciones: { ...TEXTOS_ES.opciones, ...t.opciones },
    elementos: t.elementos?.length === 20 ? t.elementos : TEXTOS_ES.elementos,
    moleculas: { ...TEXTOS_ES.moleculas, ...t.moleculas },
    organelos: { ...TEXTOS_ES.organelos, ...t.organelos },
  }
  cache.set(idioma, c)
  return c
}

export function useTextosLab(): TextosLab {
  const idioma = useAjustes((s) => s.idioma)
  const [cargado, setCargado] = useState<{ idioma: string; c: TextosLab } | null>(null)
  useEffect(() => {
    let vivo = true
    void cargar(idioma).then((c) => vivo && setCargado({ idioma, c }))
    return () => {
      vivo = false
    }
  }, [idioma])
  return cargado?.idioma === idioma ? cargado.c : (cache.get(idioma) ?? TEXTOS_ES)
}

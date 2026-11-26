import { useEffect, useState } from 'react'
import { useAjustes } from '../../../core/state/ajustesStore'
import { CONTENIDO_ES, type ContenidoRuta } from './contenido'

/**
 * Teoría de la ruta en el idioma activo. Cada idioma vive en su
 * `contenido.<xx>.ts` (exporta `CONTENIDO`) y se descarga solo cuando hace
 * falta; lo que le falte a una traducción se queda en español.
 */
const CARGADORES = import.meta.glob<{ CONTENIDO: Partial<ContenidoRuta> }>('./contenido.*.ts')

const cache = new Map<string, ContenidoRuta>([['es', CONTENIDO_ES]])

function fundir(t: Partial<ContenidoRuta>): ContenidoRuta {
  return {
    unidades: { ...CONTENIDO_ES.unidades, ...t.unidades },
    lecciones: { ...CONTENIDO_ES.lecciones, ...t.lecciones },
    guias: { ...CONTENIDO_ES.guias, ...t.guias },
  }
}

async function cargar(idioma: string): Promise<ContenidoRuta> {
  const hecho = cache.get(idioma)
  if (hecho) return hecho
  const cargador = CARGADORES[`./contenido.${idioma}.ts`]
  const c = cargador ? fundir((await cargador()).CONTENIDO) : CONTENIDO_ES
  cache.set(idioma, c)
  return c
}

export function useContenidoRuta(): ContenidoRuta {
  const idioma = useAjustes((s) => s.idioma)
  const [cargado, setCargado] = useState<{ idioma: string; c: ContenidoRuta } | null>(null)
  useEffect(() => {
    let vivo = true
    void cargar(idioma).then((c) => vivo && setCargado({ idioma, c }))
    return () => {
      vivo = false
    }
  }, [idioma])
  // Mientras llega la traducción: lo que haya en caché, o el español.
  return cargado?.idioma === idioma ? cargado.c : (cache.get(idioma) ?? CONTENIDO_ES)
}

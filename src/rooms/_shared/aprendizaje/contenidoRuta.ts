import { useEffect, useState } from 'react'
import { useAjustes } from '../../../core/state/ajustesStore'
import type { ContenidoRuta } from './banco'

type Cargadores = Record<string, () => Promise<{ CONTENIDO: Partial<ContenidoRuta> }>>

/**
 * Hook del contenido de una ruta en el idioma activo. Cada cuarto le pasa su
 * español y su `import.meta.glob('./contenido.*.ts')` (el glob tiene que ser
 * literal en el archivo del cuarto). Lo que le falte a una traducción se queda
 * en español; mientras baja, se pinta lo que haya.
 */
export function crearUsoContenido(es: ContenidoRuta, cargadores: Cargadores) {
  const cache = new Map<string, ContenidoRuta>([['es', es]])

  async function cargar(idioma: string): Promise<ContenidoRuta> {
    const hecho = cache.get(idioma)
    if (hecho) return hecho
    const cargador = cargadores[`./contenido.${idioma}.ts`]
    const t = cargador ? (await cargador()).CONTENIDO : {}
    const c: ContenidoRuta = {
      unidades: { ...es.unidades, ...t.unidades },
      lecciones: { ...es.lecciones, ...t.lecciones },
      guias: { ...es.guias, ...t.guias },
    }
    cache.set(idioma, c)
    return c
  }

  return function useContenido(): ContenidoRuta {
    const idioma = useAjustes((s) => s.idioma)
    const [cargado, setCargado] = useState<{ idioma: string; c: ContenidoRuta } | null>(null)
    useEffect(() => {
      let vivo = true
      void cargar(idioma).then((c) => vivo && setCargado({ idioma, c }))
      return () => {
        vivo = false
      }
    }, [idioma])
    return cargado?.idioma === idioma ? cargado.c : (cache.get(idioma) ?? es)
  }
}

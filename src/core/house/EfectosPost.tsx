import { lazy, Suspense } from 'react'
import { useDiseño } from '../state/disenoStore'
import { useRealismo } from './materialesPBR'

const Inner = lazy(() =>
  import('./EfectosPostInner').then((m) => ({ default: m.EfectosPostInner })),
)

/**
 * Postprocesado de la escena (oclusión ambiental, bloom y estilos de render).
 * El chunk de `postprocessing` solo se descarga si los efectos están activos;
 * el interruptor y el estilo viven en editor → Configuraciones.
 */
export function EfectosPost() {
  const efectosOn = useDiseño((s) => s.efectosVisuales)
  const config = useDiseño((s) => s.efectosConfig)
  // La gradación de color (realismo) también necesita el composer, aunque los efectos estén apagados.
  const gradacion = useRealismo('gradacion')
  if (!efectosOn && !gradacion) return null
  return (
    <Suspense fallback={null}>
      <Inner config={efectosOn ? config : {}} gradacion={gradacion} />
    </Suspense>
  )
}

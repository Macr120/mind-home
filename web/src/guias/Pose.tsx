import { Suspense, lazy, useRef } from 'react'
import { POSES } from './Memes'

const Escenario3D = lazy(() => import('./Escenario3D'))

/**
 * `?pose=<id>`: Pep@ solo, a pantalla completa y sobre fondo transparente, en
 * la pose de un meme. `marketing/guias/memes.mjs` lo captura como PNG.
 */
/** `boca`: la boca abierta como al hablar (los shorts alternan las dos capturas con la voz). */
export function Pose({ tema, id, boca = false }: { tema: string; id: string; boca?: boolean }) {
  const nivel = useRef(boca ? 1 : 0)
  const pose = POSES[id] ?? POSES.contento
  return (
    <div className="g-pose">
      <Suspense fallback={null}>
        <Escenario3D tema={tema} escena={pose.escena} nivel={nivel} cara={pose.cara} cerca />
      </Suspense>
    </div>
  )
}

import { useT } from '../../../core/i18n/useT'
import { PestanaAprender } from '../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../constantes'
import { OP_TUTOR } from '../costosIA'
import { useContenidoFilosofia } from './contenidoI18n'
import { RUTA_FILOSOFIA } from './ruta'

/**
 * Filosofía: las grandes preguntas, lógica y conocimiento, y ética, con teoría
 * corta, preguntas y una línea del tiempo de pensadores que se corrigen solas.
 * Todo local y gratis salvo la pista del tutor IA.
 */
export function AprenderFilosofia({ leccionInicial }: { leccionInicial?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_FILOSOFIA}
      generadores={{}}
      contenido={useContenidoFilosofia()}
      tituloPilar={t('biblioteca.nodo.filosofia', 'Filosofía y pensamiento')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccionInicial}
    />
  )
}

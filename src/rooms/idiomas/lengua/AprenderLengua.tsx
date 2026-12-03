import { useT } from '../../../core/i18n/useT'
import { PestanaAprender } from '../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../constantes'
import { OP_TUTOR } from '../costosIA'
import { useContenidoLengua } from './contenidoI18n'
import { RUTA_LENGUA } from './ruta'

/**
 * Lengua y literatura: gramática, literatura y comunicación con teoría corta,
 * preguntas y líneas del tiempo que se corrigen solas. Todo local y gratis
 * salvo la pista del tutor IA.
 */
export function AprenderLengua({ leccionInicial }: { leccionInicial?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_LENGUA}
      generadores={{}}
      contenido={useContenidoLengua()}
      tituloPilar={t('biblioteca.nodo.lengua', 'Lengua, literatura e idiomas')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccionInicial}
    />
  )
}

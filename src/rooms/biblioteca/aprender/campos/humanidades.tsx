import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { useContenidoRuta } from '../../../museo/aprender/contenidoI18n'
import { RUTA_HISTORIA } from '../../../museo/aprender/ruta'
/**
 * Historia en la Biblioteca: la ruta del Museo (sus datos siguen en `rooms/museo/aprender/`).
 * Es el mismo ámbito que el Museo (`museo`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_HISTORIA}
      generadores={{}}
      contenido={useContenidoRuta()}
      tituloPilar={t('biblioteca.nodo.humanidades', 'Humanidades e historia')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

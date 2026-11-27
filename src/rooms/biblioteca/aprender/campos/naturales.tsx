import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_LABORATORIO } from '../../../laboratorio/aprender/generadores'
import { useContenidoRuta } from '../../../laboratorio/aprender/contenidoI18n'
import { RUTA_CIENCIAS } from '../../../laboratorio/aprender/ruta'
/**
 * Ciencias naturales en la Biblioteca: la ruta del Laboratorio (sus datos siguen en `rooms/laboratorio/aprender/`).
 * Es el mismo ámbito que el Laboratorio (`laboratorio`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_CIENCIAS}
      generadores={GEN_LABORATORIO}
      contenido={useContenidoRuta()}
      tituloPilar={t('biblioteca.nodo.naturales', 'Ciencias naturales')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

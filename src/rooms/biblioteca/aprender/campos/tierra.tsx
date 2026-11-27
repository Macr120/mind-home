import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_TIERRA } from '../tierra/generadores'
import { useContenidoTierra } from '../tierra/contenidoI18n'
import { RUTA_TIERRA } from '../tierra/ruta'
/**
 * La ruta de ciencias de la Tierra de la Biblioteca.
 * Es el mismo ámbito que siempre (`biblioteca`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_TIERRA}
      generadores={GEN_TIERRA}
      contenido={useContenidoTierra()}
      tituloPilar={t('biblioteca.nodo.tierra', 'Ciencias de la Tierra')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

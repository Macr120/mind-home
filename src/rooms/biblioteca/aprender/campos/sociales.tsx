import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_SOCIALES } from '../sociales/generadores'
import { useContenidoSociales } from '../sociales/contenidoI18n'
import { RUTA_SOCIALES } from '../sociales/ruta'
/**
 * La ruta de ciencias sociales de la Biblioteca.
 * Es el mismo ámbito que siempre (`biblioteca`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_SOCIALES}
      generadores={GEN_SOCIALES}
      contenido={useContenidoSociales()}
      tituloPilar={t('biblioteca.nodo.sociales', 'Sociedad y política')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_PSICOLOGIA } from '../psicologia/generadores'
import { useContenidoPsicologia } from '../psicologia/contenidoI18n'
import { RUTA_PSICOLOGIA } from '../psicologia/ruta'
/**
 * La ruta de psicología de la Biblioteca.
 * Es el mismo ámbito que siempre (`biblioteca`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_PSICOLOGIA}
      generadores={GEN_PSICOLOGIA}
      contenido={useContenidoPsicologia()}
      tituloPilar={t('biblioteca.nodo.psicologia', 'Psicología y mente humana')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

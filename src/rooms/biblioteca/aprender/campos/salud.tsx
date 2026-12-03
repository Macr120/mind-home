import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_SALUD } from '../salud/generadores'
import { useContenidoSalud } from '../salud/contenidoI18n'
import { RUTA_SALUD } from '../salud/ruta'
/**
 * La ruta de salud de la Biblioteca.
 * Es el mismo ámbito que siempre (`biblioteca`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_SALUD}
      generadores={GEN_SALUD}
      contenido={useContenidoSalud()}
      tituloPilar={t('biblioteca.nodo.salud', 'Salud, alimentación y deporte')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

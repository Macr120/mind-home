import { useT } from '../../../../core/i18n/useT'
import { PestanaAprender } from '../../../_shared/aprendizaje/PestanaAprender'
import { COLOR } from '../../constantes'
import { OP_TUTOR } from '../../costosIA'
import { GEN_TALLER } from '../../../taller/aprender/generadores'
import { useContenidoRuta } from '../../../taller/aprender/contenidoI18n'
import { RUTA_OFICIOS } from '../../../taller/aprender/ruta'
/**
 * Oficios y tecnología en la Biblioteca: la ruta del Taller (sus datos siguen en `rooms/taller/aprender/`).
 * Es el mismo ámbito que el Taller (`taller`), así que el progreso es uno solo.
 */
export default function Aprender({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_OFICIOS}
      generadores={GEN_TALLER}
      contenido={useContenidoRuta()}
      tituloPilar={t('biblioteca.nodo.tecnologia', 'Tecnología, ingeniería y oficios')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

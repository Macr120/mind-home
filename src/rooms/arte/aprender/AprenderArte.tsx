import { useT } from '../../../core/i18n/useT'
import { PestanaAprender } from '../../_shared/aprendizaje/PestanaAprender'
import { COLOR, COLOR_FABRICA } from '../constantes'
import { OP_TUTOR } from '../costosIA'
import { useContenidoRuta } from './contenidoI18n'
import { GEN_ARTE } from './generadores'
import { GuiaDibujo } from './GuiaDibujo'
import { RUTA_ARTE } from './ruta'

/**
 * La ruta de artes plásticas: teoría, preguntas que se corrigen solas y, en
 * cada lección de dibujo, una guía paso a paso que se abre en el lienzo.
 * Todo local y gratis salvo la pista del tutor IA.
 */
export function AprenderArte({ leccionInicial, onAbrirDibujo }: { leccionInicial?: string; onAbrirDibujo: (id: number) => void }) {
  const t = useT()
  const contenido = useContenidoRuta()
  return (
    <PestanaAprender
      ruta={RUTA_ARTE}
      generadores={GEN_ARTE}
      contenido={contenido}
      tituloPilar={t('biblioteca.nodo.artes', 'Artes, diseño y ocio')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccionInicial}
      extraLeccion={(id) => {
        const d = contenido.lecciones[id]?.dibujo
        // El canvas no entiende `var(--ui-app)`: los trazos van con el color de fábrica.
        return d ? <GuiaDibujo leccionId={id} dibujo={d} color={COLOR_FABRICA} onAbrirDibujo={onAbrirDibujo} /> : null
      }}
    />
  )
}

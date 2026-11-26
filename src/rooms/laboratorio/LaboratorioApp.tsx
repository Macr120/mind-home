import { useState } from 'react'
import { useT } from '../../core/i18n/useT'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanaAprender } from '../_shared/aprendizaje/PestanaAprender'
import { GEN_LABORATORIO } from './aprender/generadores'
import { useContenidoRuta } from './aprender/contenidoI18n'
import { RUTA_CIENCIAS } from './aprender/ruta'
import { COLOR, OP_TUTOR } from './costosIA'

/**
 * El Laboratorio: la ruta de ciencias naturales (materia, movimiento y energía, la vida)
 * con teoría corta, ejemplos resueltos y rondas que se corrigen solas.
 * Todo es local y gratis salvo la pista del tutor IA.
 */
export function LaboratorioApp() {
  const t = useT()
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('laboratorio', 'aprender', '<lección>')`.
  const [leccion] = useState(() => {
    const i = intencionApp('laboratorio')
    return i?.seccion === 'aprender' ? i.dato : undefined
  })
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

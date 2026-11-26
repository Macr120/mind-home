import { useState } from 'react'
import { useT } from '../../core/i18n/useT'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanaAprender } from '../_shared/aprendizaje/PestanaAprender'
import { useContenidoRuta } from './aprender/contenidoI18n'
import { RUTA_HISTORIA } from './aprender/ruta'
import { COLOR, OP_TUTOR } from './costosIA'

/**
 * El Museo: la ruta de historia y humanidades (mundo antiguo, edad moderna, patrimonio)
 * con teoría corta, preguntas y líneas del tiempo que se corrigen solas.
 * Todo es local y gratis salvo la pista del tutor IA.
 */
export function MuseoApp() {
  const t = useT()
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('museo', 'aprender', '<lección>')`.
  const [leccion] = useState(() => {
    const i = intencionApp('museo')
    return i?.seccion === 'aprender' ? i.dato : undefined
  })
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

import { useState } from 'react'
import { useT } from '../../core/i18n/useT'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanaAprender } from '../_shared/aprendizaje/PestanaAprender'
import { GEN_TALLER } from './aprender/generadores'
import { useContenidoRuta } from './aprender/contenidoI18n'
import { RUTA_OFICIOS } from './aprender/ruta'
import { COLOR, OP_TUTOR } from './costosIA'

/**
 * El Taller: la ruta de oficios y tecnología (electricidad, medir y herramientas)
 * con teoría corta, cálculos de verdad y rondas que se corrigen solas.
 * Todo es local y gratis salvo la pista del tutor IA.
 */
export function TallerApp() {
  const t = useT()
  // La intención se lee UNA vez (caduca a los 15 s): `abrirApp('taller', 'aprender', '<lección>')`.
  const [leccion] = useState(() => {
    const i = intencionApp('taller')
    return i?.seccion === 'aprender' ? i.dato : undefined
  })
  return (
    <PestanaAprender
      ruta={RUTA_OFICIOS}
      generadores={GEN_TALLER}
      contenido={useContenidoRuta()}
      tituloPilar={t('biblioteca.nodo.tecnologia', 'Tecnología e ingeniería')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

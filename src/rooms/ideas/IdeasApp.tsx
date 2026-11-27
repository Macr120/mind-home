import { lazy, Suspense, useState } from 'react'
import { intencionApp, lanzarIntencionApp, tabInicial } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { Spinner } from '../_shared/ui'
import { COLOR } from './constantes'
import { DiarioTab } from './DiarioTab'
import { MapasTab } from './MapasTab'

// La ruta de filosofía trae su teoría y sus bancos: chunk aparte.
const AprenderFilosofia = lazy(() => import('./filosofia/AprenderFilosofia').then((m) => ({ default: m.AprenderFilosofia })))

/**
 * Ideas en tres tiempos: el DIARIO captura (ideas sueltas y lluvias), los MAPAS
 * ordenan un tema en un lienzo libre y los DIAGRAMAS ayudan a decidir. Aparte,
 * FILOSOFÍA, la ruta para aprender a pensar. Sin ancho máximo ni scroll propio:
 * el lienzo ocupa todo el cuarto y cada pestaña centra su propio contenido.
 */

type Tab = 'diario' | 'mapas' | 'diagramas' | 'filosofia'

// Los tres nombres son largos a propósito: los eligió el usuario, no recortarlos.
const TABS: ItemPestana<Tab>[] = [
  { id: 'diario', icono: 'cuaderno', labelEs: 'Diario de ideas' },
  { id: 'mapas', icono: 'nodos', labelEs: 'Mapas conceptuales' },
  { id: 'diagramas', icono: 'balanza', labelEs: 'Diagramas de decisiones' },
  { id: 'filosofia', icono: 'cuaderno', labelEs: 'Filosofía' },
]

export function IdeasApp() {
  const [tab, setTab] = useState<Tab>(() =>
    tabInicial(
      'ideas',
      TABS.map((x) => x.id),
      'diario',
    ),
  )
  const [plegado, setPlegado] = useState(false)
  // La lección que pidió un enlace (`abrirApp('ideas', 'filosofia', '<lección>')`); la intención caduca, se lee una vez.
  const [leccion] = useState(() => {
    const i = intencionApp('ideas')
    return i?.seccion === 'filosofia' ? i.dato : undefined
  })

  /** Salta al mapa recién hecho desde una lluvia (mismo canal que usa el chat). */
  const abrirMapa = (mapaId: number) => {
    lanzarIntencionApp({ appId: 'ideas', seccion: 'mapas', dato: String(mapaId) })
    setPlegado(false)
    setTab('mapas')
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="mx-auto w-full max-w-2xl shrink-0">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="ideas.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>

      {!plegado &&
        (tab === 'diario' ? (
          <DiarioTab onAbrirMapa={abrirMapa} />
        ) : tab === 'filosofia' ? (
          <div className="mx-auto w-full max-w-2xl">
            <Suspense
              fallback={
                <div className="grid place-items-center py-10">
                  <Spinner />
                </div>
              }
            >
              <AprenderFilosofia leccionInicial={leccion} />
            </Suspense>
          </div>
        ) : (
          <MapasTab key={tab} familia={tab} />
        ))}
    </div>
  )
}

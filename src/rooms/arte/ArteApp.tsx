import { lazy, Suspense, useEffect, useState } from 'react'
import { useAjustes } from '../../core/state/ajustesStore'
import { intencionApp } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { Spinner } from '../_shared/ui'
import { COLOR } from './constantes'
import { EditorDibujo } from './EditorDibujo'
import { GaleriaDibujos } from './GaleriaDibujos'
import { retraducirArte, sembrarArte } from './seed'

// La ruta de artes plásticas trae su teoría y sus guías: chunk aparte.
const AprenderArte = lazy(() => import('./aprender/AprenderArte').then((m) => ({ default: m.AprenderArte })))

type Tab = 'galeria' | 'aprender'

const TABS: ItemPestana<Tab>[] = [
  { id: 'galeria', icono: 'pincel', labelEs: 'Galería' },
  { id: 'aprender', icono: 'cuaderno', labelEs: 'Aprender' },
]

/**
 * A dónde llega quien viene de un enlace: `dibujo:<id>` (dibujo compartido) abre
 * ese dibujo; `aprender` (con la lección en `dato`) abre la ruta.
 */
function destinoInicial(): { tab: Tab; dibujo: number | null; leccion?: string } {
  const i = intencionApp('arte')
  if (i?.seccion === 'aprender') return { tab: 'aprender', dibujo: null, leccion: i.dato }
  const dato = i?.dato
  if (!dato?.startsWith('dibujo:')) return { tab: 'galeria', dibujo: null }
  const id = Number(dato.slice('dibujo:'.length))
  return { tab: 'galeria', dibujo: Number.isInteger(id) && id > 0 ? id : null }
}

/**
 * Studio de arte en dos pestañas: la GALERÍA de dibujos (al abrir uno, su
 * editor a pantalla completa) y APRENDER, la ruta de artes plásticas con sus
 * guías para dibujar, que abren un lienzo nuevo en la galería.
 */
export function ArteApp() {
  // La intención se lee UNA vez: caduca a los 15 s.
  const [inicio] = useState(destinoInicial)
  const [tab, setTab] = useState<Tab>(inicio.tab)
  const [plegado, setPlegado] = useState(false)
  const [abierto, setAbierto] = useState<number | null>(inicio.dibujo)

  // Los dibujos de fábrica salen en el idioma activo, y al CAMBIAR de idioma
  // los que nadie tocó se reescriben en el nuevo (retraducirArte).
  const idioma = useAjustes((s) => s.idioma)
  useEffect(() => {
    void sembrarArte().then(retraducirArte)
  }, [idioma])

  // El editor ocupa todo: sin pestañas encima. Al cerrarlo se vuelve a donde se estaba.
  if (abierto != null) {
    return (
      <div className="h-full">
        <EditorDibujo id={abierto} alCerrar={() => setAbierto(null)} />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="mx-auto w-full max-w-3xl">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="arte.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>
      {!plegado && tab === 'galeria' && <GaleriaDibujos onAbrir={setAbierto} />}
      {!plegado && tab === 'aprender' && (
        <Suspense
          fallback={
            <div className="grid place-items-center py-10">
              <Spinner />
            </div>
          }
        >
          <AprenderArte leccionInicial={inicio.leccion} onAbrirDibujo={setAbierto} />
        </Suspense>
      )}
    </div>
  )
}

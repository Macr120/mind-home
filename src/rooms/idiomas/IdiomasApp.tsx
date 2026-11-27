import { lazy, Suspense, useState } from 'react'
import { claveLS } from '../../core/edicion'
import { useT } from '../../core/i18n/useT'
import { intencionApp, tabInicial } from '../../core/state/intencionApp'
import { VACIO, idiomasRepo } from '../../core/data/repository'
import { BarraEjemplo } from '../_shared/ejemplos/BarraEjemplo'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { Spinner } from '../_shared/ui'
import { COLOR } from './constantes'
import { ejemploIdiomas } from './ejemplos'
import { AltaIdioma, SelectorIdiomas } from './SelectorIdiomas'
import { CharlasTab } from './CharlasTab'
import { RepasoTab } from './RepasoTab'
import { TemarioTab } from './TemarioTab'
import { ProgresoTab } from './ProgresoTab'
import type { AnclaTema } from './arbol'

// La ruta de lengua y literatura trae su teoría y sus bancos: chunk aparte.
const AprenderLengua = lazy(() => import('./lengua/AprenderLengua').then((m) => ({ default: m.AprenderLengua })))

// Cinco menús: se charla, se estudia el temario (donde vive el vocabulario),
// se repasa con ejercicios, se mira el avance y, aparte del idioma que se
// aprende, la ruta de lengua y literatura.
type Tab = 'charlas' | 'temario' | 'repaso' | 'progreso' | 'lengua'

const TABS: ItemPestana<Tab>[] = [
  { id: 'charlas', icono: 'chat', labelEs: 'Charlas' },
  { id: 'temario', icono: 'idiomas', labelEs: 'Temario' },
  { id: 'repaso', icono: 'repetir', labelEs: 'Repaso' },
  { id: 'progreso', icono: 'progreso', labelEs: 'Progreso' },
  { id: 'lengua', icono: 'cuaderno', labelEs: 'Lengua' },
]

const LS_IDIOMA = claveLS('mh.idiomaActivo')

export function IdiomasApp() {
  const t = useT()
  const idiomas = idiomasRepo.useAll() ?? VACIO
  const [idiomaActivoId, setIdiomaActivoId] = useState<number | null>(() => {
    const v = localStorage.getItem(LS_IDIOMA)
    return v ? Number(v) : null
  })
  const [tab, setTab] = useState<Tab>(() => tabInicial('idiomas', TABS.map((x) => x.id), 'charlas'))
  // La lección que pidió un enlace (`abrirApp('idiomas', 'lengua', '<lección>')`); la intención caduca, se lee una vez.
  const [leccionLengua] = useState(() => {
    const i = intencionApp('idiomas')
    return i?.seccion === 'lengua' ? i.dato : undefined
  })
  const [plegado, setPlegado] = useState(false)
  const [charlaAbierta, setCharlaAbierta] = useState<number | 'nueva' | null>(null)
  const [borradorInicial, setBorradorInicial] = useState('')
  const [temaAncla, setTemaAncla] = useState<AnclaTema | null>(null)
  // Cambia con cada charla NUEVA: es la key de ChatTutor, para remontarla limpia.
  const [sesionCharla, setSesionCharla] = useState(0)
  // Tema con el que se salta del temario al repaso (▶ practicar).
  const [temaRepaso, setTemaRepaso] = useState<string | null>(null)
  // Tema que el temario debe enseñar al llegar desde el chat del tutor.
  const [temaEnfocado, setTemaEnfocado] = useState<string | null>(null)

  const perfil = idiomas.find((i) => i.id === idiomaActivoId) ?? idiomas[0]

  const elegirIdioma = (id: number) => {
    setIdiomaActivoId(id)
    localStorage.setItem(LS_IDIOMA, String(id))
    setCharlaAbierta(null)
    setTemaRepaso(null)
    setTemaEnfocado(null)
  }

  /** Abre el temario en un tema concreto (enlaces del chat). */
  const irAlTemario = (temaId: string | null) => {
    setTemaEnfocado(temaId)
    setPlegado(false)
    setTab('temario')
  }

  /** Abre una charla (o una nueva, prellenada y/o anclada a un tema del temario). */
  const abrirCharla = (id: number | 'nueva', borrador = '', ancla: AnclaTema | null = null) => {
    setBorradorInicial(borrador)
    setTemaAncla(ancla)
    if (id === 'nueva') setSesionCharla((s) => s + 1)
    setCharlaAbierta(id)
    setPlegado(false)
    setTab('charlas')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* La ruta de lengua no depende de ningún idioma dado de alta. */}
      {tab === 'lengua' ? (
        <>
          <PestanasCarpeta
            items={TABS}
            activo={tab}
            onCambio={setTab}
            prefijoClave="idiomas.tab"
            color={COLOR}
            variante="raiz"
            plegado={plegado}
            onAlternarPliegue={() => setPlegado((v) => !v)}
          />
          {!plegado && (
            <Suspense
              fallback={
                <div className="grid place-items-center py-10">
                  <Spinner />
                </div>
              }
            >
              <AprenderLengua leccionInicial={leccionLengua} />
            </Suspense>
          )}
        </>
      ) : idiomas.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="mb-3 text-sm font-semibold">
            {t('idiomas.onboarding', '¿Qué idioma quieres aprender?')}
          </p>
          <AltaIdioma existentes={idiomas} onCreado={elegirIdioma} />
          <button
            type="button"
            onClick={() => setTab('lengua')}
            className="mt-3 text-xs text-white/60 underline-offset-2 transition hover:text-white hover:underline"
          >
            {t('idiomas.irLengua', 'O aprende lengua y literatura →')}
          </button>
        </div>
      ) : (
        <>
          <SelectorIdiomas idiomas={idiomas} activoId={perfil?.id ?? null} onElegir={elegirIdioma} />

          <PestanasCarpeta
            items={TABS}
            activo={tab}
            onCambio={setTab}
            prefijoClave="idiomas.tab"
            color={COLOR}
            variante="raiz"
            plegado={plegado}
            onAlternarPliegue={() => setPlegado((v) => !v)}
          />

          {!plegado && perfil && (
            <>
              {tab === 'charlas' && (
                <CharlasTab
                  perfil={perfil}
                  abierta={charlaAbierta}
                  onAbrir={(id) => abrirCharla(id)}
                  onCerrar={() => setCharlaAbierta(null)}
                  borradorInicial={borradorInicial}
                  anclaInicial={temaAncla}
                  sesion={sesionCharla}
                  onIrAlTemario={irAlTemario}
                />
              )}
              {tab === 'temario' && (
                <TemarioTab
                  perfil={perfil}
                  onConversar={(ancla, borrador) => abrirCharla('nueva', borrador, ancla)}
                  onPracticar={(temaId) => {
                    setTemaRepaso(temaId)
                    setPlegado(false)
                    setTab('repaso')
                  }}
                  enfocado={temaEnfocado}
                  onEnfocadoUsado={() => setTemaEnfocado(null)}
                />
              )}
              {tab === 'repaso' && (
                <RepasoTab
                  perfil={perfil}
                  temaInicial={temaRepaso}
                  onTemaAplicado={() => setTemaRepaso(null)}
                />
              )}
              {tab === 'progreso' && <ProgresoTab perfil={perfil} />}
            </>
          )}
        </>
      )}

      {/* Fuera del condicional: sin ningún idioma dado de alta es cuando más
          falta hace ver la app llena. */}
      <BarraEjemplo paquete={ejemploIdiomas} />

      {/* La explicación de la app va al PIE: arriba empujaba el contenido hacia abajo. */}
      <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-white/45">
        {t('idiomas.desc', 'Tu escuela de idiomas: charla con tu tutor, junta vocabulario y domínalo con repaso espaciado, ejercicios y un temario por niveles.')}
      </p>
    </div>
  )
}

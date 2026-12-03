import { lazy, Suspense, useState } from 'react'
import { useT } from '../../core/i18n/useT'
import { destinoBiblioteca, type ModoEnciclopedia, type TabBiblioteca } from '../../core/enciclopedia/mias'
import { Icono } from '../../core/ui/iconos/Icono'
import type { NombreIcono } from '../../core/ui/iconos/catalogo'
import { intencionApp } from '../../core/state/intencionApp'
import { BarraEjemplo } from '../_shared/ejemplos/BarraEjemplo'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { COLOR } from './constantes'
import { CharlasTab } from './CharlasTab'
import { ejemploBiblioteca } from './ejemplos'
import { EnciclopediaTab } from './EnciclopediaTab'
import { EstudioTab } from './EstudioTab'
import { ResumenTab } from './ResumenTab'
import { useEstudio, useAutoCierreEstudio } from './estudioStore'
import type { AnclaTema } from './arbol'

// Practicar (las rutas de los 12 pilares) baja solo al abrirlo.
const AprenderTab = lazy(() => import('./AprenderTab').then((m) => ({ default: m.AprenderTab })))

type Tab = TabBiblioteca

const TABS: ItemPestana<Tab>[] = [
  { id: 'charlas', icono: 'chat', labelEs: 'Charlas' },
  { id: 'enciclopedia', icono: 'cuarto-biblioteca', labelEs: 'Enciclopedia' },
  { id: 'estudio', icono: 'alarma', labelEs: 'Estudio' },
]

/** El selector de la Enciclopedia: leer el árbol, practicar los pilares o ver el grafo. */
const MODOS: { id: ModoEnciclopedia; icono: NombreIcono; es: string }[] = [
  { id: 'leer', icono: 'cuarto-biblioteca', es: 'Leer' },
  { id: 'practicar', icono: 'cuaderno', es: 'Practicar' },
  { id: 'grafo', icono: 'nodos', es: 'Grafo' },
]

export function BibliotecaApp() {
  const t = useT()
  useAutoCierreEstudio()
  // Las secciones viejas (`aprender`, `resumen`) caen en su lugar nuevo.
  const [inicio] = useState(() => destinoBiblioteca(intencionApp('biblioteca')?.seccion))
  const [tab, setTab] = useState<Tab>(inicio.tab)
  const [modo, setModo] = useState<ModoEnciclopedia>(inicio.modo ?? 'leer')
  // Cambia al elegir un modo a mano: la Enciclopedia vuelve a su vista de inicio.
  const [vezModo, setVezModo] = useState(0)
  const [plegado, setPlegado] = useState(false)
  const [charlaAbierta, setCharlaAbierta] = useState<number | 'nueva' | null>(null)
  const [borradorInicial, setBorradorInicial] = useState('')
  const [temaAncla, setTemaAncla] = useState<AnclaTema | null>(null)
  // Cambia con cada charla NUEVA: es la key de ChatCharla, para remontarla
  // limpia al encadenar charlas desde el panel 🌿 (la transición nueva→creada
  // no la toca, así el "pensando…" de la 1ª respuesta sobrevive).
  const [sesionCharla, setSesionCharla] = useState(0)
  // Qué debe enseñar la enciclopedia al entrar desde una charla: un nodo del
  // índice (enlaces a la semilla) o una entrada concreta. También llega de
  // fuera del cuarto («nodo:<id>» / «entrada:<id>» en la intención de la app).
  const [foco, setFoco] = useState<{ nodoId?: string; entradaId?: number; fabricaId?: string } | null>(() => {
    const dato = intencionApp('biblioteca')?.dato ?? ''
    if (dato.startsWith('nodo:')) return { nodoId: dato.slice(5) }
    if (dato.startsWith('entrada:')) return { entradaId: Number(dato.slice(8)) }
    if (dato.startsWith('fabrica:')) return { fabricaId: dato.slice(8) }
    return null
  })
  // Qué campo o lección abre Aprender (`abrirApp('biblioteca', 'aprender', '<pilar|lección>')`).
  const [aprender, setAprender] = useState(() => {
    const i = intencionApp('biblioteca')
    return { dato: i?.seccion === 'aprender' ? i.dato : undefined, vez: 0 }
  })
  const estudioActivo = useEstudio((s) => s.activa)

  /** Abre una charla (o una nueva, prellenada y/o anclada a un tema del árbol). */
  const abrirCharla = (id: number | 'nueva', borrador = '', ancla: AnclaTema | null = null) => {
    setBorradorInicial(borrador)
    setTemaAncla(ancla)
    if (id === 'nueva') setSesionCharla((s) => s + 1)
    setCharlaAbierta(id)
    setPlegado(false)
    setTab('charlas')
  }

  /** Salta a la enciclopedia enseñando ese nodo del árbol o esa entrada. */
  const irAEnciclopedia = (f: { nodoId?: string; entradaId?: number }) => {
    setFoco(f)
    setPlegado(false)
    setModo('leer')
    setTab('enciclopedia')
  }

  /** Abre Enciclopedia · Practicar en ese campo o lección (la entrada y las estadísticas enlazan aquí). */
  const irAAprender = (dato: string) => {
    setAprender((a) => ({ dato, vez: a.vez + 1 }))
    setPlegado(false)
    setModo('practicar')
    setTab('enciclopedia')
  }

  const elegirModo = (m: ModoEnciclopedia) => {
    setFoco(null)
    // Elegido a mano, Practicar empieza en la cuadrícula, no en el último pilar pedido.
    if (m === 'practicar') setAprender((a) => ({ dato: undefined, vez: a.vez + 1 }))
    setModo(m)
    setVezModo((v) => v + 1)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <PestanasCarpeta
        items={TABS.map((x) =>
          x.id === 'estudio' && estudioActivo
            ? {
                ...x,
                extra: (
                  <span className="ms-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-current align-middle" />
                ),
              }
            : x,
        )}
        activo={tab}
        onCambio={setTab}
        prefijoClave="biblioteca.tab"
        color={COLOR}
        variante="raiz"
        plegado={plegado}
        onAlternarPliegue={() => setPlegado((v) => !v)}
      />

      {!plegado && (
        <>
          {tab === 'charlas' && (
            <CharlasTab
              abierta={charlaAbierta}
              onAbrir={(id) => abrirCharla(id)}
              onCerrar={() => setCharlaAbierta(null)}
              borradorInicial={borradorInicial}
              anclaInicial={temaAncla}
              sesion={sesionCharla}
              onIrANodo={(nodoId) => irAEnciclopedia({ nodoId })}
              onVerEntrada={(entradaId) => irAEnciclopedia({ entradaId })}
            />
          )}
          {tab === 'enciclopedia' && (
            <>
              <div className="flex rounded-xl bg-white/5 p-1 text-sm">
                {MODOS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-tut={`biblioteca.modo.${m.id}`}
                    onClick={() => elegirModo(m.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold transition ${
                      modo === m.id ? 'ui-accent-bg' : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icono nombre={m.icono} /> {t(`biblioteca.modo.${m.id}`, m.es)}
                  </button>
                ))}
              </div>
              {modo === 'practicar' ? (
                <Suspense fallback={<div className="py-10 text-center text-xs text-white/40">…</div>}>
                  <AprenderTab key={`${aprender.vez}-${vezModo}`} inicial={aprender.dato} />
                </Suspense>
              ) : (
                <EnciclopediaTab
                  key={vezModo}
                  grafo={modo === 'grafo'}
                  onGrafo={(ver) => setModo(ver ? 'grafo' : 'leer')}
                  onConversar={(texto, ancla) => abrirCharla('nueva', texto, ancla ?? null)}
                  onAbrirCharla={(id) => abrirCharla(id)}
                  foco={foco}
                  onFocoUsado={() => setFoco(null)}
                  onAprender={irAAprender}
                />
              )}
            </>
          )}
          {tab === 'estudio' && (
            <>
              <EstudioTab />
              <div data-tut="biblioteca.estadisticas" className="border-t border-white/10 pt-4">
                <ResumenTab onAprender={irAAprender} />
              </div>
            </>
          )}

          <BarraEjemplo paquete={ejemploBiblioteca} />
        </>
      )}

      {/* La explicación de la app va al PIE: arriba empujaba el contenido hacia abajo. */}
      <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-white/45">
        {t('biblioteca.desc', 'Tu enciclopedia personal: charla con el Sabio sobre cualquier tema, guarda lo aprendido por campo del conocimiento y estudia con temporizador.')}
      </p>
    </div>
  )
}

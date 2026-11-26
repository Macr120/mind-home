import { lazy, Suspense, useEffect, useState } from 'react'
import { useAjustes } from '../../core/state/ajustesStore'
import { intencionApp } from '../../core/state/intencionApp'
import { Calculadora } from './Calculadora'
import { HojasTab } from './HojasTab'
import { cargarMotor } from './motor'
import { esModo, type Modo } from './modos'
import { retraducirFormulario, sembrarComputo } from './siembra'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { COLOR } from './constantes'
import { Spinner } from '../_shared/ui'

// La ruta de aprendizaje trae sus generadores y su teoría: chunk aparte.
const AprenderTab = lazy(() => import('./aprender/AprenderTab').then((m) => ({ default: m.AprenderTab })))

/**
 * La sala de cómputo en tres tiempos: la CALCULADORA —con sus ocho modos, entre
 * ellos la gráfica y el formulario—, las HOJAS para todo lo tabular y APRENDER,
 * la ruta de matemáticas con teoría y práctica (kit de `core/aprendizaje`).
 */

type Tab = 'calculadora' | 'hojas' | 'aprender'

const TABS: ItemPestana<Tab>[] = [
  { id: 'calculadora', icono: 'calculadora', labelEs: 'Calculadora' },
  { id: 'hojas', icono: 'hoja', labelEs: 'Hojas de cálculo' },
  { id: 'aprender', icono: 'cuaderno', labelEs: 'Aprender' },
]

/**
 * A dónde llega quien viene del chat, de un enlace de plan o de un widget.
 *
 * «grafica» era un menú plegable y hoy es un MODO con el mismo id, así que sus
 * enlaces siguen valiendo sin caso especial. «formulario» sigue siendo un menú y
 * abre el suyo. Ningún id de sección guardado puede dejar de existir.
 */
function destinoInicial(): { tab: Tab; modo: Modo; formulario: boolean; leccion?: string } {
  const intencion = intencionApp('computo')
  const seccion = intencion?.seccion
  if (seccion === 'aprender') return { tab: 'aprender', modo: 'normal', formulario: false, leccion: intencion?.dato }
  if (seccion === 'hojas') return { tab: 'hojas', modo: 'normal', formulario: false }
  if (seccion === 'formulario') return { tab: 'calculadora', modo: 'normal', formulario: true }
  if (esModo(seccion)) return { tab: 'calculadora', modo: seccion, formulario: false }
  // «calculadora», «ecuacion» y cualquier otra: la calculadora limpia.
  return { tab: 'calculadora', modo: 'normal', formulario: false }
}

export function ComputoApp() {
  // La intención se lee UNA vez: caduca a los 15 s y volver a mirarla en cada
  // repintado daría destinos distintos a mitad de sesión.
  const [inicio] = useState(destinoInicial)
  const [tab, setTab] = useState<Tab>(inicio.tab)
  const [plegado, setPlegado] = useState(false)
  // «Probar en la herramienta» de una lección: la calculadora se REMONTA en el
  // modo pedido (su modo es estado interno que solo lee al montar).
  const [calc, setCalc] = useState({ modo: inicio.modo, vez: 0 })
  const irAHerramienta = (seccion: string) => {
    if (seccion === 'hojas') return setTab('hojas')
    setCalc((c) => ({ modo: esModo(seccion) ? seccion : 'normal', vez: c.vez + 1 }))
    setTab('calculadora')
  }

  // El motor se pide al montar: cuando el usuario llega a la calculadora, ya
  // está caliente. Si falla, cada pestaña enseña su propio aviso.
  useEffect(() => {
    void cargarMotor().catch(() => {})
  }, [])

  // El formulario y las hojas de arranque se siembran la primera vez (es
  // idempotente y corta sola en la casa demo) en el idioma de ese momento: si
  // cambió, lo del formulario que siga siendo texto de fábrica se reescribe al
  // activo (las hojas las retraduce su barra de ejemplo).
  const idioma = useAjustes((s) => s.idioma)
  useEffect(() => {
    void sembrarComputo()
      .then(retraducirFormulario)
      .catch((e) => console.error('[computo] no se pudo sembrar:', e))
  }, [idioma])

  return (
    // Sin `h-full` ni scroll propio: el que manda es el `<main>` del cuarto. Así
    // las dos pestañas se van con el desplazamiento en vez de quedarse clavadas
    // arriba comiéndose una franja, y lo que se pega es lo que de verdad hace
    // falta a la vista (el plano y sus funciones).
    <div className="space-y-3">
      <div className="mx-auto w-full max-w-3xl">
        <PestanasCarpeta
          items={TABS}
          activo={tab}
          onCambio={setTab}
          prefijoClave="computo.tab"
          color={COLOR}
          variante="raiz"
          plegado={plegado}
          onAlternarPliegue={() => setPlegado((v) => !v)}
        />
      </div>

      {!plegado && (
        <>
          {tab === 'calculadora' && (
            <Calculadora key={calc.vez} modoInicial={calc.modo} formularioInicial={calc.vez === 0 && inicio.formulario} />
          )}
          {tab === 'hojas' && <HojasTab />}
          {tab === 'aprender' && (
            <Suspense
              fallback={
                <div className="grid place-items-center py-10">
                  <Spinner />
                </div>
              }
            >
              <AprenderTab leccionInicial={inicio.leccion} onHerramienta={irAHerramienta} />
            </Suspense>
          )}
        </>
      )}
    </div>
  )
}

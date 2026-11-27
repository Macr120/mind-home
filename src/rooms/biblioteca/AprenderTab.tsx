import { lazy, Suspense, useState, type ComponentType, type LazyExoticComponent } from 'react'
import { abrirAppOPlantilla } from '../../core/abrirApp'
import { useProgresoPorPilar } from '../../core/aprendizaje/progreso'
import { useT } from '../../core/i18n/useT'
import { Icono } from '../../core/ui/iconos/Icono'
import { Spinner } from '../_shared/ui'
import { getPilar } from './constantes'
import { PILARES } from './pilares'

/** La ruta de un pilar; `leccion` es la que pidió un enlace. */
type RutaPilar = LazyExoticComponent<ComponentType<{ leccion?: string }>>

/**
 * Una ruta por pilar en `aprender/campos/<pilar>.tsx`, cada una en su chunk.
 * Las de Cómputo, Laboratorio, Museo, Taller, Arte, Idiomas (lengua) e Ideas
 * (filosofía) son las de esos cuartos tal cual y con SU ámbito: el progreso es
 * el mismo se practique donde se practique.
 */
const RUTAS: Record<string, RutaPilar> = Object.fromEntries(
  Object.entries(import.meta.glob<{ default: ComponentType<{ leccion?: string }> }>('./aprender/campos/*.tsx')).map(([ruta, cargar]) => [
    ruta.slice(ruta.lastIndexOf('/') + 1, -'.tsx'.length),
    lazy(cargar),
  ]),
)

/** Idiomas no es una ruta: su práctica (vocabulario por idioma) vive en su cuarto. */
const FUERA: Record<string, { plantillaId: string; seccion: string }> = {
  idiomas: { plantillaId: 'idiomas', seccion: 'repaso' },
}

/**
 * De qué pilar es un dato de `abrirApp('biblioteca', 'aprender', …)`: el id del
 * pilar, un tema del árbol (`mat-algebra`) o una lección (`lab-fuerza`).
 */
const PREFIJOS: Record<string, string[]> = {
  filosofia: ['fil-'],
  matematicas: ['mat-', 'ari-', 'fra-', 'alg-', 'fun-', 'geo-', 'pro-', 'cal-', 'lin-', 'log-', 'men-'],
  naturales: ['nat-', 'lab-'],
  tierra: ['tie-'],
  sociales: ['soc-'],
  psicologia: ['psi-'],
  humanidades: ['hum-', 'mus-'],
  lengua: ['len-'],
  idiomas: ['idi-'],
  artes: ['art-', 'dib-', 'col-', 'fot-', 'his-'],
  tecnologia: ['tec-', 'tal-'],
  salud: ['sal-'],
}

function pilarDe(dato?: string): string | undefined {
  if (!dato) return undefined
  if (RUTAS[dato] || FUERA[dato]) return dato
  return Object.keys(PREFIJOS).find((p) => PREFIJOS[p].some((x) => dato.startsWith(x)))
}

/**
 * Aprender en la Biblioteca: los 12 pilares en una cuadrícula con su avance;
 * al tocar uno se abre su ruta. `inicial`: un pilar, un tema o una lección.
 */
export function AprenderTab({ inicial }: { inicial?: string }) {
  const t = useT()
  const progreso = useProgresoPorPilar()
  const [pilarId, setPilarId] = useState(() => {
    const p = pilarDe(inicial)
    return p && RUTAS[p] ? p : undefined
  })
  // La lección solo vale la primera vez (las rutas ignoran un id que no es suyo, como un tema).
  const [leccion, setLeccion] = useState(inicial && inicial !== pilarId ? inicial : undefined)

  const abrir = (id: string) => {
    const fuera = FUERA[id]
    if (fuera) return abrirAppOPlantilla(fuera.plantillaId, fuera.seccion)
    setLeccion(undefined)
    setPilarId(id)
  }

  const Ruta = pilarId ? RUTAS[pilarId] : undefined
  if (pilarId && Ruta) {
    const p = getPilar(pilarId)
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setPilarId(undefined)}
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <span aria-hidden>‹</span>
          <Icono emoji={p.icon} />
          <span className="font-semibold">{p.titulo}</span>
          <span className="text-xs text-white/45">· {t('biblioteca.ap.todos', 'Todos los campos')}</span>
        </button>
        <Suspense
          fallback={
            <div className="grid place-items-center py-10">
              <Spinner />
            </div>
          }
        >
          <Ruta key={pilarId} leccion={leccion} />
        </Suspense>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-white/60">{t('biblioteca.ap.elige', 'Elige qué quieres aprender: cada campo tiene su ruta con teoría y práctica.')}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {PILARES.filter((x) => RUTAS[x.id] || FUERA[x.id]).map((x) => {
          const p = getPilar(x.id)
          const avance = progreso?.[x.id]
          return (
            <button
              key={x.id}
              type="button"
              data-tut={`aprender.campo.${x.id}`}
              onClick={() => abrir(x.id)}
              className="flex min-h-[5.5rem] flex-col items-start gap-1 rounded-xl border border-white/10 bg-white/5 p-3 text-start transition hover:border-white/25 hover:bg-white/10"
            >
              <span className="text-xl leading-none">
                <Icono emoji={p.icon} />
              </span>
              <span className="text-sm font-semibold leading-tight text-white/90">{p.titulo}</span>
              <span className="mt-auto text-[11px] text-white/45">
                {FUERA[x.id]
                  ? t('biblioteca.ap.enIdiomas', 'Se practica en Idiomas')
                  : avance?.aprobadas
                    ? t('biblioteca.ap.aprobadas', '{n} aprobadas', { n: String(avance.aprobadas) })
                    : t('biblioteca.ap.sinEmpezar', 'Sin empezar')}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

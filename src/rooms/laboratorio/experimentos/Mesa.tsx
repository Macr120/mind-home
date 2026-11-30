import { lazy, Suspense, useMemo, useState, type ReactNode } from 'react'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonSecundario, Spinner, TARJETA } from '../../_shared/ui'
import { COLOR } from '../costosIA'
import {
  calcular,
  elemento,
  EXPERIMENTOS,
  MES_LUNAR,
  MOL_IDS,
  polillas,
  ORGANELOS,
  PARAMS,
  POB,
  simularPoblacion,
  TIPOS_CELULA,
  valoresPorDefecto,
  type Ciencia,
  type ExpId,
  type OrgId,
  type ParamDef,
} from './experimentos'
import type { TextosLab } from './textos'
import { useTextosLab } from './textosI18n'

const Escenas3D = lazy(() => import('./Escenas3D'))

const ALTO_3D = 'min(52vh, 460px)'

/** La mesa de una ciencia: sus experimentos y, al tocar uno, su ficha en 3D. */
export function Mesa({ ciencia }: { ciencia: Ciencia }) {
  const t = useT()
  const tx = useTextosLab()
  const [abierto, setAbierto] = useState<ExpId | null>(null)

  if (abierto) return <Ficha key={abierto} id={abierto} tx={tx} onVolver={() => setAbierto(null)} />

  return (
    <div className="mx-auto w-full max-w-5xl space-y-3" data-tut="laboratorio.mesa">
      <p className="text-center text-xs text-white/50">
        {t('laboratorio.intro', 'Experimentos en 3D: mueve los controles, mira qué pasa y comprueba los números.')}
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        {EXPERIMENTOS.filter((e) => e.ciencia === ciencia).map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setAbierto(e.id)}
            data-tut={`laboratorio.exp.${e.id}`}
            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-start transition hover:bg-white/10"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl" style={{ background: `color-mix(in srgb, ${COLOR} 25%, transparent)` }}>
              <Icono nombre={e.icono} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{tx.exps[e.id].nombre}</span>
              <span className="line-clamp-3 text-xs text-white/55">{tx.exps[e.id].resumen}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Cargando3D() {
  return (
    <div style={{ height: ALTO_3D }} className="grid place-items-center rounded-xl border border-white/10 bg-black/30">
      <Spinner />
    </div>
  )
}

function Ficha({ id, tx, onVolver }: { id: ExpId; tx: TextosLab; onVolver: () => void }) {
  const t = useT()
  const [animando, setAnimando] = useState(true)
  const [v, setV] = useState(() => valoresPorDefecto(id))
  const [org, setOrg] = useState<OrgId | null>('nucleo')
  const info = tx.exps[id]
  const filas = calcular(id, v, tx)
  const params = PARAMS[id].filter((p) => !p.visible || p.visible(v))

  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <BotonSecundario pequeno onClick={onVolver}>
          <Icono nombre="volver" /> {t('laboratorio.volver', 'Experimentos')}
        </BotonSecundario>
        <h2 className="flex-1 text-lg font-bold">{info.nombre}</h2>
        <BotonSecundario pequeno onClick={() => setAnimando((a) => !a)}>
          <Icono nombre={animando ? 'pausa' : 'play'} /> {animando ? t('taller.pausa', 'Pausa') : t('taller.mover', 'Mover')}
        </BotonSecundario>
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3" data-tut="laboratorio.ficha">
          <Suspense fallback={<Cargando3D />}>
            <Escenas3D
              id={id}
              v={v}
              animando={animando}
              alto={ALTO_3D}
              sel={org}
              onSel={setOrg}
              rotulo={
                id === 'poblacion'
                  ? (mes, c, z) => t('laboratorio.rotulo', 'Mes {m} · conejos {c} · zorros {z}', { m: mes, c: Math.round(c), z: Math.round(z) })
                  : undefined
              }
            />
          </Suspense>
          {id === 'celula' && <Organelos tipo={TIPOS_CELULA[v.tipo] as 'animal' | 'vegetal'} sel={org} onSel={setOrg} tx={tx} />}
          {id === 'poblacion' && <GraficaPoblacion v={v} />}
          {id === 'seleccion' && <GraficaPolillas v={v} />}
          {id === 'fasesLuna' && <VistaLuna dia={v.diaLunar} />}
          {id === 'sistemaSolar' && (
            <p className="text-center text-xs text-white/45">
              {t('laboratorio.comprimidas', 'Las distancias y los tamaños están comprimidos para que quepan; los tiempos de cada órbita son reales.')}
            </p>
          )}
          <div className={`${TARJETA} grid gap-3 ${filas.length ? 'sm:grid-cols-2' : ''}`} data-tut="laboratorio.controles">
            <div className="space-y-2.5">
              {params.map((p) => (
                <Control key={p.id} p={p} valor={v[p.id]} tx={tx} onCambio={(n) => setV((x) => ({ ...x, [p.id]: n }))} />
              ))}
            </div>
            {filas.length > 0 && (
              <dl className="space-y-1.5 text-sm">
                {filas.map((f) => (
                  <div key={f.clave} className="flex justify-between gap-2 border-b border-white/5 pb-1">
                    <dt className="shrink-0 text-white/60">{t(f.clave, f.es)}</dt>
                    <dd className="min-w-0 text-end font-mono [overflow-wrap:anywhere] font-semibold">{f.valor}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
        <div className={`${TARJETA} space-y-3 self-start`}>
          <p className="text-sm">{info.resumen}</p>
          <Bloque titulo={t('laboratorio.quePasa', 'Qué pasa')}>
            <ol className="list-decimal space-y-1.5 ps-4 text-sm text-white/80">
              {info.puntos.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ol>
          </Bloque>
          <Bloque titulo={t('laboratorio.prueba', 'Prueba esto')}>
            <ul className="list-disc space-y-1.5 ps-4 text-sm text-white/80">
              {info.prueba.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </Bloque>
          <Bloque titulo={t('laboratorio.enLaVida', 'Dónde lo ves')}>
            <p className="text-sm text-white/70">{info.vida}</p>
          </Bloque>
        </div>
      </div>
    </div>
  )
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-white/50">{titulo}</p>
      {children}
    </div>
  )
}

function Control({ p, valor, tx, onCambio }: { p: ParamDef; valor: number; tx: TextosLab; onCambio: (n: number) => void }) {
  const t = useT()
  if (p.opciones) {
    const nombre = (o: string) => (p.id === 'molecula' ? tx.moleculas[o as (typeof MOL_IDS)[number]] : tx.opciones[o as keyof TextosLab['opciones']])
    return (
      <div className="text-xs">
        <p className="mb-1 text-white/70">{t(p.clave, p.es)}</p>
        <div className="flex flex-wrap gap-1">
          {p.opciones.map((o, i) => (
            <button
              key={o}
              type="button"
              onClick={() => onCambio(i)}
              className={`ui-presion rounded-lg border px-2.5 py-1 font-semibold transition ${i === valor ? 'border-transparent text-white' : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'}`}
              style={i === valor ? { background: COLOR } : undefined}
            >
              {nombre(o)}
            </button>
          ))}
        </div>
      </div>
    )
  }
  const muestra = p.id === 'z' ? `${valor} · ${elemento(valor).simbolo}` : `${valor.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${p.unidad}`
  return (
    <label className="block text-xs">
      <span className="flex justify-between text-white/70">
        <span>{t(p.clave, p.es)}</span>
        <span className="font-mono text-white">{muestra}</span>
      </span>
      <input
        type="range"
        min={p.min}
        max={p.max}
        step={p.paso}
        value={valor}
        onChange={(e) => onCambio(Number(e.target.value))}
        className="w-full"
        style={{ accentColor: COLOR }}
      />
    </label>
  )
}

function Organelos({ tipo, sel, onSel, tx }: { tipo: 'animal' | 'vegetal'; sel: OrgId | null; onSel: (o: OrgId) => void; tx: TextosLab }) {
  const t = useT()
  const lista = ORGANELOS[tipo]
  const elegido = sel && lista.includes(sel) ? sel : null
  return (
    <div className={`${TARJETA} space-y-2`}>
      <div className="flex flex-wrap gap-1">
        {lista.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onSel(o)}
            className={`ui-presion rounded-lg border px-2 py-1 text-xs font-semibold transition ${o === elegido ? 'border-transparent text-white' : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'}`}
            style={o === elegido ? { background: COLOR } : undefined}
          >
            {tx.organelos[o][0]}
          </button>
        ))}
      </div>
      {elegido ? (
        <p className="text-sm">
          <span className="font-bold">{tx.organelos[elegido][0]}:</span> <span className="text-white/75">{tx.organelos[elegido][1]}</span>
        </p>
      ) : (
        <p className="text-xs text-white/55">{t('laboratorio.tocaOrganelo', 'Toca una parte de la célula (o su nombre) para ver qué hace. Arrastra para girarla.')}</p>
      )}
    </div>
  )
}

/** La Luna como se ve desde el hemisferio norte: la parte iluminada en SVG. */
function VistaLuna({ dia }: { dia: number }) {
  const t = useT()
  const a = (2 * Math.PI * dia) / MES_LUNAR
  const r = 40
  const rx = Math.abs(Math.cos(a)) * r
  // Mitad derecha iluminada y la sombra cortada por una elipse; al menguar, en espejo.
  const giba = Math.cos(a) < 0 ? 1 : 0
  const d = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx},${r} 0 0 ${giba} 0,${-r} Z`
  return (
    <div className={`${TARJETA} flex items-center gap-4`}>
      <svg viewBox="-50 -50 100 100" className="h-24 w-24 shrink-0">
        <circle r={r} fill="#1f2937" stroke="#475569" strokeWidth={1} />
        {dia > 0.2 && dia < MES_LUNAR - 0.2 && <path d={d} fill="#e5e7eb" transform={a > Math.PI ? 'scale(-1,1)' : undefined} />}
      </svg>
      <p className="text-sm text-white/70">{t('laboratorio.vistaTierra', 'Así se ve desde la Tierra (hemisferio norte; en el sur se ve al revés).')}</p>
    </div>
  )
}

/** Las dos poblaciones a lo largo de los meses, en SVG. */
function GraficaPoblacion({ v }: { v: Record<string, number> }) {
  const t = useT()
  const serie = useMemo(() => simularPoblacion(v), [v])
  const max = Math.max(...serie.map((q) => Math.max(q.x, q.y)), 1)
  const W = 600
  const H = 140
  const linea = (k: 'x' | 'y') => serie.map((q, i) => `${i ? 'L' : 'M'}${((q.t / POB.meses) * W).toFixed(1)},${(H - (q[k] / max) * (H - 8)).toFixed(1)}`).join(' ')
  return (
    <div className={`${TARJETA} space-y-1`}>
      <div className="flex gap-4 text-xs text-white/70">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-stone-200" /> {t('laboratorio.conejos', 'Conejos')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-orange-500" /> {t('laboratorio.zorros', 'Zorros')}
        </span>
        <span className="ms-auto text-white/40">{t('laboratorio.meses', '{n} meses', { n: POB.meses })}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-28 w-full" preserveAspectRatio="none">
        <path d={linea('x')} fill="none" stroke="#e7e5e4" strokeWidth={2} vectorEffect="non-scaling-stroke" />
        <path d={linea('y')} fill="none" stroke="#f97316" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

/** El porcentaje de polillas oscuras en cada generación, en SVG. */
function GraficaPolillas({ v }: { v: Record<string, number> }) {
  const t = useT()
  const serie = useMemo(() => polillas(v), [v])
  const W = 600
  const H = 120
  const d = serie.map((p, i) => `${i ? 'L' : 'M'}${((i / Math.max(1, serie.length - 1)) * W).toFixed(1)},${(H - 4 - p * (H - 8)).toFixed(1)}`).join(' ')
  return (
    <div className={`${TARJETA} space-y-1`}>
      <div className="flex gap-4 text-xs text-white/70">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-stone-400" /> {t('laboratorio.res.oscuras', 'Polillas oscuras')}
        </span>
        <span className="ms-auto text-white/40">
          {t('laboratorio.param.generaciones', 'Generaciones')}: {v.generaciones}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full" preserveAspectRatio="none">
        <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#475569" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        <path d={d} fill="none" stroke="#a8a29e" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

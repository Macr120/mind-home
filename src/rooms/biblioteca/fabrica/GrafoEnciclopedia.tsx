import { useLayoutEffect, useMemo, useRef, useState, type PointerEvent, type WheelEvent } from 'react'
import { useGrafoFabrica, useIndiceFabrica } from '../../../core/enciclopedia/cliente'
import { anclaFabrica, colocarMias, unidasDe } from '../../../core/enciclopedia/mias'
import { VACIO, entradasBiblioRepo } from '../../../core/data/repository'
import { useIndice } from '../semilla'
import type { GrafoFabrica } from '../../../core/enciclopedia/tipos'
import { layoutFuerzas } from '../../../core/grafo/layout'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { Spinner } from '../../_shared/ui'
import { getPilar } from '../constantes'
import { PILARES } from '../pilares'

/** Un color por pilar, en el orden de `PILARES` (el mismo en todas las vistas). */
const COLORES = ['#a78bfa', '#34d399', '#60a5fa', '#4ade80', '#38bdf8', '#f87171', '#22d3ee', '#facc15', '#fb923c', '#f59e0b', '#c084fc', '#f472b6']
const colorDe = (pilar: string) => COLORES[Math.max(0, PILARES.findIndex((p) => p.id === pilar)) % COLORES.length]

type Vista = 'general' | 'pilar' | 'rama'
interface Punto {
  x: number
  y: number
}
/** Lo que se dibuja: entradas (con su pilar) y los nodos chicos de tema, más sus líneas. */
interface Dibujo {
  entradas: { id: string; titulo: string; codigo: string | null; escrita: boolean; pilar: string; grado: number }[]
  temas: { id: string; pilar: string }[]
  enlaces: [string, string][]
  atadas: [string, string][]
  pos: Map<string, Punto>
  /** Tus entradas (`mia:<id>`), con las entradas o temas de fábrica a los que se atan. */
  mias: { id: string; titulo: string; pilar: string; entradaId: number; vecinos: string[] }[]
}

/** Las entradas y temas de la vista, con sus posiciones: precalculadas en la general, en vivo en pilar y rama. */
function dibujar(g: GrafoFabrica, vista: Vista, filtro: string): Dibujo {
  const temaDe = new Map(g.temas.map((t) => [t.id, t]))
  const dentro = (temaId: string) => {
    const t = temaDe.get(temaId)
    return !!t && (vista === 'general' || (vista === 'pilar' ? t.pilar === filtro : t.rama === filtro))
  }
  const nodos = g.nodos.filter((n) => dentro(n.tema))
  const ids = new Set(nodos.map((n) => n.id))
  const enlaces = g.aristas.filter(([a, b]) => ids.has(a) && ids.has(b))
  const grado = new Map<string, number>()
  for (const [a, b] of enlaces) for (const x of [a, b]) grado.set(x, (grado.get(x) ?? 0) + 1)
  const temas = g.temas.filter((t) => dentro(t.id)).map((t) => ({ id: t.id, pilar: t.pilar }))
  const atadas = nodos.map((n) => [n.id, `tema:${n.tema}`] as [string, string])
  let pos: Map<string, Punto>
  if (vista === 'general') {
    pos = new Map(Object.entries(g.posiciones).map(([id, [x, y]]) => [id, { x, y }]))
  } else {
    // Vistas chicas: se acomodan aquí, con los temas atados a su rama para que se agrupen.
    const extra = temas.map((t) => [`tema:${t.id}`, `rama:${temaDe.get(t.id)?.rama}`] as [string, string])
    const todos = [...ids, ...temas.map((t) => `tema:${t.id}`), ...new Set(extra.map(([, r]) => r))]
    pos = layoutFuerzas(todos, [...enlaces, ...atadas, ...extra], { iteraciones: 220, distancia: 45 * Math.max(1, Math.sqrt(nodos.length / 15)) })
  }
  const pilarDe = (tema: string) => temaDe.get(tema)?.pilar ?? ''
  return {
    entradas: nodos.map((n) => ({ id: n.id, titulo: n.titulo, codigo: n.codigo, escrita: n.escrita, pilar: pilarDe(n.tema), grado: grado.get(n.id) ?? 0 })),
    temas,
    enlaces,
    atadas,
    pos,
    mias: [],
  }
}

/**
 * El grafo de la enciclopedia (spec de enlaces y grafo): cada punto es una entrada, del
 * color de su pilar y más grande cuantas más conexiones tiene; las planeadas van en gris.
 * Vistas General (posiciones calculadas al publicar), Pilar y Rama. Arrastrar mueve, la
 * rueda o los botones acercan, tocar un punto lo elige.
 */
export function GrafoEnciclopedia({
  onCerrar,
  onAbrir,
  onAbrirMia,
}: {
  onCerrar: () => void
  onAbrir: (id: string) => void
  /** Abre una entrada tuya (sus nodos van punteados). */
  onAbrirMia: (entradaId: number) => void
}) {
  const t = useT()
  const propias = entradasBiblioRepo.useAll() ?? VACIO
  const ix = useIndice()
  const [verMias, setVerMias] = useState(true)
  const grafo = useGrafoFabrica()
  const indice = useIndiceFabrica()
  const publicadas = useMemo(() => new Set((indice ?? []).map((f) => f.id)), [indice])
  const [vista, setVista] = useState<Vista>('general')
  const [pilar, setPilar] = useState(PILARES.find((p) => p.id === 'economia')?.id ?? PILARES[0].id)
  const ramasDelPilar = PILARES.find((p) => p.id === pilar)?.ramas ?? []
  const [rama, setRama] = useState(ramasDelPilar[0]?.id ?? '')
  const [sel, setSel] = useState<string | null>(null)
  const dibujo = useMemo(() => {
    if (!grafo) return null
    const d = dibujar(grafo, vista, vista === 'pilar' ? pilar : rama)
    // grafo.json trae el título del índice (español); si la entrada existe en el idioma activo, se usa el suyo.
    const titulos = new Map((indice ?? []).map((f) => [f.id, f.titulo]))
    const entradas = d.entradas.map((e) => ({ ...e, titulo: titulos.get(e.id) ?? e.titulo }))
    if (!verMias) return { ...d, entradas }
    // Tus entradas: atadas a las de fábrica con que se unen o, si no hay, a su tema, rama o pilar.
    const mias = propias
      .filter((e) => e.id != null && e.pilarId !== 'general')
      .map((e) => {
        const unidas = unidasDe(e, publicadas).filter((id) => d.pos.has(id))
        const ancla = anclaFabrica(e.temaId, ix.porId)
        const respaldo = ancla?.nivel === 'tema' ? `tema:${ancla.id}` : ancla?.nivel === 'rama' ? `rama:${ancla.id}` : `pilar:${e.pilarId}`
        return { id: `mia:${e.id}`, titulo: e.titulo, pilar: e.pilarId, entradaId: e.id!, vecinos: unidas.length ? unidas : [respaldo] }
      })
    const colocadas = colocarMias(mias, d.pos)
    const pos = new Map([...d.pos, ...colocadas])
    return { ...d, entradas, pos, mias: mias.filter((m) => colocadas.has(m.id)) }
  }, [grafo, vista, pilar, rama, indice, verMias, propias, publicadas, ix])

  const cabecera = (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={onCerrar} className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-white/65 transition hover:bg-white/10 hover:text-white">
        <Icono nombre="atras" /> {t('biblioteca.fab.volver', 'Enciclopedia')}
      </button>
      <div className="flex rounded-lg bg-white/5 p-0.5 text-xs">
        {(['general', 'pilar', 'rama'] as Vista[]).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => {
              setVista(v)
              setSel(null)
            }}
            className={`rounded-md px-2.5 py-1 font-semibold transition ${vista === v ? 'ui-accent-bg' : 'text-white/60 hover:text-white'}`}
          >
            {v === 'general' ? t('biblioteca.grafo.general', 'General') : v === 'pilar' ? t('biblioteca.grafo.pilar', 'Pilar') : t('biblioteca.grafo.rama', 'Rama')}
          </button>
        ))}
      </div>
      {vista !== 'general' && (
        <select
          value={pilar}
          onChange={(e) => {
            setPilar(e.target.value)
            setRama(PILARES.find((p) => p.id === e.target.value)?.ramas[0]?.id ?? '')
            setSel(null)
          }}
          className="ui-input rounded-lg px-2 py-1 text-xs"
          aria-label={t('biblioteca.grafo.pilar', 'Pilar')}
        >
          {PILARES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.icon} {getPilar(p.id).titulo}
            </option>
          ))}
        </select>
      )}
      {vista === 'rama' && (
        <select value={rama} onChange={(e) => (setRama(e.target.value), setSel(null))} className="ui-input rounded-lg px-2 py-1 text-xs" aria-label={t('biblioteca.grafo.rama', 'Rama')}>
          {ramasDelPilar.map((r) => (
            <option key={r.id} value={r.id}>
              {t(`biblioteca.nodo.${r.id}`, r.titulo)}
            </option>
          ))}
        </select>
      )}
      <label className="ms-auto flex items-center gap-1.5 text-xs text-white/60">
        <input type="checkbox" checked={verMias} onChange={(e) => setVerMias(e.target.checked)} />
        {t('biblioteca.grafo.mias', 'Mis entradas')}
      </label>
    </div>
  )

  if (grafo === undefined)
    return (
      <div className="space-y-3">
        {cabecera}
        <div className="grid place-items-center py-12">
          <Spinner />
        </div>
      </div>
    )
  if (!grafo || !dibujo)
    return (
      <div className="space-y-3">
        {cabecera}
        <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
          {t('biblioteca.grafo.sinDatos', 'El grafo no está disponible ahora. Revisa tu conexión e inténtalo de nuevo.')}
        </p>
      </div>
    )

  const elegido = sel ? dibujo.entradas.find((e) => e.id === sel) : undefined
  const miaElegida = sel ? dibujo.mias.find((m) => m.id === sel) : undefined
  const escritas = dibujo.entradas.filter((e) => e.escrita).length
  return (
    <div className="flex h-full min-h-[70vh] flex-col gap-2">
      {cabecera}
      <p className="text-xs text-white/50">
        {t('biblioteca.grafo.resumen', '{n} entradas · {e} escritas · {l} enlaces', { n: String(dibujo.entradas.length), e: String(escritas), l: String(dibujo.enlaces.length) })}
      </p>
      <Lienzo dibujo={dibujo} sel={sel} onElegir={setSel} etiquetas={dibujo.entradas.length <= 90} />
      {elegido && (
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
          <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: elegido.escrita ? colorDe(elegido.pilar) : '#6b7280' }} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{elegido.titulo}</p>
            <p className="text-xs text-white/50">
              {elegido.codigo ? elegido.codigo.replaceAll('.', '·') + ' · ' : ''}
              {getPilar(elegido.pilar).titulo}
            </p>
          </div>
          {publicadas.has(elegido.id) ? (
            <button type="button" onClick={() => onAbrir(elegido.id)} className="ui-accent-bg shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold">
              {t('biblioteca.grafo.abrir', 'Abrir')}
            </button>
          ) : (
            <span className="shrink-0 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/50">{t('biblioteca.fab.proximamente', 'Próximamente')}</span>
          )}
        </div>
      )}
      {miaElegida && (
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/5 p-3">
          <span className="h-3 w-3 shrink-0 rounded-full border-2 border-dashed" style={{ borderColor: colorDe(miaElegida.pilar) }} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{miaElegida.titulo}</p>
            <p className="text-xs text-white/50">{t('biblioteca.grafo.mia', 'Tu entrada')}</p>
          </div>
          <button type="button" onClick={() => onAbrirMia(miaElegida.entradaId)} className="ui-accent-bg shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold">
            {t('biblioteca.grafo.abrir', 'Abrir')}
          </button>
        </div>
      )}
    </div>
  )
}

/** El SVG con su cámara (viewBox): arrastrar mueve, la rueda y los botones acercan. */
function Lienzo({ dibujo, sel, onElegir, etiquetas }: { dibujo: Dibujo; sel: string | null; onElegir: (id: string | null) => void; etiquetas: boolean }) {
  const t = useT()
  const svg = useRef<SVGSVGElement>(null)
  // Ancho en píxeles del lienzo: con él, trazos y letras miden lo mismo con cualquier zoom.
  const [ancho, setAncho] = useState(1)
  useLayoutEffect(() => {
    const el = svg.current
    if (!el) return
    const ro = new ResizeObserver(() => setAncho(el.clientWidth || 1))
    ro.observe(el)
    setAncho(el.clientWidth || 1)
    return () => ro.disconnect()
  }, [])
  const marco = useMemo(() => {
    const ps = [...dibujo.entradas.map((e) => e.id), ...dibujo.temas.map((x) => `tema:${x.id}`)].map((id) => dibujo.pos.get(id)).filter((p): p is Punto => !!p)
    if (!ps.length) return { x: -100, y: -100, w: 200, h: 200 }
    const xs = ps.map((p) => p.x)
    const ys = ps.map((p) => p.y)
    const m = 40
    return { x: Math.min(...xs) - m, y: Math.min(...ys) - m, w: Math.max(...xs) - Math.min(...xs) + 2 * m, h: Math.max(...ys) - Math.min(...ys) + 2 * m }
  }, [dibujo])
  const [cam, setCam] = useState<{ marco: typeof marco; x: number; y: number; w: number; h: number } | null>(null)
  // Al cambiar de vista, la cámara vuelve a encajar todo (ajuste durante el render).
  const vb = cam?.marco === marco ? cam : { marco, ...marco }
  if (cam && cam.marco !== marco) setCam(null)
  const arrastre = useRef<{ px: number; py: number; x: number; y: number; movio: boolean } | null>(null)
  /** Unidades del grafo por píxel de pantalla. */
  const k = vb.w / ancho

  const acercar = (f: number, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2) =>
    setCam({ marco, x: cx - (cx - vb.x) * f, y: cy - (cy - vb.y) * f, w: vb.w * f, h: vb.h * f })
  const onWheel = (e: WheelEvent<SVGSVGElement>) => {
    const r = svg.current?.getBoundingClientRect()
    if (!r) return
    const cx = vb.x + ((e.clientX - r.left) / r.width) * vb.w
    const cy = vb.y + ((e.clientY - r.top) / r.height) * vb.h
    acercar(e.deltaY > 0 ? 1.15 : 1 / 1.15, cx, cy)
  }
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    arrastre.current = { px: e.clientX, py: e.clientY, x: vb.x, y: vb.y, movio: false }
  }
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const a = arrastre.current
    if (!a) return
    const dx = e.clientX - a.px
    const dy = e.clientY - a.py
    if (Math.abs(dx) + Math.abs(dy) > 4) a.movio = true
    if (a.movio) setCam({ marco, x: a.x - dx * k, y: a.y - dy * k, w: vb.w, h: vb.h })
  }
  const onUp = () => {
    const a = arrastre.current
    arrastre.current = null
    if (a && !a.movio) onElegir(null)
  }

  const radio = (grado: number) => 3.5 + 1.5 * Math.sqrt(grado)
  const p = (id: string) => dibujo.pos.get(id)
  const vecinos = useMemo(() => {
    if (!sel) return null
    const v = new Set([sel])
    for (const [a, b] of dibujo.enlaces) if (a === sel) v.add(b)
    else if (b === sel) v.add(a)
    return v
  }, [sel, dibujo])

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <svg
        ref={svg}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        // Líneas y letras en currentColor: `text-white` lo adapta el tema claro (no se hardcodea el color).
        className="h-full min-h-[60vh] w-full touch-none select-none text-white"
        onWheel={onWheel}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={() => (arrastre.current = null)}
      >
        {dibujo.atadas.map(([a, b]) => {
          const pa = p(a)
          const pb = p(b)
          return pa && pb ? <line key={`${a}>${b}`} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="currentColor" strokeOpacity={0.06} strokeWidth={k} /> : null
        })}
        {dibujo.enlaces.map(([a, b]) => {
          const pa = p(a)
          const pb = p(b)
          const activo = !vecinos || (vecinos.has(a) && vecinos.has(b))
          return pa && pb ? <line key={`${a}>${b}`} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="currentColor" strokeOpacity={activo ? 0.5 : 0.08} strokeWidth={1.4 * k} /> : null
        })}
        {dibujo.temas.map((x) => {
          const pt = p(`tema:${x.id}`)
          return pt ? <circle key={x.id} cx={pt.x} cy={pt.y} r={2.2} fill={colorDe(x.pilar)} opacity={0.35} /> : null
        })}
        {dibujo.mias.map((m) => {
          const pm = p(m.id)
          if (!pm) return null
          const tenue = sel && sel !== m.id
          return (
            <g
              key={m.id}
              onPointerUp={(ev) => {
                if (arrastre.current?.movio) return
                ev.stopPropagation()
                arrastre.current = null
                onElegir(m.id)
              }}
              className="cursor-pointer"
              opacity={tenue ? 0.35 : 1}
            >
              {m.vecinos.map((v) => {
                const pv = p(v)
                return pv ? <line key={v} x1={pm.x} y1={pm.y} x2={pv.x} y2={pv.y} stroke={colorDe(m.pilar)} strokeOpacity={0.6} strokeWidth={k} strokeDasharray={`${3 * k} ${3 * k}`} /> : null
              })}
              <circle cx={pm.x} cy={pm.y} r={4.5} fill="none" stroke={sel === m.id ? '#fff' : colorDe(m.pilar)} strokeWidth={1.6 * k} strokeDasharray={`${2.5 * k} ${2 * k}`} />
              {(etiquetas || sel === m.id) && (
                <text x={pm.x} y={pm.y + 4.5 + 11 * k} textAnchor="middle" fontSize={10 * k} fill="currentColor" fillOpacity={0.75} fontStyle="italic">
                  {m.titulo}
                </text>
              )}
            </g>
          )
        })}
        {dibujo.entradas.map((e) => {
          const pe = p(e.id)
          if (!pe) return null
          const r = radio(e.grado)
          const tenue = vecinos && !vecinos.has(e.id)
          return (
            <g
              key={e.id}
              onPointerUp={(ev) => {
                if (arrastre.current?.movio) return
                ev.stopPropagation()
                arrastre.current = null
                onElegir(e.id)
              }}
              className="cursor-pointer"
              opacity={tenue ? 0.25 : 1}
            >
              <circle cx={pe.x} cy={pe.y} r={r} fill={e.escrita ? colorDe(e.pilar) : '#6b7280'} fillOpacity={e.escrita ? 1 : 0.45} stroke={sel === e.id ? '#fff' : 'none'} strokeWidth={2 * k} />
              {(etiquetas || e.escrita || sel === e.id) && (
                <text x={pe.x} y={pe.y + r + 11 * k} textAnchor="middle" fontSize={10 * k} fill="currentColor" fillOpacity={e.escrita ? 0.9 : 0.5}>
                  {e.titulo}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <div className="absolute bottom-2 end-2 flex flex-col gap-1">
        <button type="button" onClick={() => acercar(1 / 1.4)} className="rounded-lg bg-black/60 px-2 py-1 text-white/80 hover:text-white" aria-label={t('biblioteca.grafo.acercar', 'Acercar')}>
          <Icono nombre="agregar" />
        </button>
        <button type="button" onClick={() => acercar(1.4)} className="rounded-lg bg-black/60 px-2 py-1 text-white/80 hover:text-white" aria-label={t('biblioteca.grafo.alejar', 'Alejar')}>
          <Icono nombre="quitar" />
        </button>
        <button type="button" onClick={() => setCam(null)} className="rounded-lg bg-black/60 px-2 py-1 text-white/80 hover:text-white" aria-label={t('biblioteca.grafo.encajar', 'Ver todo')}>
          <Icono nombre="expandir" />
        </button>
      </div>
    </div>
  )
}

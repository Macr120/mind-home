import { useContext, useMemo, useState } from 'react'
import type { GraficaDatos, GraficaFuncion, ParametroGrafica } from '../../../core/enciclopedia/tipos'
import { localeActual, useT } from '../../../core/i18n/useT'
import { MotorAprender } from '../../computo/aprender/EntradaMate'
import { COLORES_FUNCION, PX_POR_MUESTRA } from '../../computo/constantes'
import type { Motor } from '../../computo/motor'
import { PlanoSvg } from '../../computo/PlanoSvg'
import { muestras, tramosDeXY } from '../../computo/trazos'
import { usePlano } from '../../computo/usePlano'
import type { Vista } from '../../computo/useVistaSvg'
import { Spinner } from '../../_shared/ui'

const MUESTRAS_ENCUADRE = 120

const fmtNumero = (v: number) => v.toLocaleString(localeActual(), { maximumFractionDigits: 2 })
/** Ejes: 450 mil, 1,2 M… en vez de la notación científica de la calculadora. */
const fmtEje = (v: number) => v.toLocaleString(localeActual(), { notation: 'compact', maximumFractionDigits: 1 })
const fmtParametro = (p: ParametroGrafica, v: number) =>
  p.formato === '%' ? `${(v * 100).toLocaleString(localeActual(), { maximumFractionDigits: 2 })} %` : fmtNumero(v)

/** Leyenda de series con su color. */
function Leyenda({ nombres }: { nombres: string[] }) {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-white/75">
      {nombres.map((n, i) => (
        <span key={n} className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded" style={{ background: COLORES_FUNCION[i % COLORES_FUNCION.length] }} />
          {n}
        </span>
      ))}
    </div>
  )
}

/**
 * Ventana con todo el rango de x y, en y, lo que alcanzan TODAS las curvas con
 * los valores de ahora: se recalcula al mover un deslizador, y como las curvas
 * comparten marco se ve cómo se separan. (Con los extremos de los parámetros el
 * marco quedaba enorme y la curva de los valores normales, aplastada abajo.)
 */
function encuadreDe(motor: Motor, g: GraficaFuncion, valores: Record<string, number>): Vista {
  let y0 = Infinity
  let y1 = -Infinity
  for (const s of g.series) {
    let ys: Float64Array
    try {
      ys = motor.tabular(s.expr, g.x.var, g.x.desde, g.x.hasta, MUESTRAS_ENCUADRE, valores)
    } catch {
      continue
    }
    for (const y of ys)
      if (Number.isFinite(y)) {
        y0 = Math.min(y0, y)
        y1 = Math.max(y1, y)
      }
  }
  if (!Number.isFinite(y0) || !Number.isFinite(y1)) return { x0: g.x.desde, x1: g.x.hasta, y0: -1, y1: 1 }
  if (y0 === y1) y1 = y0 + 1
  const aire = (y1 - y0) * 0.06
  // Con valores positivos el eje arranca en 0: la altura de la curva se lee de verdad.
  return { x0: g.x.desde, x1: g.x.hasta, y0: y0 >= 0 ? 0 : y0 - aire, y1: y1 + aire }
}

function PlanoFuncion({ motor, g }: { motor: Motor; g: GraficaFuncion }) {
  const t = useT()
  const [valores, setValores] = useState(() => Object.fromEntries(g.parametros.map((p) => [p.var, p.valor])))
  // El marco sigue a los valores (ver `encuadreDe`); el primero, al montar.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const inicial = useMemo(() => encuadreDe(motor, g, valores), [])
  const plano = usePlano(inicial)
  const { visible, dentro, px, py, cortePx, encuadrar } = plano
  const mover = (v: Record<string, number>) => {
    setValores(v)
    encuadrar(encuadreDe(motor, g, v))
  }

  const trazos = useMemo(() => {
    const n = Math.max(2, Math.round(dentro.w / PX_POR_MUESTRA))
    const xs = muestras(visible.x0, visible.x1, n)
    return g.series.map((s, i) => {
      let ys: Float64Array
      try {
        ys = motor.tabular(s.expr, g.x.var, visible.x0, visible.x1, n, valores)
      } catch {
        return { id: i, color: COLORES_FUNCION[i % COLORES_FUNCION.length], tramos: [] }
      }
      return { id: i, color: COLORES_FUNCION[i % COLORES_FUNCION.length], tramos: tramosDeXY(xs, ys, px, py, cortePx), grosor: 2.5 }
    })
    // `px`/`py` se derivan de la vista y del tamaño, ya en la lista.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motor, g, valores, visible, dentro.w, dentro.h, cortePx])

  // Lo que vale cada curva al final del rango: la lectura que cuenta la historia.
  const alFinal = g.series.map((s) => {
    try {
      const y = motor.compilar(s.expr)({ ...valores, [g.x.var]: g.x.hasta })
      return Number.isFinite(y) ? y : null
    } catch {
      return null
    }
  })

  return (
    <div className="space-y-3">
      <Leyenda nombres={g.series.map((s) => s.nombre)} />
      <PlanoSvg plano={plano} trazos={trazos} alto="16rem" formato={fmtEje}>
        <div className="ui-noche pointer-events-none absolute bottom-1.5 start-1.5 rounded-lg bg-black/60 px-2 py-0.5 text-[10px] text-white/75">
          {g.y.nombre} · {g.x.nombre}
        </div>
      </PlanoSvg>
      <p className="text-xs text-white/60">
        {t('biblioteca.fab.alFinal', 'Con {x} = {v}:', { x: g.x.nombre, v: fmtNumero(g.x.hasta) })}{' '}
        {g.series.map((s, i) => (
          <span key={s.nombre} className="me-3 font-semibold" style={{ color: COLORES_FUNCION[i % COLORES_FUNCION.length] }}>
            {s.nombre}: {alFinal[i] == null ? '—' : fmtNumero(alFinal[i]!)}
          </span>
        ))}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {g.parametros.map((p) => (
          <label key={p.var} className="block space-y-1 text-xs text-white/70">
            <span className="flex justify-between gap-2">
              <span>{p.nombre}</span>
              <span className="font-semibold tabular-nums text-white/90">{fmtParametro(p, valores[p.var])}</span>
            </span>
            <input
              type="range"
              min={p.min}
              max={p.max}
              step={p.paso}
              value={valores[p.var]}
              onChange={(e) => mover({ ...valores, [p.var]: Number(e.target.value) })}
              className="w-full"
              style={{ accentColor: COLORES_FUNCION[0] }}
              aria-label={p.nombre}
            />
          </label>
        ))}
      </div>
    </div>
  )
}

/** Gráfica de función con deslizadores. Usa el motor que ya cargó la entrada. */
export function GraficaFuncionVista({ g }: { g: GraficaFuncion }) {
  const motor = useContext(MotorAprender)
  if (!motor)
    return (
      <div className="grid h-40 place-items-center">
        <Spinner />
      </div>
    )
  return <PlanoFuncion motor={motor} g={g} />
}

const ANCHO = 600
const ALTO = 260
const M = { izq: 52, der: 12, arr: 12, aba: 28 }

/** Barras o líneas con la lectura del punto más cercano al dedo o al ratón. */
export function GraficaDatosVista({ g }: { g: GraficaDatos }) {
  const [foco, setFoco] = useState<number | null>(null)
  const xs = useMemo(() => [...new Set(g.series.flatMap((s) => s.puntos.map((p) => p[0])))].sort((a, b) => a - b), [g])
  const ys = g.series.flatMap((s) => s.puntos.map((p) => p[1]))
  const yMin = Math.min(0, ...ys)
  const yMax = Math.max(...ys) * 1.06 || 1
  const w = ANCHO - M.izq - M.der
  const h = ALTO - M.arr - M.aba
  const banda = w / Math.max(1, xs.length)
  const px = (i: number) => M.izq + banda * (i + 0.5)
  const py = (y: number) => M.arr + h - ((y - yMin) / (yMax - yMin)) * h
  const marcas = Array.from({ length: 5 }, (_, i) => yMin + ((yMax - yMin) * i) / 4)
  const cadaX = Math.ceil(xs.length / 8)

  const alMover = (e: React.PointerEvent<SVGSVGElement>) => {
    const caja = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - caja.left) / caja.width) * ANCHO
    setFoco(Math.max(0, Math.min(xs.length - 1, Math.floor((x - M.izq) / banda))))
  }

  return (
    <div className="space-y-2">
      <Leyenda nombres={g.series.map((s) => s.nombre)} />
      <div className="relative">
        <svg
          viewBox={`0 0 ${ANCHO} ${ALTO}`}
          className="w-full touch-none select-none rounded-lg bg-black/20"
          onPointerMove={alMover}
          onPointerDown={alMover}
          onPointerLeave={() => setFoco(null)}
          role="img"
          aria-label={`${g.y.nombre} · ${g.x.nombre}`}
        >
          {marcas.map((m) => (
            <g key={m}>
              <line x1={M.izq} x2={ANCHO - M.der} y1={py(m)} y2={py(m)} stroke="color-mix(in srgb, var(--ui-ink) 10%, transparent)" />
              <text x={M.izq - 6} y={py(m) + 3} textAnchor="end" fontSize="10" fill="color-mix(in srgb, var(--ui-ink) 55%, transparent)">
                {fmtEje(m)}
              </text>
            </g>
          ))}
          {xs.map((x, i) =>
            i % cadaX === 0 ? (
              <text key={x} x={px(i)} y={ALTO - 8} textAnchor="middle" fontSize="10" fill="color-mix(in srgb, var(--ui-ink) 55%, transparent)">
                {x}
              </text>
            ) : null,
          )}
          {foco != null && <rect x={M.izq + banda * foco} y={M.arr} width={banda} height={h} fill="color-mix(in srgb, var(--ui-ink) 8%, transparent)" />}
          {g.series.map((s, si) => {
            const color = COLORES_FUNCION[si % COLORES_FUNCION.length]
            const porX = new Map(s.puntos.map((p) => [p[0], p[1]]))
            if (g.forma === 'lineas') {
              const puntos = xs.flatMap((x, i) => (porX.has(x) ? [`${px(i)},${py(porX.get(x)!)}`] : []))
              return <polyline key={s.nombre} points={puntos.join(' ')} fill="none" stroke={color} strokeWidth={2.5} />
            }
            const anchoBarra = (banda * 0.8) / g.series.length
            return xs.map((x, i) =>
              porX.has(x) ? (
                <rect
                  key={`${s.nombre}-${x}`}
                  x={M.izq + banda * i + banda * 0.1 + anchoBarra * si}
                  y={Math.min(py(porX.get(x)!), py(0))}
                  width={anchoBarra}
                  height={Math.abs(py(0) - py(porX.get(x)!))}
                  fill={color}
                  rx={2}
                />
              ) : null,
            )
          })}
        </svg>
        {foco != null && (
          <div className="ui-noche pointer-events-none absolute end-2 top-2 rounded-lg bg-black/70 px-2 py-1 text-[11px] text-white/90">
            <p className="font-semibold">
              {g.x.nombre}: {xs[foco]}
            </p>
            {g.series.map((s, si) => {
              const p = s.puntos.find((q) => q[0] === xs[foco])
              return p ? (
                <p key={s.nombre} style={{ color: COLORES_FUNCION[si % COLORES_FUNCION.length] }}>
                  {s.nombre}: {fmtNumero(p[1])}
                </p>
              ) : null
            })}
          </div>
        )}
      </div>
      <p className="text-[11px] text-white/45">
        {g.y.nombre} · {g.x.nombre}
      </p>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { localeActual, useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { useBaseClara } from '../../../core/ui/useBaseUI'
import { MapaMundi } from '../MapaMundi'
import { PAISES_MUNDO } from '../mundo'
import { DATOS_ATLAS, FECHA_DATOS } from './datosAtlas'
import { formatear, GRUPOS_ATLAS, INDICADORES_ATLAS, INGRESOS_ATLAS, posicion, REGIONES_ATLAS, type GrupoAtlas, type IndicadorAtlas } from './indicadores'

// Rampa secuencial de un solo tono en cinco clases (quintiles). En oscuro se
// invierte: lo bajo se hunde hacia el fondo y lo alto brilla.
const RAMPA_CLARA = ['#cde2fb', '#86b6ef', '#3987e5', '#1c5cab', '#0d366b']
const RAMPA_OSCURA = ['#184f95', '#256abf', '#3987e5', '#6da7ec', '#b7d3f6']

/** mundo.ts sale de Natural Earth, que no usa el código ISO de Kosovo. */
const iso3DeMapa = (id: string) => (id === 'CS-KM' ? 'XKX' : id)

/** Países que el mapa dibuja: los cortes de color se calculan solo con ellos. */
const EN_MAPA = new Set(PAISES_MUNDO.map((p) => iso3DeMapa(p.id)))

/** Atlas del mundo: coropleta por indicador, ficha de cada país y ranking. */
export default function AtlasMundi() {
  const t = useT()
  const claro = useBaseClara()
  const locale = localeActual()
  const [grupo, setGrupo] = useState<GrupoAtlas>('poblacion')
  const [ind, setInd] = useState<IndicadorAtlas>(INDICADORES_ATLAS[0])
  const [sel, setSel] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [descendente, setDescendente] = useState(true)

  const nombres = useMemo(() => {
    let dn: Intl.DisplayNames | null = null
    try {
      dn = new Intl.DisplayNames([locale], { type: 'region' })
    } catch {
      /* navegador sin DisplayNames: se queda el código */
    }
    const m = new Map<string, string>()
    for (const [iso3, f] of Object.entries(DATOS_ATLAS)) {
      let n: string | undefined
      try {
        n = dn?.of(f.iso2)
      } catch {
        /* código que el navegador no conoce */
      }
      m.set(iso3, n ?? iso3)
    }
    return m
  }, [locale])

  // Orden y cortes de quintil del indicador activo.
  const { ranking, cortes, puestoDe } = useMemo(() => {
    const k = posicion(ind)
    const filas = Object.entries(DATOS_ATLAS)
      .filter(([, f]) => f.v[k] != null)
      .map(([iso3, f]) => ({ iso3, v: f.v[k]! }))
      .sort((a, b) => b.v - a.v)
    // Las islas y microestados no se ven en el mapa: si contaran, los cortes
    // bajarían y casi todo el mapa caería en la clase más alta.
    const asc = filas.filter((f) => EN_MAPA.has(f.iso3)).map((f) => f.v).reverse()
    const cortes = [0.2, 0.4, 0.6, 0.8].map((q) => asc[Math.floor(q * (asc.length - 1))])
    return { ranking: filas, cortes, puestoDe: new Map(filas.map((f, i) => [f.iso3, i + 1])) }
  }, [ind])

  const rampa = claro ? RAMPA_CLARA : RAMPA_OSCURA
  const clase = (v: number) => cortes.filter((c) => v > c).length
  const fmt = (i: IndicadorAtlas, v: number) => formatear(i, v, locale, t)

  const rellenoPais = (id: string) => {
    const v = DATOS_ATLAS[iso3DeMapa(id)]?.v[posicion(ind)]
    return v == null ? null : rampa[clase(v)]
  }
  const tituloPais = (id: string) => {
    const iso3 = iso3DeMapa(id)
    const v = DATOS_ATLAS[iso3]?.v[posicion(ind)]
    return `${nombres.get(iso3) ?? id}: ${v == null ? t('sala.atlas.sinDato', 'Sin datos') : fmt(ind, v)}`
  }

  const ficha = sel ? DATOS_ATLAS[sel] : null
  const visibles = useMemo(() => {
    const q = busqueda.trim().toLocaleLowerCase(locale)
    const lista = descendente ? ranking : [...ranking].reverse()
    return q ? lista.filter((f) => nombres.get(f.iso3)?.toLocaleLowerCase(locale).includes(q)) : lista
  }, [ranking, descendente, busqueda, nombres, locale])
  const [min, max] = [ranking.at(-1)?.v ?? 0, ranking[0]?.v ?? 1]

  const elegirIndicador = (i: IndicadorAtlas) => {
    setInd(i)
    setGrupo(i.grupo)
  }

  return (
    <div className="space-y-3">
      {/* Indicador: primero el grupo, luego la cifra */}
      <div className="flex flex-wrap gap-1.5">
        {GRUPOS_ATLAS.map((g) => (
          <button
            key={g.id}
            onClick={() => {
              setGrupo(g.id)
              elegirIndicador(INDICADORES_ATLAS.find((i) => i.grupo === g.id)!)
            }}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              grupo === g.id ? 'bg-teal-600 texto-cta' : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            {t(`sala.atlas.grupo.${g.id}`, g.nombreEs)}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {INDICADORES_ATLAS.filter((i) => i.grupo === grupo).map((i) => (
          <button
            key={i.id}
            onClick={() => elegirIndicador(i)}
            className={`rounded-full border px-2.5 py-1 text-xs transition ${
              ind.id === i.id ? 'border-teal-400/60 bg-teal-400/15 font-semibold' : 'border-white/10 hover:bg-white/10'
            }`}
          >
            {t(`sala.atlas.ind.${i.id}`, i.nombreEs)}
          </button>
        ))}
      </div>

      <MapaMundi
        pines={[]}
        rellenoPais={rellenoPais}
        tituloPais={tituloPais}
        paisSeleccionado={
          // El mapa conoce a Kosovo por su código de Natural Earth.
          sel === 'XKX' ? 'CS-KM' : sel
        }
        onClickPais={(id) => {
          const iso3 = iso3DeMapa(id)
          setSel((s) => (s === iso3 ? null : iso3))
        }}
      />

      {/* Leyenda: rango de cada quintil */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/60">
        <span className="font-semibold text-white/80">{t(`sala.atlas.ind.${ind.id}`, ind.nombreEs)}</span>
        {rampa.map((c, i) => (
          <span key={c} className="flex items-center gap-1">
            <span className="inline-block h-2.5 w-4 rounded-sm" style={{ background: c }} />
            {i === 0 ? `≤ ${fmt(ind, cortes[0])}` : i === 4 ? `> ${fmt(ind, cortes[3])}` : `${fmt(ind, cortes[i - 1])} – ${fmt(ind, cortes[i])}`}
          </span>
        ))}
        <span className="flex items-center gap-1">
          <span className="inline-block h-2.5 w-4 rounded-sm border border-white/20" />
          {t('sala.atlas.sinDato', 'Sin datos')}
        </span>
      </div>

      {/* Ficha del país */}
      {sel && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h4 className="text-lg font-bold">{nombres.get(sel) ?? sel}</h4>
              <p className="text-xs text-white/50">
                {ficha
                  ? [
                      REGIONES_ATLAS[ficha.region] ? t(`sala.atlas.region.${ficha.region}`, REGIONES_ATLAS[ficha.region]) : null,
                      INGRESOS_ATLAS[ficha.ingreso] ? t(`sala.atlas.ingreso.${ficha.ingreso}`, INGRESOS_ATLAS[ficha.ingreso]) : null,
                      ficha.capital ? `${t('sala.atlas.capital', 'Capital')}: ${ficha.capital}` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  : t('sala.atlas.sinDato', 'Sin datos')}
              </p>
            </div>
            <button onClick={() => setSel(null)} className="text-white/30 hover:text-white/70">
              <Icono nombre="cerrar" />
            </button>
          </div>
          {ficha && (
            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {INDICADORES_ATLAS.map((i) => {
                const k = posicion(i)
                const v = ficha.v[k]
                const activo = i.id === ind.id
                return (
                  <button
                    key={i.id}
                    onClick={() => elegirIndicador(i)}
                    className={`rounded-lg border px-2 py-1.5 text-start transition ${
                      activo ? 'border-teal-400/50 bg-teal-400/10' : 'border-white/5 bg-black/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="truncate text-[11px] text-white/50">{t(`sala.atlas.ind.${i.id}`, i.nombreEs)}</div>
                    <div className="truncate text-sm font-semibold">
                      {v == null ? <span className="text-white/35">{t('sala.atlas.sinDato', 'Sin datos')}</span> : fmt(i, v)}
                    </div>
                    {v != null && (
                      <div className="text-[10px] text-white/40">
                        {ficha.a[k]}
                        {activo && puestoDe.has(sel) &&
                          ` · ${t('sala.atlas.puesto', '#{n} de {total}', { n: puestoDe.get(sel)!, total: ranking.length })}`}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
      {!sel && <p className="text-xs text-white/50">{t('sala.atlas.tocaPais', 'Toca un país para ver su ficha.')}</p>}

      {/* Ranking del indicador */}
      <div className="rounded-xl border border-white/10 bg-white/5">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 p-2">
          <span className="text-sm font-semibold">
            <Icono nombre="trofeo" /> {t('sala.atlas.ranking', 'Ranking')}
          </span>
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder={t('sala.atlas.buscar', 'Buscar país…')}
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-xs"
          />
          <button
            onClick={() => setDescendente((d) => !d)}
            className="rounded-lg bg-white/5 px-2 py-1 text-xs hover:bg-white/10"
          >
            <Icono nombre={descendente ? 'bajar' : 'subir'} />{' '}
            {descendente ? t('sala.atlas.mayorPrimero', 'Mayor primero') : t('sala.atlas.menorPrimero', 'Menor primero')}
          </button>
        </div>
        <ul className="max-h-72 divide-y divide-white/5 overflow-y-auto">
          {visibles.map((f) => (
            <li key={f.iso3}>
              <button
                onClick={() => setSel(f.iso3)}
                className={`flex w-full items-center gap-2 px-3 py-1.5 text-start text-sm transition hover:bg-white/5 ${
                  sel === f.iso3 ? 'bg-teal-400/10' : ''
                }`}
              >
                <span className="w-8 shrink-0 text-end text-[11px] text-white/40">{puestoDe.get(f.iso3)}</span>
                <span className="min-w-0 flex-1 truncate">{nombres.get(f.iso3)}</span>
                <span className="hidden h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-white/5 sm:block">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${max > min ? ((f.v - min) / (max - min)) * 100 : 100}%`, background: rampa[clase(f.v)] }}
                  />
                </span>
                <span className="w-24 shrink-0 text-end text-xs tabular-nums text-white/70">{fmt(ind, f.v)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-[11px] leading-relaxed text-white/40">
        {t(
          'sala.atlas.fuente',
          'Fuente: Banco Mundial, World Development Indicators (CC BY 4.0), datos al {fecha}. Cada cifra lleva el año en que se midió.',
          { fecha: new Date(`${FECHA_DATOS}T12:00:00`).toLocaleDateString(locale, { dateStyle: 'medium' }) },
        )}
      </p>
    </div>
  )
}

import { lazy, Suspense, useMemo, useState } from 'react'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPrimario, BotonSecundario, Spinner, TARJETA } from '../../_shared/ui'
import { COLOR } from '../costosIA'
import { CATALOGO, esSimple, MECANISMOS, type MaquinaId, type MecanismoId, type SimpleId } from './fabrica'
import { resolver, type Diseno } from './modelo'
import { calcular, PARAMS, valoresPorDefecto } from './simples'
import { datosPieza, TablaGiros } from './TablaGiros'
import type { TextosTaller } from './textos'
import { useTextosTaller } from './textosI18n'

const EscenaDiseno = lazy(() => import('./EscenaDiseno'))
const Simples3D = lazy(() => import('./Simples3D'))

const ALTO_3D = 'min(52vh, 460px)'

const GRUPOS: { id: 'simples' | 'mecanismos' | 'vehiculos'; clave: string; es: string }[] = [
  { id: 'simples', clave: 'taller.grupo.simples', es: 'Máquinas simples' },
  { id: 'mecanismos', clave: 'taller.grupo.mecanismos', es: 'Mecanismos' },
  { id: 'vehiculos', clave: 'taller.grupo.vehiculos', es: 'Vehículos' },
]

export function Cargando3D({ alto }: { alto: string }) {
  return (
    <div style={{ height: alto }} className="grid place-items-center rounded-xl border border-white/10 bg-black/30">
      <Spinner />
    </div>
  )
}

/** Copia editable de un mecanismo de fábrica, con su nombre en el idioma activo. */
export const copiaMecanismo = (id: MecanismoId, tx: TextosTaller): Diseno => ({
  ...structuredClone(MECANISMOS[id]),
  nombre: tx.maquinas[id].nombre,
})

/** La pestaña «Máquinas»: el catálogo y, al tocar una, su ficha en 3D. */
export function Catalogo({ onAbrirConstructor }: { onAbrirConstructor: (d: Diseno) => void }) {
  const t = useT()
  const tx = useTextosTaller()
  const [abierta, setAbierta] = useState<MaquinaId | null>(null)

  if (abierta) {
    return (
      <FichaMaquina
        key={abierta}
        id={abierta}
        textos={tx}
        onVolver={() => setAbierta(null)}
        onAbrirConstructor={onAbrirConstructor}
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-4" data-tut="taller.catalogo">
      <p className="text-center text-xs text-white/50">
        {t('taller.intro', 'Máquinas en 3D que se mueven de verdad: mira cómo funcionan, cambia sus números y ármalas tú mismo.')}
      </p>
      {GRUPOS.map((g) => (
        <section key={g.id} className="space-y-2">
          <h3 className="text-sm font-bold text-white/80">{t(g.clave, g.es)}</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CATALOGO.filter((c) => c.grupo === g.id).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setAbierta(c.id)}
                data-tut={`taller.maquina.${c.id}`}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-start transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl" style={{ background: `color-mix(in srgb, ${COLOR} 25%, transparent)` }}>
                  <Icono nombre={c.icono} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{tx.maquinas[c.id].nombre}</span>
                  <span className="line-clamp-2 text-xs text-white/55">{tx.maquinas[c.id].resumen}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function FichaMaquina({
  id,
  textos,
  onVolver,
  onAbrirConstructor,
}: {
  id: MaquinaId
  textos: TextosTaller
  onVolver: () => void
  onAbrirConstructor: (d: Diseno) => void
}) {
  const t = useT()
  const [animando, setAnimando] = useState(true)
  const info = textos.maquinas[id]
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <BotonSecundario pequeno onClick={onVolver}>
          <Icono nombre="volver" /> {t('taller.volver', 'Máquinas')}
        </BotonSecundario>
        <h2 className="flex-1 text-lg font-bold">{info.nombre}</h2>
        <BotonSecundario pequeno onClick={() => setAnimando((a) => !a)}>
          <Icono nombre={animando ? 'pausa' : 'play'} /> {animando ? t('taller.pausa', 'Pausa') : t('taller.mover', 'Mover')}
        </BotonSecundario>
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {esSimple(id) ? (
            <FichaSimple id={id} animando={animando} />
          ) : (
            <FichaMecanismo id={id} textos={textos} animando={animando} onAbrirConstructor={onAbrirConstructor} />
          )}
        </div>
        <div className={`${TARJETA} space-y-3 self-start`}>
          <p className="text-sm">{info.resumen}</p>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-white/50">{t('taller.comoFunciona', 'Cómo funciona')}</p>
            <ol className="list-decimal space-y-1.5 ps-4 text-sm text-white/80">
              {info.puntos.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-white/50">{t('taller.dondeLaVes', 'Dónde la ves')}</p>
            <p className="text-sm text-white/70">{info.ejemplos}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function FichaSimple({ id, animando }: { id: SimpleId; animando: boolean }) {
  const t = useT()
  const [v, setV] = useState(() => valoresPorDefecto(id))
  const filas = calcular(id, v)
  const etiqueta = (pid: string, clave: string, es: string) => {
    // En la palanca la «posición» es la de lo que va en medio según la clase.
    if (id === 'palanca' && pid === 'pos') {
      if (v.clase === 1) return t('taller.param.posFulcro', 'Posición del fulcro')
      if (v.clase === 2) return t('taller.param.posCarga', 'Posición de la carga')
      return t('taller.param.posEsfuerzo', 'Posición del esfuerzo')
    }
    return t(clave, es)
  }
  return (
    <>
      <Suspense fallback={<Cargando3D alto={ALTO_3D} />}>
        <Simples3D id={id} v={v} animando={animando} alto={ALTO_3D} />
      </Suspense>
      <div className={`${TARJETA} grid gap-3 sm:grid-cols-2`}>
        <div className="space-y-2">
          {PARAMS[id].map((p) => (
            <label key={p.id} className="block text-xs">
              <span className="flex justify-between text-white/70">
                <span>{etiqueta(p.id, p.clave, p.es)}</span>
                <span className="font-mono text-white">
                  {p.id === 'clase' ? v[p.id] : v[p.id].toLocaleString(undefined, { maximumFractionDigits: 2 })} {p.unidad}
                </span>
              </span>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.paso}
                value={v[p.id]}
                onChange={(e) => setV((x) => ({ ...x, [p.id]: Number(e.target.value) }))}
                className="w-full"
                style={{ accentColor: COLOR }}
              />
            </label>
          ))}
        </div>
        <dl className="space-y-1.5 text-sm">
          {filas.map((f) => (
            <div key={f.clave} className="flex justify-between gap-2 border-b border-white/5 pb-1">
              <dt className="text-white/60">{t(f.clave, f.es)}</dt>
              <dd className="text-end font-mono font-semibold">{f.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="text-center text-xs text-white/40">{t('taller.ideal', 'Cuentas ideales, sin rozamiento: en la vida real hace falta un poco más de fuerza.')}</p>
    </>
  )
}

/** Cámara lenta automática: lo más rápido de la máquina se ve a ~45 rpm. */
export function factorAuto(maxRpm: number) {
  return maxRpm > 45 ? 45 / maxRpm : 1
}

function FichaMecanismo({
  id,
  textos,
  animando,
  onAbrirConstructor,
}: {
  id: MecanismoId
  textos: TextosTaller
  animando: boolean
  onAbrirConstructor: (d: Diseno) => void
}) {
  const t = useT()
  const diseno = useMemo(() => copiaMecanismo(id, textos), [id, textos])
  const resultado = useMemo(() => resolver(diseno), [diseno])
  const [sel, setSel] = useState<string | null>(null)
  const maxRpm = Math.max(0, ...Object.values(resultado.estados).map((e) => Math.abs(e.rpm)))
  const factor = factorAuto(maxRpm)
  const pieza = diseno.piezas.find((p) => p.id === sel)
  return (
    <>
      <div className="relative">
        <Suspense fallback={<Cargando3D alto={ALTO_3D} />}>
          <EscenaDiseno diseno={diseno} resultado={resultado} animando={animando} factor={factor} seleccion={sel} onTocarPieza={setSel} alto={ALTO_3D} />
        </Suspense>
        {factor < 1 && (
          <span className="ui-noche pointer-events-none absolute bottom-1.5 start-1.5 rounded-lg bg-black/60 px-2 py-0.5 text-[11px] text-white/75">
            {t('taller.lenta', 'Cámara lenta ×{n}', { n: factor.toFixed(factor < 0.1 ? 3 : 2) })}
          </span>
        )}
      </div>
      <div className={`${TARJETA} space-y-2`}>
        {pieza ? (
          <div>
            <p className="text-sm font-bold">{textos.piezas[pieza.tipo][0]}</p>
            <p className="text-xs text-white/65">{textos.piezas[pieza.tipo][1]}</p>
            <p className="mt-1 text-xs font-mono text-white/80">{datosPieza(pieza, resultado, t).join(' · ')}</p>
          </div>
        ) : (
          <p className="text-xs text-white/55">{t('taller.tocaPieza', 'Toca una pieza en el 3D (o en la lista) para ver qué hace. Arrastra para girar la vista.')}</p>
        )}
        <TablaGiros diseno={diseno} resultado={resultado} textos={textos} seleccion={sel} onElegir={setSel} />
        <BotonPrimario pequeno app={COLOR} onClick={() => onAbrirConstructor(diseno)}>
          <Icono nombre="construir" /> {t('taller.abrirConstructor', 'Modificarla en el constructor')}
        </BotonPrimario>
      </div>
    </>
  )
}

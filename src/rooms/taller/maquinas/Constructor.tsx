import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { superarRetoTaller } from '../../../core/data/repository'
import { fechaLocalISO } from '../../../core/fechaLocal'
import { festejarAleatorio } from '../../../core/gamificacion/festejo'
import { useT } from '../../../core/i18n/useT'
import { confirmar } from '../../../core/state/confirmarStore'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPeligro, BotonPrimario, BotonSecundario, INPUT, TARJETA } from '../../_shared/ui'
import { COLOR } from '../costosIA'
import { Cargando3D, copiaMecanismo, factorAuto } from './Catalogo'
import { CATALOGO, MECANISMOS, type MecanismoId } from './fabrica'
import {
  acomodar,
  CAPAS,
  DIENTES_MAX,
  DIENTES_MIN,
  enlacesDe,
  esMotriz,
  mismoEje,
  nuevoId,
  POR_DEFECTO,
  radioDe,
  RADIO_MAX,
  RADIO_MIN,
  resolver,
  type Diseno,
  type Pieza,
  type TipoEnlace,
  type TipoPieza,
} from './modelo'
import { useMisDisenos, useRetosSuperados } from './misDisenos'
import { retoPorId, type RetoId } from './retos'
import { datosPieza, TablaGiros } from './TablaGiros'
import { useTextosTaller } from './textosI18n'

const EscenaDiseno = lazy(() => import('./EscenaDiseno'))

const ALTO_3D = 'min(58vh, 520px)'
const PASO = 0.25
const snap = (v: number) => Math.round(v / PASO) * PASO
const redondo = (v: number) => Math.round(v * 100) / 100

const HERRAMIENTAS: TipoPieza[] = ['motor', 'manivela', 'engranaje', 'catarina', 'polea', 'rueda', 'piston', 'leva', 'helice', 'barra']

const vacio = (nombre: string): Diseno => ({ id: nuevoId(), nombre, piezas: [], enlaces: [] })

/**
 * La pestaña «Crear»: armar una máquina pieza por pieza sobre el tablero y
 * verla moverse. Lo que se toca en el 3D lo decide la herramienta activa:
 * ninguna = seleccionar; una pieza = ponerla (sobre otra pieza, en su mismo eje);
 * barra = dos toques (inicio y fin).
 */
export function Constructor({
  inicial,
  reto,
  onSiguienteReto,
  visible,
}: {
  inicial: Diseno | null
  /** El reto con el que se abrió; se deja al cargar otra máquina. */
  reto: RetoId | null
  onSiguienteReto: (id: RetoId) => void
  visible: boolean
}) {
  const t = useT()
  const tx = useTextosTaller()
  const { disenos, guardar, borrar } = useMisDisenos()
  const [d, setD] = useState<Diseno>(() => inicial ?? vacio(t('taller.miMaquina', 'Mi máquina')))
  const [sucio, setSucio] = useState(false)
  const [sel, setSel] = useState<string | null>(null)
  const [herramienta, setHerramienta] = useState<TipoPieza | null>(null)
  const [capa, setCapa] = useState(0)
  const [uniendo, setUniendo] = useState<TipoEnlace | null>(null)
  const [inicioBarra, setInicioBarra] = useState<{ x: number; y: number } | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [animando, setAnimando] = useState(true)
  const [velocidad, setVelocidad] = useState(1)
  const [encuadre, setEncuadre] = useState(0)

  const resultado = useMemo(() => resolver(d), [d])
  const [retoActivo, setRetoActivo] = useState(reto)
  const superados = useRetosSuperados()
  const comprobacion = useMemo(() => (retoActivo ? retoPorId(retoActivo).comprobar(d, resultado) : null), [retoActivo, d, resultado])
  const logrado = !!comprobacion?.ok

  // Al cumplirse la meta por primera vez se apunta (cuenta como actividad del cuarto) y se festeja.
  useEffect(() => {
    if (!retoActivo || !logrado) return
    void superarRetoTaller(retoActivo, fechaLocalISO()).then((nuevo) => nuevo && festejarAleatorio())
  }, [retoActivo, logrado])
  const maxRpm = Math.max(0, ...Object.values(resultado.estados).map((e) => Math.abs(e.rpm)))
  const factor = factorAuto(maxRpm) * velocidad
  const pieza = d.piezas.find((p) => p.id === sel) ?? null

  const cambiar = (fn: (x: Diseno) => Diseno) => {
    setD(fn)
    setSucio(true)
  }
  const elegirHerramienta = (h: TipoPieza | null) => {
    setHerramienta((x) => (x === h ? null : h))
    setUniendo(null)
    setInicioBarra(null)
    setAviso(null)
  }
  /** Con `acomodo`, el engranaje se pega al vecino sobre el estado más reciente (dos toques seguidos no lo pierden). */
  const agregar = (p: Pieza, acomodo = false) => {
    cambiar((x) => ({ ...x, piezas: [...x.piezas, acomodo ? acomodar(x, p) : p] }))
    setSel(p.id)
  }
  const nueva = (tipo: TipoPieza, x: number, y: number, c: number): Pieza => ({ id: nuevoId(), tipo, x, y, capa: c, ...POR_DEFECTO[tipo] })

  /** Un extremo de barra: sobre un eje se pega a su centro exacto; si no, a la rejilla. */
  const puntoBarra = (x: number, y: number) => {
    if (!inicioBarra) setInicioBarra({ x, y })
    else {
      agregar({ id: nuevoId(), tipo: 'barra', x: inicioBarra.x, y: inicioBarra.y, x2: x, y2: y, capa: 0 })
      setInicioBarra(null)
    }
  }

  const tocarTablero = (x: number, y: number) => {
    // Tocar el centro de una pieza atraviesa su hueco y cae aquí: cuenta como tocar la pieza.
    const cerca = d.piezas.find((p) => p.tipo !== 'barra' && Math.hypot(p.x - x, p.y - y) < Math.min(0.5, radioDe(p)))
    if (cerca) {
      tocarPieza(cerca.id)
      return
    }
    setAviso(null)
    if (uniendo) {
      setUniendo(null)
      return
    }
    if (herramienta === 'barra') {
      puntoBarra(snap(x), snap(y))
      return
    }
    if (!herramienta) {
      setSel(null)
      return
    }
    agregar(nueva(herramienta, snap(x), snap(y), capa), true)
  }

  const tocarPieza = (id: string) => {
    const q = d.piezas.find((p) => p.id === id)
    if (!q) return
    setAviso(null)
    if (uniendo && pieza) {
      const valido = q.id !== pieza.id && !mismoEje(q, pieza) && enlacesDe(q.tipo).includes(uniendo)
      if (valido) {
        cambiar((x) => ({ ...x, enlaces: [...x.enlaces.filter((e) => !(e.tipo === uniendo && [e.a, e.b].includes(pieza.id) && [e.a, e.b].includes(q.id))), { id: nuevoId(), tipo: uniendo, a: pieza.id, b: q.id }] }))
      } else {
        setAviso(t('taller.aviso.noUne', 'Esa pieza no admite esta unión ({enlace}). Toca otra.', { enlace: tx.enlaces[uniendo][0] }))
        return
      }
      setUniendo(null)
      return
    }
    if (herramienta === 'barra') {
      // Las barras se pegan a los ejes: así se arma el cuadro de una bici.
      if (q.tipo !== 'barra') puntoBarra(q.x, q.y)
      return
    }
    if (herramienta && q.tipo !== 'barra') {
      const ocupadas = d.piezas.filter((p) => p.tipo !== 'barra' && mismoEje(p, q)).map((p) => p.capa)
      const libre = Math.max(...ocupadas) + 1
      if (libre >= CAPAS) {
        setAviso(t('taller.aviso.ejeLleno', 'Ese eje ya no tiene capas libres.'))
        return
      }
      agregar(nueva(herramienta, q.x, q.y, libre))
      return
    }
    setSel(id)
  }

  const editar = (cambios: Partial<Pieza>) => {
    if (!pieza) return
    cambiar((x) => ({ ...x, piezas: x.piezas.map((p) => (p.id === pieza.id ? { ...p, ...cambios } : p)) }))
  }

  /** Mueve la pieza con todo su eje (lo que va montado en él viaja con ella). */
  const mover = (dx: number, dy: number) => {
    if (!pieza) return
    cambiar((x) => {
      let piezas = x.piezas.map((p) => {
        if (p.id === pieza.id && p.tipo === 'barra') return { ...p, x: redondo(p.x + dx), y: redondo(p.y + dy), x2: redondo((p.x2 ?? p.x) + dx), y2: redondo((p.y2 ?? p.y) + dy) }
        if (pieza.tipo !== 'barra' && p.tipo !== 'barra' && mismoEje(p, pieza)) return { ...p, x: redondo(p.x + dx), y: redondo(p.y + dy) }
        return p
      })
      // Si un engranaje quedó casi engranado, se ajusta a la distancia justa.
      const movida = piezas.find((p) => p.id === pieza.id)!
      const ajustada = acomodar({ ...x, piezas }, movida, 0.2)
      if (ajustada !== movida) {
        const ddx = ajustada.x - movida.x
        const ddy = ajustada.y - movida.y
        piezas = piezas.map((p) => (p.tipo !== 'barra' && mismoEje(p, movida) ? { ...p, x: redondo(p.x + ddx), y: redondo(p.y + ddy) } : p))
      }
      return { ...x, piezas }
    })
  }

  const quitar = () => {
    if (!pieza) return
    cambiar((x) => ({
      ...x,
      piezas: x.piezas.filter((p) => p.id !== pieza.id),
      enlaces: x.enlaces.filter((e) => e.a !== pieza.id && e.b !== pieza.id),
    }))
    setSel(null)
  }

  const cargar = async (nuevo: Diseno) => {
    if (sucio && d.piezas.length) {
      const ok = await confirmar({
        titulo: t('taller.descartar', '¿Descartar los cambios sin guardar?'),
        textoOk: t('taller.descartarOk', 'Descartar'),
        peligro: true,
      })
      if (!ok) return
    }
    setD(nuevo)
    setSucio(false)
    setRetoActivo(null)
    setSel(null)
    setHerramienta(null)
    setUniendo(null)
    setInicioBarra(null)
    setEncuadre((n) => n + 1)
  }

  const abrirPlantilla = (id: MecanismoId) => void cargar({ ...copiaMecanismo(id, tx), id: nuevoId() })

  const guardarlo = () => {
    guardar({ ...d, nombre: d.nombre.trim() || t('taller.miMaquina', 'Mi máquina') })
    setSucio(false)
  }

  const borrarlo = async (x: Diseno) => {
    const ok = await confirmar({
      titulo: t('taller.borrarTitulo', '¿Borrar «{nombre}»?', { nombre: x.nombre }),
      mensaje: t('taller.borrarMsg', 'Se borra en todos tus dispositivos y no se puede deshacer.'),
      textoOk: t('taller.borrar', 'Borrar'),
      peligro: true,
    })
    if (ok) borrar(x.id)
  }

  const ayuda = uniendo
    ? t('taller.ayuda.unir', 'Toca la otra pieza para unirlas: {enlace}.', { enlace: tx.enlaces[uniendo][0] })
    : herramienta === 'barra'
      ? inicioBarra
        ? t('taller.ayuda.barraFin', 'Toca dónde termina la barra.')
        : t('taller.ayuda.barraInicio', 'Toca dónde empieza la barra (sobre un eje, se pega a él).')
      : herramienta
        ? t('taller.ayuda.poner', 'Toca el tablero para poner: {pieza}. Tócalo sobre otra pieza para montarlo en su mismo eje.', { pieza: tx.piezas[herramienta][0] })
        : t('taller.ayuda.elegir', 'Elige una pieza abajo y toca el tablero. Sin pieza elegida, tocar selecciona.')

  return (
    <div className="mx-auto w-full max-w-6xl space-y-3">
      {retoActivo && comprobacion && (
        <PanelReto
          id={retoActivo}
          textos={tx}
          medida={comprobacion.medida}
          logrado={logrado}
          yaSuperado={superados.has(retoActivo)}
          onReiniciar={() => {
            setD({ ...structuredClone(retoPorId(retoActivo).inicial), id: d.id, nombre: d.nombre })
            setSel(null)
            setEncuadre((n) => n + 1)
          }}
          onSiguiente={() => onSiguienteReto(retoActivo)}
          onSalir={() => setRetoActivo(null)}
        />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={d.nombre}
          onChange={(e) => cambiar((x) => ({ ...x, nombre: e.target.value }))}
          aria-label={t('taller.nombre', 'Nombre de la máquina')}
          placeholder={t('taller.nombre', 'Nombre de la máquina')}
          className={`${INPUT} max-w-xs flex-1`}
        />
        <BotonPrimario pequeno app={COLOR} onClick={guardarlo} disabled={!d.piezas.length}>
          <Icono nombre="guardar" /> {t('taller.guardar', 'Guardar')}
          {sucio && d.piezas.length ? ' •' : ''}
        </BotonPrimario>
        <BotonSecundario pequeno onClick={() => void cargar(vacio(t('taller.miMaquina', 'Mi máquina')))}>
          <Icono nombre="agregar" /> {t('taller.nueva', 'Nueva')}
        </BotonSecundario>
        <select
          value=""
          onChange={(e) => e.target.value && abrirPlantilla(e.target.value as MecanismoId)}
          aria-label={t('taller.plantillas', 'Empezar de una plantilla')}
          className="rounded-lg bg-white/10 px-2 py-1.5 text-xs"
        >
          <option value="">{t('taller.plantillas', 'Empezar de una plantilla')}</option>
          {CATALOGO.filter((c) => c.id in MECANISMOS).map((c) => (
            <option key={c.id} value={c.id}>
              {tx.maquinas[c.id].nombre}
            </option>
          ))}
        </select>
        <span className="flex-1" />
        <BotonSecundario pequeno onClick={() => setAnimando((a) => !a)}>
          <Icono nombre={animando ? 'pausa' : 'play'} /> {animando ? t('taller.pausa', 'Pausa') : t('taller.mover', 'Mover')}
        </BotonSecundario>
        <BotonSecundario pequeno onClick={() => setEncuadre((n) => n + 1)} title={t('taller.encuadrar', 'Ver de frente')}>
          <Icono nombre="centrar" /> {t('taller.encuadrar', 'Ver de frente')}
        </BotonSecundario>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div className="space-y-2">
          <div className="relative" data-tut="taller.escena">
            {/* El lienzo solo se monta a la vista: montado oculto, R3F mide 0 y pierde los primeros toques. */}
            <Suspense fallback={<Cargando3D alto={ALTO_3D} />}>
              {visible ? (
                <EscenaDiseno
                  diseno={d}
                  resultado={resultado}
                  animando={animando}
                  factor={factor}
                  seleccion={sel}
                  pendiente={uniendo ? sel : null}
                  editable
                  onTocarPieza={tocarPieza}
                  onTocarTablero={tocarTablero}
                  encuadre={encuadre}
                  alto={ALTO_3D}
                />
              ) : (
                <Cargando3D alto={ALTO_3D} />
              )}
            </Suspense>
            <div className="ui-noche pointer-events-none absolute inset-x-1.5 top-1.5 rounded-lg bg-black/60 px-2 py-1 text-[11px] text-white/80">
              {aviso ?? ayuda}
            </div>
            {(resultado.hayTrabadas || (!resultado.hayMotriz && d.piezas.some((p) => p.tipo !== 'barra'))) && (
              <div className="ui-noche pointer-events-none absolute inset-x-1.5 bottom-1.5 rounded-lg bg-black/70 px-2 py-1 text-[11px] text-amber-300">
                {resultado.hayTrabadas
                  ? t('taller.aviso.trabada', 'Hay piezas trabadas (en rojo): engranajes encimados, un círculo de engranajes o dos motores que no se ponen de acuerdo.')
                  : t('taller.aviso.sinMotor', 'Nada se mueve: pon un motor o una manivela en el eje de alguna pieza.')}
              </div>
            )}
          </div>

          {/* La paleta de piezas. */}
          <div className="flex flex-wrap items-center gap-1.5" data-tut="taller.paleta">
            <button
              type="button"
              onClick={() => elegirHerramienta(null)}
              className={`ui-boton rounded-full px-3 py-1 text-xs font-semibold ${!herramienta ? 'ui-accent-bg' : 'bg-white/10 text-white/70 hover:bg-white/15'}`}
            >
              {t('taller.seleccionar', 'Seleccionar')}
            </button>
            {HERRAMIENTAS.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => elegirHerramienta(h)}
                title={tx.piezas[h][1]}
                className={`ui-boton rounded-full px-3 py-1 text-xs font-semibold ${herramienta === h ? 'ui-accent-bg' : 'bg-white/10 text-white/70 hover:bg-white/15'}`}
              >
                {tx.piezas[h][0]}
              </button>
            ))}
            <span className="ms-auto flex items-center gap-1 text-xs text-white/60">
              {t('taller.capaNueva', 'Capa')}
              <BotonSecundario pequeno onClick={() => setCapa((c) => Math.max(0, c - 1))} aria-label={t('taller.menos', 'Menos')}>
                −
              </BotonSecundario>
              <span className="w-4 text-center font-mono text-white">{capa}</span>
              <BotonSecundario pequeno onClick={() => setCapa((c) => Math.min(CAPAS - 1, c + 1))} aria-label={t('taller.mas', 'Más')}>
                +
              </BotonSecundario>
            </span>
          </div>
          <label className="flex items-center gap-2 text-xs text-white/60">
            {t('taller.velocidad', 'Velocidad de la animación')}
            <input type="range" min={0.1} max={2} step={0.1} value={velocidad} onChange={(e) => setVelocidad(Number(e.target.value))} className="flex-1" style={{ accentColor: COLOR }} />
            <span className="w-24 text-end font-mono">{factor < 1 ? t('taller.lenta', 'Cámara lenta ×{n}', { n: factor.toFixed(factor < 0.1 ? 3 : 2) }) : `×${factor.toFixed(1)}`}</span>
          </label>
        </div>

        <div className="space-y-3">
          {pieza ? (
            <PanelPieza
              pieza={pieza}
              textos={tx}
              datos={datosPieza(pieza, resultado, t)}
              uniendo={uniendo}
              onEditar={editar}
              onMover={mover}
              onUnir={(e) => setUniendo((u) => (u === e ? null : e))}
              onQuitar={quitar}
              enlazada={d.enlaces.some((e) => e.a === pieza.id || e.b === pieza.id)}
              onSoltar={() => cambiar((x) => ({ ...x, enlaces: x.enlaces.filter((e) => e.a !== pieza.id && e.b !== pieza.id) }))}
              onCerrar={() => setSel(null)}
            />
          ) : (
            <p className={`${TARJETA} text-xs text-white/55`}>{t('taller.sinSeleccion', 'Toca una pieza para cambiar sus dientes, su tamaño o su velocidad, moverla o unirla con cadena o banda.')}</p>
          )}
          <TablaGiros diseno={d} resultado={resultado} textos={tx} seleccion={sel} onElegir={(id) => setSel(id)} />
          <div className={`${TARJETA} space-y-2`}>
            <p className="text-xs font-bold uppercase tracking-wide text-white/50">{t('taller.mias', 'Mis máquinas')}</p>
            {!disenos.length && <p className="text-xs text-white/45">{t('taller.miasVacio', 'Aún no guardas ninguna. Lo que guardes viaja con tu cuenta a tus otros dispositivos.')}</p>}
            {disenos.map((x) => (
              <div key={x.id} className={`flex items-center gap-2 rounded-lg px-2 py-1 ${x.id === d.id ? 'bg-white/10' : ''}`}>
                <button type="button" onClick={() => void cargar(structuredClone(x))} className="min-w-0 flex-1 truncate text-start text-sm hover:underline">
                  {x.nombre}
                </button>
                <span className="text-[11px] text-white/40">{t('taller.nPiezas', '{n} piezas', { n: x.piezas.length })}</span>
                <button type="button" onClick={() => void borrarlo(x)} aria-label={t('taller.borrar', 'Borrar')} className="text-white/40 hover:text-red-400">
                  <Icono nombre="basura" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** La meta del reto encima del tablero: qué hay que lograr, cómo vas y, al lograrlo, qué enseña. */
function PanelReto({
  id,
  textos,
  medida,
  logrado,
  yaSuperado,
  onReiniciar,
  onSiguiente,
  onSalir,
}: {
  id: RetoId
  textos: ReturnType<typeof useTextosTaller>
  medida?: string
  logrado: boolean
  yaSuperado: boolean
  onReiniciar: () => void
  onSiguiente: () => void
  onSalir: () => void
}) {
  const t = useT()
  const [pista, setPista] = useState(false)
  const tx = textos.retos[id]
  return (
    <div className={`${TARJETA} space-y-2 ${logrado ? 'ring-2 ring-emerald-400/70' : ''}`}>
      <div className="flex flex-wrap items-start gap-2">
        <Icono nombre={logrado ? 'trofeo' : 'objetivo'} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">
            {t('taller.retos.reto', 'Reto')}: {tx.titulo}
            {yaSuperado && !logrado && <span className="ms-2 text-xs font-normal text-emerald-300">{t('taller.retos.superado', 'Superado')}</span>}
          </p>
          <p className="text-xs text-white/75">{tx.objetivo}</p>
        </div>
        {medida && (
          <span className={`rounded-full px-2 py-0.5 font-mono text-xs ${logrado ? 'bg-emerald-500/20 text-emerald-200' : 'bg-white/10 text-white/80'}`}>
            {t('taller.retos.ahora', 'Ahora: {medida}', { medida })}
          </span>
        )}
      </div>
      {logrado ? (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-emerald-300">{t('taller.retos.logrado', '¡Reto superado! 🎉')}</p>
          <p className="text-xs text-white/75">{tx.aprendiste}</p>
        </div>
      ) : (
        pista && <p className="text-xs text-amber-200/90">{tx.pista}</p>
      )}
      <div className="flex flex-wrap gap-1.5">
        {logrado ? (
          <BotonPrimario pequeno app={COLOR} onClick={onSiguiente}>
            <Icono nombre="siguiente" /> {t('taller.retos.siguiente', 'Siguiente reto')}
          </BotonPrimario>
        ) : (
          <BotonSecundario pequeno onClick={() => setPista((v) => !v)}>
            <Icono nombre="foco" /> {pista ? t('taller.retos.ocultarPista', 'Ocultar pista') : t('taller.retos.pista', 'Ver una pista')}
          </BotonSecundario>
        )}
        <BotonSecundario pequeno onClick={onReiniciar}>
          <Icono nombre="volver" /> {t('taller.retos.reiniciar', 'Empezar de nuevo')}
        </BotonSecundario>
        <BotonSecundario pequeno onClick={onSalir}>
          <Icono nombre="cerrar" /> {t('taller.retos.salir', 'Dejar el reto')}
        </BotonSecundario>
      </div>
    </div>
  )
}

function Paso({ etiqueta, valor, onMenos, onMas }: { etiqueta: string; valor: string; onMenos: () => void; onMas: () => void }) {
  const t = useT()
  return (
    <div className="flex items-center justify-between gap-2 text-xs">
      <span className="text-white/65">{etiqueta}</span>
      <span className="flex items-center gap-1">
        <BotonSecundario pequeno onClick={onMenos} aria-label={t('taller.menos', 'Menos')}>
          −
        </BotonSecundario>
        <span className="w-16 text-center font-mono text-white">{valor}</span>
        <BotonSecundario pequeno onClick={onMas} aria-label={t('taller.mas', 'Más')}>
          +
        </BotonSecundario>
      </span>
    </div>
  )
}

function PanelPieza({
  pieza: p,
  textos,
  datos,
  uniendo,
  onEditar,
  onMover,
  onUnir,
  onQuitar,
  enlazada,
  onSoltar,
  onCerrar,
}: {
  pieza: Pieza
  textos: ReturnType<typeof useTextosTaller>
  datos: string[]
  uniendo: TipoEnlace | null
  onEditar: (c: Partial<Pieza>) => void
  onMover: (dx: number, dy: number) => void
  onUnir: (e: TipoEnlace) => void
  onQuitar: () => void
  enlazada: boolean
  onSoltar: () => void
  onCerrar: () => void
}) {
  const t = useT()
  const conDientes = p.tipo === 'engranaje' || p.tipo === 'catarina'
  const conRadio = ['polea', 'rueda', 'manivela', 'piston', 'leva', 'helice'].includes(p.tipo)
  return (
    <div className={`${TARJETA} space-y-2.5`}>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">{textos.piezas[p.tipo][0]}</p>
          <p className="text-xs text-white/60">{textos.piezas[p.tipo][1]}</p>
        </div>
        <button type="button" onClick={onCerrar} aria-label={t('taller.cerrar', 'Cerrar')} className="text-white/50 hover:text-white">
          <Icono nombre="cerrar" />
        </button>
      </div>
      {!!datos.length && <p className="font-mono text-xs text-white/85">{datos.join(' · ')}</p>}

      {conDientes && (
        <Paso
          etiqueta={t('taller.dientes', 'Dientes')}
          valor={String(p.dientes)}
          onMenos={() => onEditar({ dientes: Math.max(DIENTES_MIN, (p.dientes ?? 16) - 1) })}
          onMas={() => onEditar({ dientes: Math.min(DIENTES_MAX, (p.dientes ?? 16) + 1) })}
        />
      )}
      {conRadio && (
        <Paso
          etiqueta={t('taller.radio', 'Radio')}
          valor={`${Math.round((p.radio ?? 1) * 10)} cm`}
          onMenos={() => onEditar({ radio: Math.max(RADIO_MIN, redondo((p.radio ?? 1) - 0.1)) })}
          onMas={() => onEditar({ radio: Math.min(RADIO_MAX, redondo((p.radio ?? 1) + 0.1)) })}
        />
      )}
      {esMotriz(p) && (
        <>
          <label className="block text-xs">
            <span className="flex justify-between text-white/65">
              <span>{t('taller.rpm', 'Vueltas por minuto')}</span>
              <span className="font-mono text-white">{p.rpm} rpm</span>
            </span>
            <input
              type="range"
              min={1}
              max={p.tipo === 'motor' ? 3000 : 120}
              step={1}
              value={p.rpm ?? 60}
              onChange={(e) => onEditar({ rpm: Number(e.target.value) })}
              className="w-full"
              style={{ accentColor: COLOR }}
            />
          </label>
          <BotonSecundario pequeno onClick={() => onEditar({ sentido: (p.sentido ?? 1) === 1 ? -1 : 1 })}>
            <Icono nombre={(p.sentido ?? 1) === 1 ? 'rotar-izq' : 'rotar-der'} />{' '}
            {(p.sentido ?? 1) === 1 ? t('taller.antihorario', 'antihorario') : t('taller.horario', 'horario')}
          </BotonSecundario>
        </>
      )}
      {p.tipo !== 'barra' && (
        <Paso
          etiqueta={t('taller.capa', 'Capa en el eje')}
          valor={String(p.capa)}
          onMenos={() => onEditar({ capa: Math.max(0, p.capa - 1) })}
          onMas={() => onEditar({ capa: Math.min(CAPAS - 1, p.capa + 1) })}
        />
      )}

      <div className="flex items-center justify-between text-xs">
        <span className="text-white/65">{p.tipo === 'barra' ? t('taller.moverBarra', 'Mover') : t('taller.moverEje', 'Mover (con su eje)')}</span>
        <span className="grid grid-cols-4 gap-1">
          <BotonSecundario pequeno onClick={() => onMover(-PASO, 0)} aria-label={t('taller.izq', 'Izquierda')}>
            <Icono nombre="izquierda" />
          </BotonSecundario>
          <BotonSecundario pequeno onClick={() => onMover(0, PASO)} aria-label={t('taller.arriba', 'Arriba')}>
            <Icono nombre="subir" />
          </BotonSecundario>
          <BotonSecundario pequeno onClick={() => onMover(0, -PASO)} aria-label={t('taller.abajo', 'Abajo')}>
            <Icono nombre="bajar" />
          </BotonSecundario>
          <BotonSecundario pequeno onClick={() => onMover(PASO, 0)} aria-label={t('taller.der', 'Derecha')}>
            <Icono nombre="derecha" />
          </BotonSecundario>
        </span>
      </div>

      {!!enlacesDe(p.tipo).length && (
        <div className="flex flex-wrap gap-1.5">
          {enlacesDe(p.tipo).map((e) => (
            <BotonSecundario key={e} pequeno onClick={() => onUnir(e)} className={uniendo === e ? 'ring-2 ring-amber-300' : ''} title={textos.enlaces[e][1]}>
              <Icono nombre="vincular" /> {t('taller.unirCon', 'Unir con: {enlace}', { enlace: textos.enlaces[e][0] })}
            </BotonSecundario>
          ))}
          {enlazada && (
            <BotonSecundario pequeno onClick={onSoltar}>
              <Icono nombre="cortar" /> {t('taller.soltar', 'Quitar sus uniones')}
            </BotonSecundario>
          )}
        </div>
      )}
      <BotonPeligro pequeno onClick={onQuitar}>
        <Icono nombre="basura" /> {t('taller.quitar', 'Quitar pieza')}
      </BotonPeligro>
    </div>
  )
}

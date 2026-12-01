import type { MantenimientoCasa, TrabajoCasa } from '../../core/data/db'
import { useT } from '../../core/i18n/useT'
import { vivo } from '../../core/ui/estilos'
import { Icono } from '../../core/ui/iconos/Icono'
import type { NombreIcono } from '../../core/ui/iconos/catalogo'
import { diasHasta, dinero, hoyISO, textoRestante } from '../garage/fecha'
import { COLOR, getArea } from './constantes'
import { colorUrgencia } from './PreventivoTab'
import { BotonPrimario, TARJETA } from './ui'

export type DestinoResumen = 'trabajos' | 'preventivo' | 'nuevoTrabajo' | 'nuevoPreventivo'

function Estadistica({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  return (
    <div className={`${TARJETA} p-3 text-center`}>
      <p className="truncate text-xl font-black texto-vivo" style={vivo(COLOR)}>
        {valor}
      </p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-white/45">{etiqueta}</p>
    </div>
  )
}

interface Alerta {
  clave: string
  icono: NombreIcono
  titulo: string
  detalle: string
  color: string
  destino: DestinoResumen
}

function FilaAlerta({ alerta, onIr }: { alerta: Alerta; onIr: (d: DestinoResumen) => void }) {
  return (
    <button
      type="button"
      onClick={() => onIr(alerta.destino)}
      className="group flex w-full items-center gap-3 rounded-xl bg-black/20 px-3 py-2 text-start transition hover:bg-black/30"
    >
      <span className="h-8 w-1 shrink-0 rounded-full" style={{ background: alerta.color }} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">
          <Icono nombre={alerta.icono} /> {alerta.titulo}
        </span>
        <span className="block truncate text-xs text-white/50">{alerta.detalle}</span>
      </span>
      <span className="shrink-0 text-white/25 transition group-hover:text-white/60">
        <Icono nombre="siguiente" />
      </span>
    </button>
  )
}

export function ResumenTab({
  trabajos,
  mants,
  onIr,
}: {
  trabajos: TrabajoCasa[]
  mants: MantenimientoCasa[]
  onIr: (d: DestinoResumen) => void
}) {
  const t = useT()
  const año = hoyISO().slice(0, 4)
  const pendientes = trabajos.filter((x) => x.estado !== 'hecho')
  const activos = mants.filter((m) => m.activo)
  const gastado = trabajos
    .filter((x) => x.estado === 'hecho' && x.fechaHecho?.startsWith(año))
    .reduce((s, x) => s + (x.costo ?? 0), 0)

  const area = (id: TrabajoCasa['area']) => t(`mant.area.${id}`, getArea(id).label)

  // Urge: las reparaciones urgentes y el preventivo vencido. En puerta: el
  // resto de lo pendiente y el preventivo del próximo mes.
  const urgentes: Alerta[] = [
    ...pendientes
      .filter((x) => x.prioridad === 'urgente')
      .map((x) => ({
        clave: x.trabajoId,
        icono: getArea(x.area).icono,
        titulo: x.titulo,
        detalle: [area(x.area), x.ubicacion].filter(Boolean).join(' · '),
        color: '#f87171',
        destino: 'trabajos' as const,
      })),
    ...activos
      .filter((m) => diasHasta(m.fecha) < 0)
      .map((m) => ({
        clave: m.mantId,
        icono: getArea(m.area).icono,
        titulo: m.titulo,
        detalle: textoRestante(diasHasta(m.fecha)),
        color: '#f87171',
        destino: 'preventivo' as const,
      })),
  ]
  const proximos: Alerta[] = [
    ...activos
      .filter((m) => {
        const d = diasHasta(m.fecha)
        return d >= 0 && d <= 30
      })
      .map((m) => ({
        clave: m.mantId,
        icono: getArea(m.area).icono,
        titulo: m.titulo,
        detalle: textoRestante(diasHasta(m.fecha)),
        color: colorUrgencia(diasHasta(m.fecha)),
        destino: 'preventivo' as const,
      })),
    ...pendientes
      .filter((x) => x.prioridad !== 'urgente')
      .map((x) => ({
        clave: x.trabajoId,
        icono: getArea(x.area).icono,
        titulo: x.titulo,
        detalle: [area(x.area), x.ubicacion].filter(Boolean).join(' · '),
        color: COLOR,
        destino: 'trabajos' as const,
      })),
  ]

  const vacio = trabajos.length === 0 && mants.length === 0

  if (vacio) {
    return (
      <div className={`${TARJETA} space-y-3 p-6 text-center`}>
        <p className="text-4xl">
          <Icono nombre="casa" />
        </p>
        <p className="text-sm font-semibold text-white/80">
          {t('mant.r.vacioTitulo', 'Tu casa, en orden')}
        </p>
        <p className="text-xs leading-relaxed text-white/45">
          {t(
            'mant.r.vacio',
            'Anota las reparaciones pendientes, programa el mantenimiento que toca cada tantos meses y ten a la mano a tus técnicos de confianza.',
          )}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <BotonPrimario onClick={() => onIr('nuevoTrabajo')}>
            <Icono nombre="herramienta" /> {t('mant.trab.anotar', 'Anotar una reparación')}
          </BotonPrimario>
          <BotonPrimario onClick={() => onIr('nuevoPreventivo')}>
            <Icono nombre="calendario" /> {t('mant.prev.nuevo', 'Programar preventivo')}
          </BotonPrimario>
        </div>
      </div>
    )
  }

  const estado: { icono: NombreIcono; color: string; titulo: string; detalle: string } =
    urgentes.length > 0
      ? {
          icono: 'alerta',
          color: '#f87171',
          titulo: t('mant.r.hero.urge', '{n} cosas urgentes', { n: String(urgentes.length) }),
          detalle: t('mant.r.hero.urgeDet', 'Atiéndelas antes de que el daño crezca.'),
        }
      : proximos.length > 0
        ? {
            icono: 'calendario',
            color: COLOR,
            titulo: t('garage.r.hero.proximo', '{n} en puerta', { n: String(proximos.length) }),
            detalle: t('mant.r.hero.proximoDet', 'Nada urgente: solo lo que viene en camino.'),
          }
        : {
            icono: 'hecho',
            color: '#34d399',
            titulo: t('garage.r.hero.alDia', 'Todo al día'),
            detalle: t('mant.r.hero.alDiaDet', 'Sin reparaciones pendientes ni preventivo cerca.'),
          }

  return (
    <div className="space-y-4">
      <section
        data-tut="mant.resumen.semaforo"
        className="flex items-center gap-3 rounded-2xl border p-4"
        style={{ background: `${estado.color}14`, borderColor: `${estado.color}38` }}
      >
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-xl"
          style={{ background: `${estado.color}26` }}
        >
          <span className="texto-vivo" style={vivo(estado.color)}>
            <Icono nombre={estado.icono} />
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-base font-black texto-vivo" style={vivo(estado.color)}>
            {estado.titulo}
          </p>
          <p className="text-xs text-white/55">{estado.detalle}</p>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-2">
        <Estadistica valor={String(pendientes.length)} etiqueta={t('mant.r.pendientes', 'Por arreglar')} />
        <Estadistica valor={String(activos.length)} etiqueta={t('mant.r.preventivos', 'Preventivos')} />
        <Estadistica valor={dinero(gastado)} etiqueta={t('garage.r.gasto', `Gasto ${año}`, { año })} />
      </div>

      {urgentes.length > 0 && (
        <section className="space-y-2 rounded-2xl border border-red-500/35 bg-red-500/10 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-red-400">
            <Icono nombre="alerta" /> {t('mant.r.urgente', 'Urgente')}
          </p>
          {urgentes.map((a) => (
            <FilaAlerta key={a.clave} alerta={a} onIr={onIr} />
          ))}
        </section>
      )}

      {proximos.length > 0 && (
        <section className={`${TARJETA} space-y-2 p-3`}>
          <p className="text-xs font-bold uppercase tracking-wide text-white/50">
            <Icono nombre="calendario" /> {t('mant.r.enPuerta', 'Pendiente y próximo')}
          </p>
          {proximos.map((a) => (
            <FilaAlerta key={a.clave} alerta={a} onIr={onIr} />
          ))}
        </section>
      )}
    </div>
  )
}

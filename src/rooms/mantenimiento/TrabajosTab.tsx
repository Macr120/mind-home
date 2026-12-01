import { useState } from 'react'
import type { TecnicoCasa, TrabajoCasa } from '../../core/data/db'
import { trabajosCasaRepo } from '../../core/data/repository'
import { useT } from '../../core/i18n/useT'
import { Icono } from '../../core/ui/iconos/Icono'
import { dinero, formatearFecha, hoyISO } from '../garage/fecha'
import { getArea, getPrioridad } from './constantes'
import { FormularioTrabajo } from './FormularioTrabajo'
import { AccionIcono, BotonBorrar, BotonPrimario, Chip, Pastilla, TARJETA } from './ui'

const PESO_PRIORIDAD = { urgente: 0, normal: 1, baja: 2 } as const

/**
 * Reparaciones y trabajos técnicos: lo que está por hacer (lo urgente arriba) y,
 * aparte, el historial de lo terminado con su costo.
 */
export function TrabajosTab({
  trabajos,
  tecnicos,
  creandoInicial = false,
}: {
  trabajos: TrabajoCasa[]
  tecnicos: TecnicoCasa[]
  /** El resumen puede abrir la pestaña directo en el formulario. */
  creandoInicial?: boolean
}) {
  const t = useT()
  const [vista, setVista] = useState<'pendientes' | 'historial'>('pendientes')
  const [creando, setCreando] = useState(creandoInicial)
  const [editando, setEditando] = useState<TrabajoCasa | null>(null)
  const [borrando, setBorrando] = useState<string | null>(null)

  if (creando || editando) {
    return (
      <FormularioTrabajo
        tecnicos={tecnicos}
        inicial={editando ?? undefined}
        onListo={() => {
          setCreando(false)
          setEditando(null)
        }}
      />
    )
  }

  const nombreTecnico = (id?: string) => tecnicos.find((c) => c.tecnicoId === id)?.nombre
  const pendientes = trabajos
    .filter((x) => x.estado !== 'hecho')
    .sort((a, b) => PESO_PRIORIDAD[a.prioridad] - PESO_PRIORIDAD[b.prioridad] || a.creadoEn.localeCompare(b.creadoEn))
  const hechos = trabajos
    .filter((x) => x.estado === 'hecho')
    .sort((a, b) => (b.fechaHecho ?? '').localeCompare(a.fechaHecho ?? ''))
  const lista = vista === 'pendientes' ? pendientes : hechos

  const cambiarEstado = (x: TrabajoCasa, estado: TrabajoCasa['estado']) => {
    if (x.id == null) return
    void trabajosCasaRepo.update(x.id, { estado, fechaHecho: estado === 'hecho' ? hoyISO() : undefined })
  }

  return (
    <div className="space-y-3" data-tut="mant.trabajos">
      <BotonPrimario onClick={() => setCreando(true)} className="w-full">
        <Icono nombre="agregar" /> {t('mant.trab.anotar', 'Anotar una reparación')}
      </BotonPrimario>

      <div className="flex gap-1.5">
        <Pastilla activo={vista === 'pendientes'} onClick={() => setVista('pendientes')}>
          {t('mant.trab.porHacer', 'Por hacer ({n})', { n: String(pendientes.length) })}
        </Pastilla>
        <Pastilla activo={vista === 'historial'} onClick={() => setVista('historial')}>
          {t('mant.trab.historial', 'Historial ({n})', { n: String(hechos.length) })}
        </Pastilla>
      </div>

      {lista.length === 0 ? (
        <div className={`${TARJETA} space-y-1 p-6 text-center`}>
          <p className="text-3xl">
            <Icono nombre={vista === 'pendientes' ? 'hecho' : 'registros'} />
          </p>
          <p className="text-xs leading-relaxed text-white/45">
            {vista === 'pendientes'
              ? t(
                  'mant.trab.vacio',
                  'Nada por arreglar. Cuando algo falle —una fuga, un apagador, una puerta que no cierra— anótalo aquí con su prioridad y quién lo hace.',
                )
              : t('mant.trab.vacioHist', 'Aquí queda lo terminado, con su fecha y lo que costó.')}
          </p>
        </div>
      ) : (
        lista.map((x) => {
          const area = getArea(x.area)
          const prio = getPrioridad(x.prioridad)
          const tecnico = nombreTecnico(x.tecnicoId)
          const hecho = x.estado === 'hecho'
          return (
            <div key={x.trabajoId} className={`group flex gap-3 ${TARJETA} p-3`}>
              <span
                className="w-1 shrink-0 rounded-full"
                style={{ background: hecho ? 'rgb(148 163 184 / 0.45)' : prio.color }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      <Icono nombre={area.icono} /> {x.titulo}
                    </p>
                    <p className="truncate text-xs text-white/45">
                      {[
                        t(`mant.area.${area.id}`, area.label),
                        x.ubicacion,
                        hecho && x.fechaHecho ? formatearFecha(x.fechaHecho) : undefined,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {x.costo != null && x.costo > 0 && <span className="text-sm font-semibold">{dinero(x.costo)}</span>}
                    <span className="flex items-center opacity-60 transition group-hover:opacity-100">
                      {borrando !== x.trabajoId && (
                        <AccionIcono nombre="editar" titulo={t('mant.editar', 'Editar')} onClick={() => setEditando(x)} />
                      )}
                      <BotonBorrar
                        confirmando={borrando === x.trabajoId}
                        onPedir={() => setBorrando(x.trabajoId)}
                        onConfirmar={() => {
                          if (x.id != null) void trabajosCasaRepo.remove(x.id)
                          setBorrando(null)
                        }}
                        onCancelar={() => setBorrando(null)}
                      />
                    </span>
                  </div>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {!hecho && x.prioridad !== 'normal' && (
                    <Chip color={prio.color}>{t(`mant.prio.${prio.id}`, prio.label)}</Chip>
                  )}
                  {x.estado === 'en_curso' && (
                    <Chip>
                      <Icono nombre="herramienta" /> {t('mant.trab.enCurso', 'En curso')}
                    </Chip>
                  )}
                  {x.mantId && (
                    <Chip>
                      <Icono nombre="repetir" /> {t('mant.trab.preventivo', 'Preventivo')}
                    </Chip>
                  )}
                  {tecnico && (
                    <Chip>
                      <Icono nombre="persona" /> {tecnico}
                    </Chip>
                  )}
                  {!hecho && (
                    <span className="ms-auto flex gap-1.5">
                      {x.estado === 'pendiente' && (
                        <button
                          type="button"
                          onClick={() => cambiarEstado(x, 'en_curso')}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold transition hover:bg-white/10"
                        >
                          <Icono nombre="play" /> {t('mant.trab.empezar', 'Empezar')}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => cambiarEstado(x, 'hecho')}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold transition hover:bg-white/10"
                      >
                        <Icono nombre="hecho" /> {t('mant.trab.terminar', 'Listo')}
                      </button>
                    </span>
                  )}
                  {/* Lo que vino de un preventivo no se reabre: su siguiente vez ya está en el calendario. */}
                  {hecho && !x.mantId && (
                    <button
                      type="button"
                      onClick={() => cambiarEstado(x, 'pendiente')}
                      className="ms-auto inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white/60 transition hover:bg-white/10"
                    >
                      <Icono nombre="deshacer" /> {t('mant.trab.reabrir', 'Reabrir')}
                    </button>
                  )}
                </div>

                {x.nota && <p className="mt-1 text-xs text-white/45">{x.nota}</p>}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

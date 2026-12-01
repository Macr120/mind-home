import { useState } from 'react'
import type { MantenimientoCasa, TecnicoCasa } from '../../core/data/db'
import { useT } from '../../core/i18n/useT'
import { vivo } from '../../core/ui/estilos'
import { Icono } from '../../core/ui/iconos/Icono'
import { diasHasta, dinero, formatearFecha, textoRestante } from '../garage/fecha'
import { borrarMant, completarMant } from './acciones'
import { COLOR, PERIODICIDADES, SUGERIDOS, getArea } from './constantes'
import { FormularioMant, type BorradorMant } from './FormularioMant'
import { AccionIcono, BotonBorrar, BotonPrimario, Cabecera, Chip, TARJETA } from './ui'

/** Vencido en rojo, en el próximo mes con el color del cuarto, lo demás neutro. */
export function colorUrgencia(dias: number): string {
  if (dias < 0) return '#f87171'
  if (dias <= 30) return COLOR
  return '#94a3b8'
}

/**
 * Mantenimiento preventivo: lo que toca cada tantos meses, en el calendario y
 * con aviso. Abajo, las tareas típicas de una casa para darlas de alta rápido.
 */
export function PreventivoTab({
  mants,
  tecnicos,
  creandoInicial = false,
}: {
  mants: MantenimientoCasa[]
  tecnicos: TecnicoCasa[]
  creandoInicial?: boolean
}) {
  const t = useT()
  const [creando, setCreando] = useState(creandoInicial)
  const [borrador, setBorrador] = useState<BorradorMant | undefined>()
  const [editando, setEditando] = useState<MantenimientoCasa | null>(null)
  const [borrando, setBorrando] = useState<string | null>(null)

  if (creando || editando) {
    return (
      <FormularioMant
        tecnicos={tecnicos}
        inicial={editando ?? undefined}
        borrador={borrador}
        onListo={() => {
          setCreando(false)
          setEditando(null)
          setBorrador(undefined)
        }}
      />
    )
  }

  const activos = mants.filter((m) => m.activo).sort((a, b) => a.fecha.localeCompare(b.fecha))
  const nombreTecnico = (id?: string) => tecnicos.find((c) => c.tecnicoId === id)?.nombre
  // Una sugerencia desaparece en cuanto hay un preventivo activo con su nombre.
  const titulos = new Set(activos.map((m) => m.titulo.trim().toLowerCase()))
  const sugeridos = SUGERIDOS.map((s) => ({ ...s, titulo: t(`mant.sug.${s.clave}`, s.titulo) })).filter(
    (s) => !titulos.has(s.titulo.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <section className="space-y-2" data-tut="mant.preventivo">
        <Cabecera icono="calendario" titulo={t('mant.prev.seccion', 'Mantenimiento preventivo')}>
          <BotonPrimario onClick={() => setCreando(true)} pequeno>
            <Icono nombre="agregar" /> {t('garage.tram.programar', 'Programar')}
          </BotonPrimario>
        </Cabecera>

        {activos.length === 0 ? (
          <p className={`${TARJETA} p-4 text-center text-xs leading-relaxed text-white/45`}>
            {t(
              'mant.prev.vacio',
              'Lo que se revisa cada tantos meses se olvida: el tinaco, el gas, los detectores de humo. Prográmalo y te avisamos en el calendario.',
            )}
          </p>
        ) : (
          activos.map((m) => {
            const area = getArea(m.area)
            const dias = diasHasta(m.fecha)
            const color = colorUrgencia(dias)
            const tecnico = nombreTecnico(m.tecnicoId)
            const periodo = PERIODICIDADES.find((p) => p.meses === (m.cadaMeses ?? 0))
            return (
              <div key={m.mantId} className={`group flex gap-3 ${TARJETA} p-3`}>
                <span className="w-1 shrink-0 rounded-full" style={{ background: color }} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        <Icono nombre={area.icono} /> {m.titulo}
                      </p>
                      <p className="text-xs texto-vivo" style={vivo(color)}>
                        {formatearFecha(m.fecha)} · {textoRestante(dias)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {m.costo != null && m.costo > 0 && <span className="text-sm font-semibold">{dinero(m.costo)}</span>}
                      <span className="flex items-center opacity-60 transition group-hover:opacity-100">
                        {borrando !== m.mantId && (
                          <AccionIcono nombre="editar" titulo={t('mant.editar', 'Editar')} onClick={() => setEditando(m)} />
                        )}
                        <BotonBorrar
                          confirmando={borrando === m.mantId}
                          onPedir={() => setBorrando(m.mantId)}
                          onConfirmar={() => {
                            void borrarMant(m)
                            setBorrando(null)
                          }}
                          onCancelar={() => setBorrando(null)}
                        />
                      </span>
                    </div>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    {periodo && (
                      <Chip>
                        <Icono nombre="repetir" /> {t(`garage.tramCada.${periodo.meses}`, periodo.label)}
                      </Chip>
                    )}
                    {!!m.avisoDias && (
                      <Chip>
                        <Icono nombre="alarma" /> {t('garage.tram.avisoPrevio', '{n} días antes', { n: String(m.avisoDias) })}
                      </Chip>
                    )}
                    {tecnico && (
                      <Chip>
                        <Icono nombre="persona" /> {tecnico}
                      </Chip>
                    )}
                    <button
                      type="button"
                      onClick={() => void completarMant(m)}
                      title={t('mant.prev.hechoAyuda', 'Lo guarda en el historial y lo pasa a la siguiente vez')}
                      className="ms-auto inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold transition hover:bg-white/10"
                    >
                      <Icono nombre="hecho" /> {t('garage.tram.hecho', 'Ya lo hice')}
                    </button>
                  </div>

                  {m.nota && <p className="mt-1 text-xs text-white/45">{m.nota}</p>}
                </div>
              </div>
            )
          })
        )}
      </section>

      {sugeridos.length > 0 && (
        <section className="space-y-2" data-tut="mant.sugeridos">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-white/40">
            {t('mant.prev.sugeridos', 'Lo que toda casa necesita')}
          </p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {sugeridos.map((s) => (
              <button
                key={s.clave}
                type="button"
                onClick={() => {
                  setBorrador({ titulo: s.titulo, area: s.area, cadaMeses: s.cadaMeses })
                  setCreando(true)
                }}
                className="flex items-center gap-2 rounded-xl bg-black/20 px-3 py-2 text-start transition hover:bg-black/30"
              >
                <Icono nombre={getArea(s.area).icono} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold">{s.titulo}</span>
                  <span className="block text-[11px] text-white/40">
                    {t(`garage.tramCada.${s.cadaMeses}`, PERIODICIDADES.find((p) => p.meses === s.cadaMeses)?.label ?? '')}
                  </span>
                </span>
                <span className="text-white/30">
                  <Icono nombre="agregar" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

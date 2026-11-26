import { useState } from 'react'
import type { ProgresoLeccion } from '../../../core/data/db'
import { estadoLeccion, type EstadoLeccion } from '../../../core/aprendizaje/progreso'
import type { Ruta } from '../../../core/aprendizaje/tipos'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import type { NombreIcono } from '../../../core/ui/iconos/catalogo'
import { BotonPrimario, TARJETA } from '../ui'

const ICONO_ESTADO: Record<EstadoLeccion, NombreIcono> = {
  nueva: 'objetivo',
  empezada: 'progreso',
  aprobada: 'confirmar',
  dominada: 'estrella',
}

/**
 * El mapa de una ruta: unidades plegables con sus lecciones. Todo está
 * abierto; solo se marca la SIGUIENTE sugerida (la primera sin aprobar, en el
 * orden de la ruta) y lo que ya se aprobó o domina.
 */
export function RutaAprender({
  ruta,
  progreso,
  tituloUnidad,
  tituloLeccion,
  color,
  vencidas,
  onRepaso,
  onAbrir,
  onGuia,
}: {
  ruta: Ruta
  progreso: Map<string, ProgresoLeccion>
  tituloUnidad: (id: string) => string
  tituloLeccion: (id: string) => string
  color: string
  /** Lecciones que tocan repaso hoy. */
  vencidas: number
  onRepaso: () => void
  onAbrir: (leccionId: string) => void
  /** Abrir la guía de una unidad (solo si el cuarto las tiene). */
  onGuia?: (unidadId: string) => void
}) {
  const t = useT()
  const todas = ruta.unidades.flatMap((u) => u.lecciones)
  const aprobadas = todas.filter((l) => progreso.get(l.id)?.completadaEn).length
  const siguiente = todas.find((l) => !progreso.get(l.id)?.completadaEn)?.id
  const unidadSiguiente = ruta.unidades.find((u) => u.lecciones.some((l) => l.id === siguiente))?.id
  const [abiertas, setAbiertas] = useState<Set<string>>(() => new Set(unidadSiguiente ? [unidadSiguiente] : []))
  const alternar = (id: string) =>
    setAbiertas((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <div className="space-y-3">
      <div className={`${TARJETA} space-y-3`} data-tut="aprender.ruta.avance">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold">{t('aprender.ruta.avance', 'Tu avance')}</div>
            <div className="text-xs text-white/50">
              {t('aprender.ruta.aprobadas', '{n} de {total} lecciones aprobadas', {
                n: aprobadas,
                total: todas.length,
              })}
            </div>
          </div>
          {siguiente && (
            <BotonPrimario color={color} pequeno onClick={() => onAbrir(siguiente)}>
              <Icono nombre="siguiente" /> {t('aprender.ruta.continuar', 'Continuar')}
            </BotonPrimario>
          )}
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${todas.length ? (aprobadas / todas.length) * 100 : 0}%`, background: color }}
          />
        </div>
        {vencidas > 0 && (
          <button
            type="button"
            onClick={onRepaso}
            className="flex w-full items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-start text-sm transition hover:bg-white/10"
          >
            <Icono nombre="repetir" />
            <span className="min-w-0 flex-1">{t('aprender.ruta.repaso', 'Repaso de hoy')}</span>
            <span className="rounded-full px-2 text-xs font-semibold" style={{ background: color }}>
              {vencidas}
            </span>
          </button>
        )}
      </div>

      {ruta.unidades.map((u, iu) => {
        const hechas = u.lecciones.filter((l) => progreso.get(l.id)?.completadaEn).length
        const abierta = abiertas.has(u.id)
        return (
          <div
            key={u.id}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
            data-tut={iu === 0 ? 'aprender.ruta.unidad' : undefined}
          >
            <button
              type="button"
              onClick={() => alternar(u.id)}
              aria-expanded={abierta}
              className="flex w-full items-center gap-3 px-3 py-2.5 text-start transition hover:bg-white/10"
            >
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${hechas === u.lecciones.length ? '' : 'bg-white/10'}`}
                style={hechas === u.lecciones.length ? { background: color } : undefined}
              >
                {iu + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{tituloUnidad(u.id)}</span>
                <span className="block text-xs text-white/50">
                  {t('aprender.ruta.deUnidad', '{n}/{total} lecciones', { n: hechas, total: u.lecciones.length })}
                </span>
              </span>
              <Icono nombre={abierta ? 'subir' : 'bajar'} />
            </button>
            {abierta && (
              <ul className="border-t border-white/10">
                {onGuia && (
                  <li>
                    <button
                      type="button"
                      onClick={() => onGuia(u.id)}
                      className="flex w-full items-center gap-3 px-3 py-2 text-start text-sm text-white/70 transition hover:bg-white/10"
                    >
                      <span className="grid size-6 shrink-0 place-items-center">
                        <Icono nombre="libro" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">{t('aprender.guia.boton', 'Guía de la unidad')}</span>
                    </button>
                  </li>
                )}
                {u.lecciones.map((l) => {
                  const estado = estadoLeccion(progreso.get(l.id))
                  const esSiguiente = l.id === siguiente
                  return (
                    <li key={l.id}>
                      <button
                        type="button"
                        onClick={() => onAbrir(l.id)}
                        className="flex w-full items-center gap-3 px-3 py-2 text-start text-sm transition hover:bg-white/10"
                      >
                        <span
                          className="grid size-6 shrink-0 place-items-center rounded-full text-xs"
                          style={{
                            background: estado === 'aprobada' || estado === 'dominada' ? color : 'transparent',
                            border: `1px solid ${estado === 'nueva' ? 'color-mix(in srgb, var(--ui-ink) 25%, transparent)' : color}`,
                          }}
                        >
                          <Icono nombre={ICONO_ESTADO[estado]} />
                        </span>
                        <span className="min-w-0 flex-1 truncate">{tituloLeccion(l.id)}</span>
                        {esSiguiente && (
                          <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: color }}>
                            {t('aprender.ruta.siguiente', 'Siguiente')}
                          </span>
                        )}
                        {estado === 'dominada' && (
                          <span className="shrink-0 text-[11px] text-white/50">{t('aprender.estado.dominada', 'Dominada')}</span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

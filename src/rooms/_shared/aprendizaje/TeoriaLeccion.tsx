import type { ReactNode } from 'react'
import type { ProgresoLeccion } from '../../../core/data/db'
import { estadoLeccion } from '../../../core/aprendizaje/progreso'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPrimario, BotonSecundario, TARJETA } from '../ui'
import { TextoConFormulas } from './TextoConFormulas'
import type { ContenidoLeccion, PintaTex } from './tipos'

/**
 * La lección antes de practicar: teoría corta, la fórmula clave y un ejemplo
 * resuelto paso a paso. Practicar es el botón principal; la herramienta real
 * del cuarto queda a un toque.
 */
export function TeoriaLeccion({
  contenido,
  progreso,
  Tex,
  color,
  onVolver,
  onPracticar,
  onHerramienta,
  children,
}: {
  contenido: ContenidoLeccion
  progreso?: ProgresoLeccion
  Tex: PintaTex
  color: string
  onVolver: () => void
  onPracticar: () => void
  /** Abrir la herramienta del cuarto donde se usa esto. */
  onHerramienta?: () => void
  /** Lo propio del cuarto entre el ejemplo y los botones (la guía de dibujo de Arte). */
  children?: ReactNode
}) {
  const t = useT()
  const estado = estadoLeccion(progreso)
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onVolver}
          aria-label={t('aprender.volver', 'Volver a la ruta')}
          title={t('aprender.volver', 'Volver a la ruta')}
          className="grid size-8 place-items-center rounded-lg text-white/70 transition hover:bg-white/10"
        >
          <Icono nombre="volver" />
        </button>
        <h2 className="min-w-0 flex-1 truncate text-base font-semibold">{contenido.titulo}</h2>
        {estado !== 'nueva' && (
          <span className="shrink-0 text-xs text-white/50">
            {progreso?.mejorPuntaje
              ? t('aprender.mejor', 'Mejor: {n} pts', { n: progreso.mejorPuntaje })
              : t(`aprender.estado.${estado}`, estado === 'empezada' ? 'Empezada' : 'Aprobada')}
          </span>
        )}
      </div>

      <div className={`${TARJETA} space-y-3 text-sm leading-relaxed text-white/85`}>
        {contenido.teoria.map((p, i) => (
          <p key={i}>
            <TextoConFormulas texto={p} Tex={Tex} />
          </p>
        ))}
        {contenido.formula && (
          <div className="overflow-x-auto rounded-lg bg-black/25 px-3 py-3 text-center">
            <Tex tex={contenido.formula} bloque />
          </div>
        )}
      </div>

      {contenido.ejemplo && (
        <div className={`${TARJETA} space-y-2 text-sm`}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/50">
            <Icono nombre="cuaderno" /> {t('aprender.ejemplo', 'Ejemplo resuelto')}
          </div>
          <p className="text-white/85">
            <TextoConFormulas texto={contenido.ejemplo.enunciado} Tex={Tex} />
          </p>
          {contenido.ejemplo.tex && (
            <div className="overflow-x-auto text-center">
              <Tex tex={contenido.ejemplo.tex} bloque />
            </div>
          )}
          <ol className="space-y-1.5 border-s-2 ps-3" style={{ borderColor: color }}>
            {contenido.ejemplo.pasos.map((p, i) => (
              <li key={i} className="text-white/75">
                {p.texto && <TextoConFormulas texto={p.texto} Tex={Tex} />}
                {p.tex && (
                  <div className="overflow-x-auto">
                    <Tex tex={p.tex} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {children}

      <div className="flex flex-wrap gap-2">
        <BotonPrimario color={color} onClick={onPracticar}>
          <Icono nombre="objetivo" /> {t('aprender.practicar', 'Practicar')}
        </BotonPrimario>
        {onHerramienta && (
          <BotonSecundario onClick={onHerramienta}>
            <Icono nombre="herramienta" /> {t('aprender.herramienta', 'Probar en la herramienta')}
          </BotonSecundario>
        )}
      </div>
    </div>
  )
}

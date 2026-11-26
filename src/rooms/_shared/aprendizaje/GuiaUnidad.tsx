import type { ReactNode } from 'react'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import type { NombreIcono } from '../../../core/ui/iconos/catalogo'
import { BotonPrimario, TARJETA } from '../ui'
import { TextoConFormulas } from './TextoConFormulas'
import type { GuiaUnidad as Guia, PintaTex } from './tipos'

/**
 * La guía de una unidad: de qué va, sus fórmulas clave (las de sus lecciones,
 * juntas como un formulario), los errores más comunes y cómo estudiarla.
 */
export function GuiaUnidad({
  titulo,
  guia,
  lecciones,
  Tex,
  color,
  onVolver,
  onAbrir,
}: {
  titulo: string
  guia: Guia
  lecciones: { id: string; titulo: string; formula?: string }[]
  Tex: PintaTex
  color: string
  onVolver: () => void
  onAbrir: (leccionId: string) => void
}) {
  const t = useT()
  const formulas = lecciones.filter((l) => l.formula)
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
        <h2 className="min-w-0 flex-1 truncate text-base font-semibold">{titulo}</h2>
      </div>

      <div className={`${TARJETA} text-sm leading-relaxed text-white/85`}>
        <TextoConFormulas texto={guia.intro} Tex={Tex} />
      </div>

      {formulas.length > 0 && (
        <Seccion icono="cuaderno" titulo={t('aprender.guia.formulas', 'Fórmulas clave')}>
          <ul className="space-y-2">
            {formulas.map((l) => (
              <li key={l.id} className="rounded-lg bg-black/25 px-3 py-2">
                <div className="text-xs text-white/50">{l.titulo}</div>
                <div className="overflow-x-auto text-center">
                  <Tex tex={l.formula!} bloque />
                </div>
              </li>
            ))}
          </ul>
        </Seccion>
      )}

      <Seccion icono="alerta" titulo={t('aprender.guia.errores', 'Errores comunes')}>
        <ul className="list-disc space-y-1.5 ps-5 text-white/80">
          {guia.errores.map((e, i) => (
            <li key={i}>
              <TextoConFormulas texto={e} Tex={Tex} />
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion icono="foco" titulo={t('aprender.guia.consejo', 'Cómo estudiarla')}>
        <p className="text-white/80">
          <TextoConFormulas texto={guia.consejo} Tex={Tex} />
        </p>
      </Seccion>

      <Seccion icono="lista" titulo={t('aprender.guia.lecciones', 'Lecciones')}>
        <ol className="space-y-1">
          {lecciones.map((l, i) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => onAbrir(l.id)}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-start text-white/85 transition hover:bg-white/10"
              >
                <span className="w-5 shrink-0 text-end text-xs text-white/50">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{l.titulo}</span>
                <Icono nombre="siguiente" />
              </button>
            </li>
          ))}
        </ol>
      </Seccion>

      {lecciones[0] && (
        <BotonPrimario color={color} onClick={() => onAbrir(lecciones[0].id)}>
          <Icono nombre="objetivo" /> {t('aprender.guia.empezar', 'Empezar la unidad')}
        </BotonPrimario>
      )}
    </div>
  )
}

function Seccion({ icono, titulo, children }: { icono: NombreIcono; titulo: string; children: ReactNode }) {
  return (
    <div className={`${TARJETA} space-y-2 text-sm`}>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/50">
        <Icono nombre={icono} /> {titulo}
      </div>
      {children}
    </div>
  )
}

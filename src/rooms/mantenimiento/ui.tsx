import type { ReactNode } from 'react'
import type { AreaCasa } from '../../core/data/db'
import { useT } from '../../core/i18n/useT'
import { vivo } from '../../core/ui/estilos'
import { Icono } from '../../core/ui/iconos/Icono'
import { AREAS, COLOR } from './constantes'
import { TINTA_CTA } from '../garage/ui'

// El lenguaje visual es el del garaje (formularios, tarjetas, botones con tinta
// oscura sobre el color claro del cuarto): mismo kit, sin copiarlo.
export {
  AccionIcono,
  BotonBorrar,
  BotonPrimario,
  Cabecera,
  Campo,
  Chip,
  Formulario,
  INPUT,
  TARJETA,
  TINTA_CTA,
  Tile,
} from '../garage/ui'

/** Pastilla seleccionable con el color del cuarto. */
export function Pastilla({
  activo,
  onClick,
  children,
}: {
  activo: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-2.5 py-1 text-[11px] font-semibold transition hover:brightness-125"
      style={
        activo
          ? { background: COLOR, color: TINTA_CTA }
          : {
              background: `color-mix(in srgb, ${COLOR} 10%, transparent)`,
              boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${COLOR} 20%, transparent)`,
            }
      }
    >
      <span className={activo ? '' : 'texto-vivo'} style={activo ? undefined : vivo(COLOR)}>
        {children}
      </span>
    </button>
  )
}

/** Las especialidades como pastillas: son muchas, pero se reconocen por el icono. */
export function SelectorArea({ valor, onCambio }: { valor: AreaCasa; onCambio: (a: AreaCasa) => void }) {
  const t = useT()
  return (
    <div className="flex flex-wrap gap-1.5">
      {AREAS.map((a) => (
        <Pastilla key={a.id} activo={a.id === valor} onClick={() => onCambio(a.id)}>
          <Icono nombre={a.icono} /> {t(`mant.area.${a.id}`, a.label)}
        </Pastilla>
      ))}
    </div>
  )
}

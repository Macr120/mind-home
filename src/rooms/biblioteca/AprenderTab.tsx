import { useState, type ComponentType } from 'react'
import { useT } from '../../core/i18n/useT'
import { Icono } from '../../core/ui/iconos/Icono'
import { PestanaAprender } from '../_shared/aprendizaje/PestanaAprender'
import { GEN_PSICOLOGIA } from './aprender/psicologia/generadores'
import { useContenidoPsicologia } from './aprender/psicologia/contenidoI18n'
import { RUTA_PSICOLOGIA } from './aprender/psicologia/ruta'
import { GEN_SALUD } from './aprender/salud/generadores'
import { useContenidoSalud } from './aprender/salud/contenidoI18n'
import { RUTA_SALUD } from './aprender/salud/ruta'
import { COLOR, getPilar } from './constantes'
import { OP_TUTOR } from './costosIA'

/** La ruta de un campo; `leccion` es la que pidió un enlace. */
type RutaCampo = ComponentType<{ leccion?: string }>

function AprenderSalud({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_SALUD}
      generadores={GEN_SALUD}
      contenido={useContenidoSalud()}
      tituloPilar={t('biblioteca.nodo.salud', 'Salud y medicina')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

function AprenderPsicologia({ leccion }: { leccion?: string }) {
  const t = useT()
  return (
    <PestanaAprender
      ruta={RUTA_PSICOLOGIA}
      generadores={GEN_PSICOLOGIA}
      contenido={useContenidoPsicologia()}
      tituloPilar={t('biblioteca.nodo.psicologia', 'Psicología y mente humana')}
      color={COLOR}
      opTutor={OP_TUTOR}
      leccionInicial={leccion}
    />
  )
}

/**
 * Los campos que aprende la propia Biblioteca (los que no tienen un cuarto
 * que los enseñe). Todos comparten el ámbito `biblioteca`: sus lecciones
 * tienen ids propios y cada ruta lleva su pilar.
 */
export const CAMPOS_APRENDER: { pilarId: string; prefijo: string; Ruta: RutaCampo }[] = [
  { pilarId: 'salud', prefijo: 'sal-', Ruta: AprenderSalud },
  { pilarId: 'psicologia', prefijo: 'psi-', Ruta: AprenderPsicologia },
]

/** `inicial`: el id de un campo o de una lección (`abrirApp('biblioteca', 'aprender', …)`). */
export function AprenderTab({ inicial }: { inicial?: string }) {
  const t = useT()
  const porDato = inicial ? CAMPOS_APRENDER.find((c) => c.pilarId === inicial || inicial.startsWith(c.prefijo)) : undefined
  const [pilarId, setPilarId] = useState(porDato?.pilarId ?? CAMPOS_APRENDER[0].pilarId)
  const campo = CAMPOS_APRENDER.find((c) => c.pilarId === pilarId) ?? CAMPOS_APRENDER[0]
  const leccion = porDato && inicial !== porDato.pilarId && porDato.pilarId === pilarId ? inicial : undefined

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-white/50">{t('biblioteca.ap.campo', 'Campo')}</span>
        {CAMPOS_APRENDER.map((c) => {
          const p = getPilar(c.pilarId)
          const activo = c.pilarId === pilarId
          return (
            <button
              key={c.pilarId}
              type="button"
              onClick={() => setPilarId(c.pilarId)}
              aria-pressed={activo}
              className={`rounded-full border px-3 py-1 text-xs transition ${activo ? 'border-transparent font-semibold text-white' : 'border-white/15 text-white/70 hover:bg-white/10'}`}
              style={activo ? { background: `color-mix(in srgb, ${COLOR} 45%, transparent)` } : undefined}
            >
              <Icono emoji={p.icon} /> {p.titulo}
            </button>
          )
        })}
      </div>
      <campo.Ruta key={campo.pilarId} leccion={leccion} />
    </div>
  )
}

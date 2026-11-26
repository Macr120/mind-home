import { createContext, useContext, useMemo, useRef } from 'react'
import type { Ejercicio } from '../../../core/aprendizaje/tipos'
import { useT } from '../../../core/i18n/useT'
import { INPUT } from '../../_shared/ui'
import type { Motor } from '../motor'
import { TecladoMath } from '../TecladoMath'
import { Tex } from '../Tex'
import { useInsercion } from '../useInsercion'
import { normalizar } from './verificar'

/** El motor de la pestaña, para los componentes que el kit recibe por props. */
export const MotorAprender = createContext<Motor | null>(null)

/** `PintaTex` del kit con el KaTeX de la calculadora. */
export function TexMate({ tex, bloque }: { tex: string; bloque?: boolean }) {
  const motor = useContext(MotorAprender)
  return <Tex tex={tex} motor={motor} bloque={bloque} />
}

/**
 * Dónde se responde: botones para las opciones, y para lo demás un campo con
 * las notaciones de la calculadora y la vista previa en LaTeX de lo escrito
 * (así se ve si «1/2x» es ½·x o 1/(2x) antes de comprobar).
 */
export function EntradaMate({
  ejercicio,
  valor,
  onValor,
  onEnviar,
  deshabilitado,
}: {
  ejercicio: Ejercicio
  valor: string
  onValor: (v: string) => void
  onEnviar: () => void
  deshabilitado: boolean
}) {
  const t = useT()
  const motor = useContext(MotorAprender)
  const campo = useRef<HTMLInputElement>(null)
  const escribir = useInsercion(valor, onValor, campo)

  const previa = useMemo(() => {
    if (!motor || !valor.trim() || ejercicio.tipo === 'lista' || ejercicio.mental) return null
    try {
      return motor.aTex(normalizar(valor).replace(/,/g, '.'))
    } catch {
      return null
    }
  }, [motor, valor, ejercicio.tipo, ejercicio.mental])

  if (ejercicio.tipo === 'opcion') {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {(ejercicio.opciones ?? []).map((o, i) => {
          const elegida = valor === String(i)
          const correcta = deshabilitado && ejercicio.respuesta === String(i)
          return (
            <button
              key={i}
              type="button"
              disabled={deshabilitado}
              onClick={() => onValor(String(i))}
              onDoubleClick={onEnviar}
              className={`rounded-lg border px-3 py-2.5 text-center transition ${
                correcta ? 'border-emerald-400/70 bg-emerald-400/10' : elegida ? 'border-white/60 bg-white/10' : 'border-white/10 bg-black/20 hover:bg-white/10'
              }`}
            >
              <Tex tex={o} motor={motor} />
            </button>
          )
        })}
      </div>
    )
  }

  const ayuda = ejercicio.mental
    ? t('computo.ap.ayudaMental', 'Solo el resultado, sin calculadora')
    : ejercicio.tipo === 'lista'
      ? t('computo.ap.ayudaLista', 'Separa los valores con coma: 2, -3')
      : ejercicio.tipo === 'expresion'
        ? t('computo.ap.ayudaExpr', 'Escribe una expresión en {v}', { v: ejercicio.variable ?? 'x' })
        : t('computo.ap.ayudaNumero', 'Un número o una operación: 3/4, 2^5, sqrt(2)')

  return (
    <div className="space-y-2">
      <input
        ref={campo}
        value={valor}
        disabled={deshabilitado}
        onChange={(e) => onValor(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onEnviar()
        }}
        inputMode={ejercicio.mental ? 'decimal' : 'text'}
        autoComplete="off"
        spellCheck={false}
        placeholder={ayuda}
        aria-label={t('computo.ap.respuesta', 'Tu respuesta')}
        className={`${INPUT} font-mono text-base`}
      />
      {previa && (
        <div className="min-h-6 overflow-x-auto px-1 text-sm text-white/70">
          <Tex tex={previa} motor={motor} />
        </div>
      )}
      {!deshabilitado && !ejercicio.mental && <TecladoMath motor={motor} onInsertar={escribir} />}
    </div>
  )
}

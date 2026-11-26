import type { Ejercicio } from '../../../core/aprendizaje/tipos'
import { useT } from '../../../core/i18n/useT'
import { INPUT } from '../ui'

/**
 * Entrada y «fórmulas» para los cuartos sin motor matemático
 * (Laboratorio, Museo, Taller): opciones de texto y respuestas numéricas.
 * Lo que va entre `$…$` en la teoría se pinta como notación, sin LaTeX:
 * esos cuartos escriben sus fórmulas en texto llano (v = d / t, H₂O).
 */
export function TexPlano({ tex, bloque }: { tex: string; bloque?: boolean }) {
  return <span className={`font-mono ${bloque ? 'text-base' : 'text-[0.95em]'} text-white/90`}>{tex}</span>
}

export function EntradaSimple({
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
              className={`rounded-lg border px-3 py-2.5 text-start text-sm transition ${
                correcta ? 'border-emerald-400/70 bg-emerald-400/10' : elegida ? 'border-white/60 bg-white/10' : 'border-white/10 bg-black/20 hover:bg-white/10'
              }`}
            >
              {o}
            </button>
          )
        })}
      </div>
    )
  }
  return (
    <input
      value={valor}
      disabled={deshabilitado}
      onChange={(e) => onValor(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onEnviar()
      }}
      inputMode="decimal"
      autoComplete="off"
      spellCheck={false}
      placeholder={t('aprender.entrada.numero', 'Solo el número (12.5)')}
      aria-label={t('aprender.entrada.respuesta', 'Tu respuesta')}
      className={`${INPUT} font-mono text-base`}
    />
  )
}

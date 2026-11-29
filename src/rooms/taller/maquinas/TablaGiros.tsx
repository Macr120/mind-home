import { useT } from '../../../core/i18n/useT'
import { gira, kmh, radioDe, type Diseno, type Pieza, type Resultado } from './modelo'
import type { TextosTaller } from './textos'

const num = (v: number, d = 0) => v.toLocaleString(undefined, { maximumFractionDigits: d })

/** Lo que dice una pieza de sí misma: rpm, sentido, fuerza y, si rueda, velocidad. */
export function datosPieza(p: Pieza, r: Resultado, t: ReturnType<typeof useT>): string[] {
  const e = r.estados[p.id]
  if (!e || p.tipo === 'barra') return []
  if (e.trabada) return [t('taller.trabada', 'Trabada')]
  if (e.rpm === 0) return [t('taller.quieta', 'Quieta')]
  const datos = [
    `${num(Math.abs(e.rpm), Math.abs(e.rpm) < 10 ? 1 : 0)} rpm`,
    e.rpm > 0 ? t('taller.antihorario', 'antihorario') : t('taller.horario', 'horario'),
  ]
  if (e.ventaja && Math.abs(e.ventaja - 1) > 0.01) datos.push(t('taller.fuerzaX', 'fuerza ×{n}', { n: num(e.ventaja, 2) }))
  if (p.tipo === 'rueda') datos.push(`${num(kmh(e.rpm, radioDe(p)), 1)} km/h`)
  if (p.tipo === 'piston') datos.push(t('taller.carrera', 'carrera {n} cm', { n: num(radioDe(p) * 20, 0) }))
  return datos
}

/** Todas las piezas que giran, con sus números; tocar una la selecciona. */
export function TablaGiros({
  diseno,
  resultado,
  textos,
  seleccion,
  onElegir,
}: {
  diseno: Diseno
  resultado: Resultado
  textos: TextosTaller
  seleccion?: string | null
  onElegir: (id: string) => void
}) {
  const t = useT()
  const piezas = diseno.piezas.filter(gira)
  if (!piezas.length) return null
  return (
    <div className="overflow-hidden rounded-xl border border-white/10">
      {piezas.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onElegir(p.id)}
          className={`flex w-full items-baseline justify-between gap-3 border-b border-white/5 px-3 py-1.5 text-start text-xs transition last:border-0 ${
            seleccion === p.id ? 'bg-white/15' : 'hover:bg-white/10'
          }`}
        >
          <span className="font-semibold">
            {textos.piezas[p.tipo][0]}
            {p.dientes ? ` · ${t('taller.nDientes', '{n} dientes', { n: p.dientes })}` : ''}
          </span>
          <span className="text-end text-white/60">{datosPieza(p, resultado, t).join(' · ')}</span>
        </button>
      ))}
    </div>
  )
}

import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPrimario, BotonSecundario, TARJETA } from '../../_shared/ui'
import { COLOR } from '../costosIA'
import { useRetosSuperados } from './misDisenos'
import { RETOS, type RetoId } from './retos'
import { useTextosTaller } from './textosI18n'

/** La pestaña «Retos»: la lista en orden, con los superados marcados. */
export function ListaRetos({ onEmpezar }: { onEmpezar: (id: RetoId) => void }) {
  const t = useT()
  const tx = useTextosTaller()
  const superados = useRetosSuperados()
  const hechos = RETOS.filter((r) => superados.has(r.id)).length
  // El primero sin superar es el que se sugiere.
  const siguiente = RETOS.find((r) => !superados.has(r.id))?.id

  return (
    <div className="mx-auto w-full max-w-3xl space-y-3" data-tut="taller.retos">
      <div className={`${TARJETA} space-y-2`}>
        <p className="text-sm text-white/75">{t('taller.retos.intro', 'Cada reto trae una máquina a medio armar y una meta. Termínala en el constructor: se comprueba sola mientras armas.')}</p>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <Icono nombre="trofeo" />
          {t('taller.retos.progreso', '{n} de {total} superados', { n: hechos, total: RETOS.length })}
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${(hechos / RETOS.length) * 100}%`, background: COLOR }} />
          </div>
        </div>
      </div>
      <ol className="grid gap-2 sm:grid-cols-2">
        {RETOS.map((r, i) => {
          const hecho = superados.has(r.id)
          const texto = tx.retos[r.id]
          return (
            <li key={r.id} className={`${TARJETA} flex flex-col gap-2 ${r.id === siguiente ? 'ring-1 ring-white/25' : ''}`}>
              <div className="flex items-start gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold">
                  {hecho ? <Icono nombre="hecho" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{texto.titulo}</p>
                  <p className="text-xs text-white/65">{texto.objetivo}</p>
                </div>
              </div>
              <div className="mt-auto flex justify-end">
                {hecho ? (
                  <BotonSecundario pequeno onClick={() => onEmpezar(r.id)}>
                    <Icono nombre="volver" /> {t('taller.retos.repetir', 'Repetir')}
                  </BotonSecundario>
                ) : (
                  <BotonPrimario pequeno app={COLOR} onClick={() => onEmpezar(r.id)}>
                    <Icono nombre="objetivo" /> {t('taller.retos.empezar', 'Empezar')}
                  </BotonPrimario>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

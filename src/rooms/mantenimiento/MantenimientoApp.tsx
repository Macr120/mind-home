import { useEffect, useState } from 'react'
import {
  VACIO,
  mantenimientosCasaRepo,
  tecnicosCasaRepo,
  trabajosCasaRepo,
} from '../../core/data/repository'
import { useT } from '../../core/i18n/useT'
import { useAjustes } from '../../core/state/ajustesStore'
import { tabInicial } from '../../core/state/intencionApp'
import { PestanasCarpeta, type ItemPestana } from '../_shared/PestanasCarpeta'
import { reconciliarMantenimiento } from './calendario'
import { COLOR } from './constantes'
import { PreventivoTab } from './PreventivoTab'
import { ResumenTab, type DestinoResumen } from './ResumenTab'
import { TecnicosTab } from './TecnicosTab'
import { TrabajosTab } from './TrabajosTab'

type Tab = 'resumen' | 'trabajos' | 'preventivo' | 'tecnicos'

const TABS: ItemPestana<Tab>[] = [
  { id: 'resumen', icono: 'progreso', labelEs: 'Resumen' },
  { id: 'trabajos', icono: 'herramienta', labelEs: 'Reparaciones' },
  { id: 'preventivo', icono: 'calendario', labelEs: 'Preventivo' },
  { id: 'tecnicos', icono: 'telefono', labelEs: 'Técnicos' },
]

/**
 * Mantenimiento de la casa: reparaciones y trabajos técnicos por hacer (con su
 * historial y costo), el preventivo que toca cada tantos meses en el
 * calendario, y la libreta de técnicos de confianza.
 */
export function MantenimientoApp() {
  const t = useT()
  const [tab, setTab] = useState<Tab>(() => tabInicial('mantenimiento', TABS.map((x) => x.id), 'resumen'))
  const [plegado, setPlegado] = useState(false)
  // Abrir la pestaña directo en el formulario (desde el resumen vacío); la
  // clave remonta la pestaña para que tome el valor inicial.
  const [crear, setCrear] = useState(0)

  const trabajos = trabajosCasaRepo.useAll() ?? VACIO
  const mants = mantenimientosCasaRepo.useAll() ?? VACIO
  const tecnicos = tecnicosCasaRepo.useAll() ?? VACIO

  // Al abrir (y al cambiar de idioma, por el «Pronto:» del aviso) se repara el
  // calendario por si se movió o borró un bloque desde fuera.
  const idioma = useAjustes((s) => s.idioma)
  useEffect(() => {
    void reconciliarMantenimiento()
  }, [idioma])

  const ir = (d: DestinoResumen) => {
    setPlegado(false)
    if (d === 'nuevoTrabajo' || d === 'nuevoPreventivo') {
      setCrear((n) => n + 1)
      setTab(d === 'nuevoTrabajo' ? 'trabajos' : 'preventivo')
    } else {
      setCrear(0)
      setTab(d)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <PestanasCarpeta
        items={TABS}
        activo={tab}
        onCambio={(x) => {
          setCrear(0)
          setTab(x)
        }}
        prefijoClave="mant.tab"
        color={COLOR}
        variante="raiz"
        plegado={plegado}
        onAlternarPliegue={() => setPlegado((v) => !v)}
      />

      {!plegado && (
        <>
          {tab === 'resumen' && <ResumenTab trabajos={trabajos} mants={mants} onIr={ir} />}
          {tab === 'trabajos' && (
            <TrabajosTab key={crear} trabajos={trabajos} tecnicos={tecnicos} creandoInicial={crear > 0} />
          )}
          {tab === 'preventivo' && (
            <PreventivoTab key={crear} mants={mants} tecnicos={tecnicos} creandoInicial={crear > 0} />
          )}
          {tab === 'tecnicos' && <TecnicosTab tecnicos={tecnicos} />}
        </>
      )}

      <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-white/45">
        {t(
          'mant.desc',
          'Tu casa: reparaciones y trabajos técnicos por hacer, el mantenimiento preventivo en el calendario y tus técnicos de confianza.',
        )}
      </p>
    </div>
  )
}

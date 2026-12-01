import { useState } from 'react'
import type { AreaCasa, MantenimientoCasa, TecnicoCasa } from '../../core/data/db'
import { useT } from '../../core/i18n/useT'
import { monedaActual } from '../../core/moneda'
import { Icono } from '../../core/ui/iconos/Icono'
import { hoyISO } from '../garage/fecha'
import { guardarMant } from './acciones'
import { ANTICIPACIONES, HORA_MANT, PERIODICIDADES, getArea, nuevoId } from './constantes'
import { Campo, Formulario, INPUT, SelectorArea } from './ui'

/** Datos con los que se abre el alta: los de una sugerencia, si vino de una. */
export interface BorradorMant {
  titulo: string
  area: AreaCasa
  cadaMeses: number
}

export function FormularioMant({
  tecnicos,
  inicial,
  borrador,
  onListo,
}: {
  tecnicos: TecnicoCasa[]
  inicial?: MantenimientoCasa
  borrador?: BorradorMant
  onListo: () => void
}) {
  const t = useT()
  const [area, setArea] = useState<AreaCasa>(inicial?.area ?? borrador?.area ?? 'plomeria')
  const [titulo, setTitulo] = useState(inicial?.titulo ?? borrador?.titulo ?? '')
  const [fecha, setFecha] = useState(inicial?.fecha ?? hoyISO())
  const [hora, setHora] = useState(inicial?.hora ?? HORA_MANT)
  const [cadaMeses, setCadaMeses] = useState(String(inicial?.cadaMeses ?? borrador?.cadaMeses ?? 12))
  const [avisoDias, setAvisoDias] = useState(String(inicial?.avisoDias ?? 7))
  const [costo, setCosto] = useState(inicial?.costo != null ? String(inicial.costo) : '')
  const [tecnicoId, setTecnicoId] = useState(inicial?.tecnicoId ?? '')
  const [nota, setNota] = useState(inicial?.nota ?? '')

  const ordenados = [...tecnicos].sort((a, b) => Number(b.area === area) - Number(a.area === area))

  const guardar = async () => {
    if (!titulo.trim() || !fecha) return
    await guardarMant(
      {
        mantId: inicial?.mantId ?? nuevoId('mc'),
        titulo: titulo.trim(),
        area,
        fecha,
        hora: hora || undefined,
        cadaMeses: Number(cadaMeses) || undefined,
        avisoDias: Number(avisoDias) || undefined,
        costo: costo ? parseFloat(costo) : undefined,
        tecnicoId: tecnicoId || undefined,
        nota: nota.trim() || undefined,
        activo: inicial?.activo ?? true,
        creadoEn: inicial?.creadoEn ?? new Date().toISOString(),
      },
      inicial?.id,
    )
    onListo()
  }

  return (
    <Formulario
      icono={inicial ? 'editar' : 'calendario'}
      titulo={inicial ? t('mant.prev.editar', 'Editar preventivo') : t('mant.prev.nuevo', 'Programar preventivo')}
      onGuardar={() => void guardar()}
      onCancelar={onListo}
    >
      <SelectorArea valor={area} onCambio={setArea} />

      <Campo etiqueta={t('mant.prev.titulo', 'Tarea *')}>
        <input
          className={INPUT}
          value={titulo}
          placeholder={t('mant.prev.tituloPh', 'Ej. lavar el tinaco')}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </Campo>

      <div className="grid grid-cols-2 gap-2">
        <Campo etiqueta={t('mant.prev.fecha', 'Próxima vez *')}>
          <input type="date" className={INPUT} value={fecha} onChange={(e) => setFecha(e.target.value)} />
        </Campo>
        <Campo etiqueta={t('garage.tram.hora', 'Hora del recordatorio')}>
          <input type="time" className={INPUT} value={hora} onChange={(e) => setHora(e.target.value)} />
        </Campo>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Campo etiqueta={t('garage.tram.repite', 'Se repite')}>
          <select className={INPUT} value={cadaMeses} onChange={(e) => setCadaMeses(e.target.value)}>
            {PERIODICIDADES.map((p) => (
              <option key={p.meses} value={p.meses}>
                {t(`garage.tramCada.${p.meses}`, p.label)}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta={t('garage.tram.aviso', 'Avisarme')}>
          <select className={INPUT} value={avisoDias} onChange={(e) => setAvisoDias(e.target.value)}>
            {ANTICIPACIONES.map((a) => (
              <option key={a.dias} value={a.dias}>
                {t(`garage.tramAviso.${a.dias}`, a.label)}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Campo etiqueta={t('mant.prev.costo', 'Costo aproximado ({moneda})', { moneda: monedaActual() })}>
          <input type="number" min={0} className={INPUT} value={costo} onChange={(e) => setCosto(e.target.value)} />
        </Campo>
        <Campo etiqueta={t('mant.trab.tecnico', 'Quién lo hace')}>
          <select className={INPUT} value={tecnicoId} onChange={(e) => setTecnicoId(e.target.value)}>
            <option value="">{t('mant.trab.yoMismo', 'Yo mismo / sin asignar')}</option>
            {ordenados.map((c) => (
              <option key={c.tecnicoId} value={c.tecnicoId}>
                {c.nombre} · {t(`mant.area.${c.area}`, getArea(c.area).label)}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <Campo etiqueta={t('mant.trab.nota', 'Notas')}>
        <textarea className={`${INPUT} min-h-[50px]`} value={nota} onChange={(e) => setNota(e.target.value)} />
      </Campo>

      <p className="text-[11px] text-white/40">
        <Icono nombre="calendario" />{' '}
        {t('mant.prev.pista', 'Aparece en el calendario y te avisa a tiempo; «Ya lo hice» lo guarda en el historial y lo pasa a la siguiente vez.')}
      </p>
    </Formulario>
  )
}

import { useState } from 'react'
import type { AreaCasa, TecnicoCasa, TrabajoCasa } from '../../core/data/db'
import { trabajosCasaRepo } from '../../core/data/repository'
import { useT } from '../../core/i18n/useT'
import { monedaActual } from '../../core/moneda'
import { hoyISO } from '../garage/fecha'
import { PRIORIDADES, getArea, nuevoId } from './constantes'
import { Campo, Formulario, INPUT, Pastilla, SelectorArea } from './ui'

export function FormularioTrabajo({
  tecnicos,
  inicial,
  onListo,
}: {
  tecnicos: TecnicoCasa[]
  inicial?: TrabajoCasa
  onListo: () => void
}) {
  const t = useT()
  const [area, setArea] = useState<AreaCasa>(inicial?.area ?? 'plomeria')
  const [titulo, setTitulo] = useState(inicial?.titulo ?? '')
  const [prioridad, setPrioridad] = useState<TrabajoCasa['prioridad']>(inicial?.prioridad ?? 'normal')
  const [ubicacion, setUbicacion] = useState(inicial?.ubicacion ?? '')
  const [tecnicoId, setTecnicoId] = useState(inicial?.tecnicoId ?? '')
  const [costo, setCosto] = useState(inicial?.costo != null ? String(inicial.costo) : '')
  const [fechaHecho, setFechaHecho] = useState(inicial?.fechaHecho ?? hoyISO())
  const [nota, setNota] = useState(inicial?.nota ?? '')
  const hecho = inicial?.estado === 'hecho'

  // Primero los técnicos de esa especialidad: son los que se buscan.
  const ordenados = [...tecnicos].sort((a, b) => Number(b.area === area) - Number(a.area === area))

  const guardar = async () => {
    if (!titulo.trim()) return
    const datos: Omit<TrabajoCasa, 'id'> = {
      trabajoId: inicial?.trabajoId ?? nuevoId('tc'),
      titulo: titulo.trim(),
      area,
      estado: inicial?.estado ?? 'pendiente',
      prioridad,
      ubicacion: ubicacion.trim() || undefined,
      tecnicoId: tecnicoId || undefined,
      costo: costo ? parseFloat(costo) : undefined,
      fechaHecho: hecho ? fechaHecho : undefined,
      mantId: inicial?.mantId,
      nota: nota.trim() || undefined,
      creadoEn: inicial?.creadoEn ?? new Date().toISOString(),
    }
    if (inicial?.id != null) await trabajosCasaRepo.update(inicial.id, datos)
    else await trabajosCasaRepo.add(datos)
    onListo()
  }

  return (
    <Formulario
      icono={inicial ? 'editar' : 'agregar'}
      titulo={inicial ? t('mant.trab.editar', 'Editar trabajo') : t('mant.trab.nuevo', 'Nuevo trabajo')}
      onGuardar={() => void guardar()}
      onCancelar={onListo}
    >
      <SelectorArea valor={area} onCambio={setArea} />

      <Campo etiqueta={t('mant.trab.titulo', '¿Qué hay que hacer? *')}>
        <input
          className={INPUT}
          value={titulo}
          placeholder={t('mant.trab.tituloPh', 'Ej. fuga en el lavabo, contacto sin corriente')}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </Campo>

      <Campo etiqueta={t('mant.trab.prioridad', 'Prioridad')}>
        <div className="flex flex-wrap gap-1.5">
          {PRIORIDADES.map((p) => (
            <Pastilla key={p.id} activo={p.id === prioridad} onClick={() => setPrioridad(p.id)}>
              {t(`mant.prio.${p.id}`, p.label)}
            </Pastilla>
          ))}
        </div>
      </Campo>

      <div className="grid grid-cols-2 gap-2">
        <Campo etiqueta={t('mant.trab.ubicacion', 'Dónde')}>
          <input
            className={INPUT}
            value={ubicacion}
            placeholder={t('mant.trab.ubicacionPh', 'Ej. baño de arriba')}
            onChange={(e) => setUbicacion(e.target.value)}
          />
        </Campo>
        <Campo etiqueta={t('mant.trab.costo', 'Costo ({moneda})', { moneda: monedaActual() })}>
          <input type="number" min={0} className={INPUT} value={costo} onChange={(e) => setCosto(e.target.value)} />
        </Campo>
      </div>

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

      {hecho && (
        <Campo etiqueta={t('mant.trab.fechaHecho', 'Terminado el')}>
          <input type="date" className={INPUT} value={fechaHecho} onChange={(e) => setFechaHecho(e.target.value)} />
        </Campo>
      )}

      <Campo etiqueta={t('mant.trab.nota', 'Notas')}>
        <textarea className={`${INPUT} min-h-[50px]`} value={nota} onChange={(e) => setNota(e.target.value)} />
      </Campo>
    </Formulario>
  )
}

import type { MantenimientoCasa, TecnicoCasa } from '../../core/data/db'
import {
  mantenimientosCasaRepo,
  tecnicosCasaRepo,
  trabajosCasaRepo,
} from '../../core/data/repository'
import { hoyISO, sumarMeses } from '../garage/fecha'
import { borrarRutinasDeMant, sincronizarMant } from './calendario'
import { nuevoId } from './constantes'

/**
 * Escrituras del preventivo: cada una deja el calendario al día, porque el
 * bloque es una proyección y sin sincronizar apuntaría a la fecha vieja.
 */

export async function guardarMant(datos: Omit<MantenimientoCasa, 'id'>, id?: number): Promise<void> {
  if (id != null) await mantenimientosCasaRepo.update(id, datos)
  else await mantenimientosCasaRepo.add(datos)
  await sincronizarMant(datos)
}

export async function borrarMant(m: MantenimientoCasa): Promise<void> {
  if (m.id != null) await mantenimientosCasaRepo.remove(m.id)
  await borrarRutinasDeMant(m.mantId)
}

/**
 * «Ya lo hice»: lo deja en el historial (cuenta en el gasto del año) y empuja
 * la fecha al siguiente periodo, saltando los que ya pasaron. Uno de una sola
 * vez se archiva.
 */
export async function completarMant(m: MantenimientoCasa): Promise<void> {
  if (m.id == null) return
  const hoy = hoyISO()
  await trabajosCasaRepo.add({
    trabajoId: nuevoId('tc'),
    titulo: m.titulo,
    area: m.area,
    estado: 'hecho',
    prioridad: 'normal',
    tecnicoId: m.tecnicoId,
    costo: m.costo,
    fechaHecho: hoy,
    mantId: m.mantId,
    creadoEn: new Date().toISOString(),
  })

  const cambios: Partial<MantenimientoCasa> = {}
  if (m.cadaMeses && m.cadaMeses > 0) {
    let proxima = sumarMeses(m.fecha, m.cadaMeses)
    while (proxima <= hoy) proxima = sumarMeses(proxima, m.cadaMeses)
    cambios.fecha = proxima
  } else {
    cambios.activo = false
  }
  await mantenimientosCasaRepo.update(m.id, cambios)
  await sincronizarMant({ ...m, ...cambios })
}

/**
 * Borra un técnico y DESLIGA lo que lo usaba: perder una reparación o un
 * preventivo por borrar el contacto sería destructivo.
 */
export async function borrarTecnico(tec: TecnicoCasa): Promise<void> {
  for (const x of await trabajosCasaRepo.list()) {
    if (x.tecnicoId === tec.tecnicoId && x.id != null) await trabajosCasaRepo.update(x.id, { tecnicoId: undefined })
  }
  for (const m of await mantenimientosCasaRepo.list()) {
    if (m.tecnicoId === tec.tecnicoId && m.id != null) {
      await mantenimientosCasaRepo.update(m.id, { tecnicoId: undefined })
    }
  }
  if (tec.id != null) await tecnicosCasaRepo.remove(tec.id)
}

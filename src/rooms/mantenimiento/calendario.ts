import type { UpdateSpec } from 'dexie'
import type { MantenimientoCasa, RepeticionRutina, Rutina } from '../../core/data/db'
import { mantenimientosCasaRepo, rutinasRepo } from '../../core/data/repository'
import { tGlobal } from '../../core/i18n/useT'
import { sumarDias, sumarMin } from '../garage/fecha'
import { COLOR, HORA_MANT, getArea } from './constantes'

/**
 * Puente preventivo → calendario. ÚNICO módulo del cuarto que escribe en
 * `rutinas`. Calcado de `rooms/garage/calendario.ts`: la rutina es una
 * PROYECCIÓN del preventivo, amarrada por `ambitoId` con el `mantId` estable,
 * y cada uno proyecta hasta dos (el día y el aviso previo), cada una con su
 * propio ámbito para que la reconciliación sepa cuál manda sobre la fecha.
 */

const PLANTILLA = 'mantenimiento'

const ambitoMant = (mantId: string) => `maMa:${mantId}`
const ambitoAviso = (mantId: string) => `maAv:${mantId}`

const esMia = (r: Rutina) => r.plantillaId === PLANTILLA && !!r.ambitoId?.startsWith('ma')

interface Proyeccion {
  nombre: string
  emoji: string
  color: string
  hora: string
  horaFin: string
  dias: number[]
  repeticion: RepeticionRutina
  fechaInicio: string
  seccion: string
}

const igual = (r: Rutina, p: Proyeccion) =>
  r.nombre === p.nombre &&
  r.emoji === p.emoji &&
  r.color === p.color &&
  (r.hora ?? '') === p.hora &&
  (r.horaFin ?? '') === p.horaFin &&
  r.dias.join() === p.dias.join() &&
  r.repeticion === p.repeticion &&
  (r.fechaInicio ?? '') === p.fechaInicio &&
  r.seccion === p.seccion

/** Deja exactamente una rutina (o ninguna) para el ámbito; no escribe si nada cambió. */
async function proyectar(ambito: string, nueva: Proyeccion | null, todas?: Rutina[]): Promise<void> {
  const rutinas = todas ?? (await rutinasRepo.list())
  const [previa, ...sobrantes] = rutinas.filter((r) => r.ambitoId === ambito && esMia(r))
  for (const s of sobrantes) if (s.id != null) await rutinasRepo.remove(s.id)

  if (!nueva) {
    if (previa?.id != null) await rutinasRepo.remove(previa.id)
    return
  }
  if (previa?.id != null) {
    if (!igual(previa, nueva)) await rutinasRepo.update(previa.id, nueva as UpdateSpec<Rutina>)
  } else {
    await rutinasRepo.add({
      ...nueva,
      plantillaId: PLANTILLA,
      ambitoId: ambito,
      avisar: true,
      pasos: [],
      activa: true,
      creadoEn: new Date().toISOString(),
    })
  }
}

const DURACION_MIN = 60

function proyeccionMant(m: MantenimientoCasa): Proyeccion | null {
  if (!m.activo || !m.fecha) return null
  const hora = m.hora || HORA_MANT
  return {
    nombre: m.titulo,
    emoji: getArea(m.area).emoji,
    color: COLOR,
    hora,
    horaFin: sumarMin(hora, DURACION_MIN),
    dias: [],
    repeticion: 'una_vez',
    fechaInicio: m.fecha,
    seccion: 'preventivo',
  }
}

function proyeccionAviso(m: MantenimientoCasa): Proyeccion | null {
  const base = proyeccionMant(m)
  if (!base || !m.avisoDias) return null
  return {
    ...base,
    nombre: tGlobal('garage.tram.recordatorio', 'Pronto: {n}', { n: base.nombre }),
    fechaInicio: sumarDias(m.fecha, -m.avisoDias),
  }
}

export async function sincronizarMant(m: MantenimientoCasa): Promise<void> {
  await proyectar(ambitoMant(m.mantId), proyeccionMant(m))
  await proyectar(ambitoAviso(m.mantId), proyeccionAviso(m))
}

export async function borrarRutinasDeMant(mantId: string): Promise<void> {
  await proyectar(ambitoMant(mantId), null)
  await proyectar(ambitoAviso(mantId), null)
}

/**
 * Repara lo editado por fuera: borra las rutinas huérfanas, adopta la fecha si
 * el bloque se movió en el calendario y repone las que falten. La palomita del
 * calendario NO da el preventivo por hecho: eso solo lo hace «Ya lo hice».
 */
async function hacerReconciliacion(): Promise<void> {
  const [rutinas, mants] = await Promise.all([rutinasRepo.list(), mantenimientosCasaRepo.list()])
  const mias = rutinas.filter(esMia)
  const porAmbito = new Map(mants.map((m) => [ambitoMant(m.mantId), m]))
  const vivos = new Set([...porAmbito.keys(), ...mants.map((m) => ambitoAviso(m.mantId))])

  for (const r of mias) {
    if (r.id != null && r.ambitoId && !vivos.has(r.ambitoId)) await rutinasRepo.remove(r.id)
  }

  for (const r of mias) {
    const m = r.ambitoId ? porAmbito.get(r.ambitoId) : undefined
    if (!m?.id || !r.fechaInicio) continue
    if (r.fechaInicio === m.fecha && (r.hora ?? '') === (m.hora ?? HORA_MANT)) continue
    const cambios = { fecha: r.fechaInicio, hora: r.hora || undefined }
    await mantenimientosCasaRepo.update(m.id, cambios)
    Object.assign(m, cambios)
  }

  const frescas = await rutinasRepo.list()
  for (const m of mants) {
    await proyectar(ambitoMant(m.mantId), proyeccionMant(m), frescas)
    await proyectar(ambitoAviso(m.mantId), proyeccionAviso(m), frescas)
  }
}

/** StrictMode monta dos veces: sin la guarda se crearía el bloque por duplicado. */
let enCurso: Promise<void> | null = null

export function reconciliarMantenimiento(): Promise<void> {
  enCurso ??= hacerReconciliacion().finally(() => {
    enCurso = null
  })
  return enCurso
}

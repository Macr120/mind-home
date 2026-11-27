import { useLiveQuery } from 'dexie-react-hooks'
import { db, type ProgresoLeccion } from '../data/db'
import { practicasAprenderRepo, progresoLeccionRepo } from '../data/repository'
import { fechaLocalISO } from '../fechaLocal'
import { aprobada } from './juego'
import { esDominada, programarRepaso } from './srs'

/** Mientras una lección no se aprueba, no vence nunca. */
export const SIN_VENCER = '9999-12-31'

/** Resultado de una lección dentro de una ronda (el repaso mezcla varias). */
export interface ResultadoLeccion {
  leccionId: string
  temaPilar: string
  preguntas: number
  aciertos: number
}

export interface Ronda {
  ambito: string
  pilarId: string
  /** La lección, o 'repaso'. */
  leccionId: string
  porLeccion: ResultadoLeccion[]
  comboMax: number
  puntos: number
  segundos: number
  medallas: string[]
  pistasIA: number
}

/**
 * Guarda una ronda y mueve el Leitner de cada lección que tocó.
 *
 * Una lección sin aprobar no entra al repaso: fallar la primera vez es estar
 * aprendiendo, no olvidar. Ya aprobada, cada ronda la programa como una tarjeta
 * (aprobar sube la caja, reprobar la baja).
 */
export async function registrarRonda(r: Ronda): Promise<void> {
  const hoy = fechaLocalISO()
  const preguntas = r.porLeccion.reduce((a, l) => a + l.preguntas, 0)
  const aciertos = r.porLeccion.reduce((a, l) => a + l.aciertos, 0)
  await practicasAprenderRepo.add({
    ambito: r.ambito,
    leccionId: r.leccionId,
    pilarId: r.pilarId,
    fecha: hoy,
    preguntas,
    aciertos,
    comboMax: r.comboMax,
    puntos: r.puntos,
    segundos: r.segundos,
    medallas: r.medallas,
    pistasIA: r.pistasIA,
    creadoEn: new Date().toISOString(),
  })
  for (const l of r.porLeccion) {
    if (l.preguntas === 0) continue
    const ok = aprobada(l.aciertos, l.preguntas)
    const fila = await db.progresoLeccion.where('[ambito+leccionId]').equals([r.ambito, l.leccionId]).first()
    const yaAprobada = !!fila?.completadaEn
    const srs = yaAprobada || ok ? programarRepaso(fila?.caja ?? 0, ok, hoy) : null
    const cambios = {
      intentos: (fila?.intentos ?? 0) + 1,
      aciertos: (fila?.aciertos ?? 0) + l.aciertos,
      preguntas: (fila?.preguntas ?? 0) + l.preguntas,
      // El puntaje de una ronda de una sola lección; el repaso no compite.
      mejorPuntaje: Math.max(fila?.mejorPuntaje ?? 0, r.porLeccion.length === 1 ? r.puntos : 0),
      ...(srs ?? {}),
      ...(!yaAprobada && ok ? { completadaEn: hoy } : {}),
    }
    if (fila?.id != null) {
      await progresoLeccionRepo.update(fila.id, cambios)
    } else {
      await progresoLeccionRepo.add({
        ambito: r.ambito,
        leccionId: l.leccionId,
        pilarId: r.pilarId,
        temaPilar: l.temaPilar,
        caja: 0,
        proximaISO: SIN_VENCER,
        ...cambios,
      })
    }
  }
}

/** Progreso de un ámbito, por lección (reactivo). */
export function useProgreso(ambito: string): Map<string, ProgresoLeccion> | undefined {
  return useLiveQuery(async () => {
    const filas = await db.progresoLeccion.where('ambito').equals(ambito).toArray()
    return new Map(filas.map((f) => [f.leccionId, f]))
  }, [ambito])
}

/** Rondas de HOY de un ámbito (reactivo): misiones y resumen del día. */
export function useRondasHoy(ambito: string) {
  return useLiveQuery(
    () => db.practicasAprender.where('[ambito+fecha]').equals([ambito, fechaLocalISO()]).toArray(),
    [ambito],
  )
}

export type EstadoLeccion = 'nueva' | 'empezada' | 'aprobada' | 'dominada'

export function estadoLeccion(p?: ProgresoLeccion): EstadoLeccion {
  if (!p) return 'nueva'
  if (!p.completadaEn) return 'empezada'
  return esDominada(p.caja) ? 'dominada' : 'aprobada'
}

export interface ProgresoPilar {
  lecciones: number
  aprobadas: number
  dominadas: number
  minutos: number
  /** Ámbitos (cuartos) que aportan a este pilar. */
  ambitos: string[]
  /** Idiomas: las «lecciones» son palabras del vocabulario. */
  palabras?: boolean
}

/** Lo practicado en TODOS los cuartos, sumado por pilar de la Biblioteca. */
export async function progresoPorPilar(): Promise<Record<string, ProgresoPilar>> {
  const [filas, rondas] = await Promise.all([db.progresoLeccion.toArray(), db.practicasAprender.toArray()])
  const out: Record<string, ProgresoPilar> = {}
  const de = (pilarId: string) => (out[pilarId] ??= { lecciones: 0, aprobadas: 0, dominadas: 0, minutos: 0, ambitos: [] })
  for (const f of filas) {
    const p = de(f.pilarId)
    p.lecciones++
    if (f.completadaEn) p.aprobadas++
    if (f.completadaEn && esDominada(f.caja)) p.dominadas++
    if (!p.ambitos.includes(f.ambito)) p.ambitos.push(f.ambito)
  }
  for (const r of rondas) de(r.pilarId).minutos += r.segundos / 60
  // El cuarto Idiomas lleva su propio Leitner por palabra: cuenta palabras, no lecciones.
  const [tarjetas, partidas] = await Promise.all([db.tarjetasIdioma.toArray(), db.partidasEjercicio.toArray()])
  if (tarjetas.length || partidas.length) {
    const p = de('idiomas')
    p.palabras = true
    p.lecciones += tarjetas.length
    p.aprobadas += tarjetas.filter((x) => x.caja > 0).length
    p.dominadas += tarjetas.filter((x) => esDominada(x.caja)).length
    p.minutos += partidas.reduce((a, x) => a + x.segundos, 0) / 60
    if (!p.ambitos.includes('idiomas')) p.ambitos.push('idiomas')
  }
  for (const p of Object.values(out)) p.minutos = Math.round(p.minutos)
  return out
}

/**
 * Dónde se practica cada tema de los pilares. Los cuartos no se importan
 * entre sí: la Biblioteca pregunta aquí y abre con `abrirApp`.
 */
export const PRACTICA_POR_TEMA: Record<string, { plantillaId: string; seccion: string }> = {
  'mat-algebra': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-analisis': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-geometria': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-prob': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-stats': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-discreta': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-log-formal': { plantillaId: 'computo', seccion: 'aprender' },
  'mat-log-comput': { plantillaId: 'computo', seccion: 'aprender' },
  'nat-mecanica': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'nat-inorg': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'nat-celula': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'nat-genetica': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'nat-fisicoquim': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'nat-termodinamica': { plantillaId: 'laboratorio', seccion: 'aprender' },
  'hum-antigua': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-moderna': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-metodo': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-museos': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-mito': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-comparada': { plantillaId: 'museo', seccion: 'aprender' },
  'hum-memoria': { plantillaId: 'museo', seccion: 'aprender' },
  'tec-electrica': { plantillaId: 'taller', seccion: 'aprender' },
  'tec-mecanica': { plantillaId: 'taller', seccion: 'aprender' },
  'tec-civil': { plantillaId: 'taller', seccion: 'aprender' },
  'tec-renovables': { plantillaId: 'taller', seccion: 'aprender' },
  'tec-ambiental': { plantillaId: 'taller', seccion: 'aprender' },
  'tec-redes': { plantillaId: 'taller', seccion: 'aprender' },
  'art-pintura': { plantillaId: 'arte', seccion: 'aprender' },
  'art-fotografia': { plantillaId: 'arte', seccion: 'aprender' },
  'art-escultura': { plantillaId: 'arte', seccion: 'aprender' },
  'idi-vocabulario': { plantillaId: 'idiomas', seccion: 'temario' },
  'idi-gramatica': { plantillaId: 'idiomas', seccion: 'temario' },
  'idi-conversacion': { plantillaId: 'idiomas', seccion: 'charlas' },
  'sal-cuerpo': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'sal-neuro': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'sal-nutricion': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'sal-prevencion': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'sal-salud-pub': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-percepcion': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-memoria': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-infancia': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-personalidad': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-social-psi': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'psi-clinica-gen': { plantillaId: 'biblioteca', seccion: 'aprender' },
  'len-sintaxis': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-semantica': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-generos': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-teoria-lit': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-mundo': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-retorica': { plantillaId: 'idiomas', seccion: 'lengua' },
  'len-periodismo': { plantillaId: 'idiomas', seccion: 'lengua' },
  'fil-ser': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-mente': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-libre': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-conocimiento': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-escepticismo': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-ciencia-fil': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-moral': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-justicia': { plantillaId: 'ideas', seccion: 'filosofia' },
  'fil-bioetica': { plantillaId: 'ideas', seccion: 'filosofia' },
}

/** Pilares que tienen una ruta práctica en algún cuarto. */
export const PRACTICA_POR_PILAR: Record<string, { plantillaId: string; seccion: string }> = {
  matematicas: { plantillaId: 'computo', seccion: 'aprender' },
  naturales: { plantillaId: 'laboratorio', seccion: 'aprender' },
  humanidades: { plantillaId: 'museo', seccion: 'aprender' },
  tecnologia: { plantillaId: 'taller', seccion: 'aprender' },
  artes: { plantillaId: 'arte', seccion: 'aprender' },
  idiomas: { plantillaId: 'idiomas', seccion: 'repaso' },
  // La propia Biblioteca enseña los campos sin cuarto propio (pestaña Aprender).
  salud: { plantillaId: 'biblioteca', seccion: 'aprender' },
  psicologia: { plantillaId: 'biblioteca', seccion: 'aprender' },
  lengua: { plantillaId: 'idiomas', seccion: 'lengua' },
  filosofia: { plantillaId: 'ideas', seccion: 'filosofia' },
}

/** `progresoPorPilar` reactivo (la tarjeta de la Biblioteca). */
export const useProgresoPorPilar = () => useLiveQuery(progresoPorPilar, [])

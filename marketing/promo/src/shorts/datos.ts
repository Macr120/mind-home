import manifiesto from '../generado/shorts.json'
import { planShort } from './plan'

export type Visual =
  | { t: 'titular'; texto: string; sub?: string; partes?: { t: string; en: string }[]; marca?: Marca }
  | { t: 'contador'; hasta: number; desde?: number; prefijo?: string; etiqueta?: string; en?: string; marca?: Marca }
  | { t: 'billetes'; texto: string; sub?: string; en?: string; marca?: Marca }
  | { t: 'curva'; modo: 'simple' | 'ambas' | 'deuda'; marca?: Marca }
  | { t: 'imagen'; archivo: string; marca?: Marca }
  | { t: 'rueda'; gira?: boolean; marca?: Marca }
  | { t: 'estrella'; marca?: Marca }
  | { t: 'linea'; hitos: { a: number; texto: string }[]; corona?: boolean; oscuro?: boolean; marca?: Marca }
  | { t: 'suscribete'; marca?: Marca }
  | { t: 'cierre'; marca?: Marca }
export type Marca = 'bien' | 'mal'

export type LineaShort = { id: string; voz: string; pose: string; visual: Visual; titular?: string; sfx?: string }
export type DatosShort = {
  idioma: string
  /** Título de la entrada (el tema). */
  titulo: string
  /** Código de la entrada en el índice, ya con puntos medios («8·1·11»). */
  codigo: string
  guion: { entrada: string; pilar: string; numero: number; casa?: string; aviso?: string; lineas: LineaShort[]; paquete?: { portada: string } }
  /** `palabras`: cuándo se dice cada palabra (s); `boca`: «0»/«1» por fotograma (boca abierta). */
  voz: Record<string, { ruta: string; seg: number; palabras: Palabra[]; boca: string }>
  imagenes: Record<string, { ruta: string; credito: string }>
  poses: Record<string, { cerrada: string; abierta: string }>
  /** Fondo de la casa (plano iso del cuarto) para el gancho y la línea de suscribirse. */
  casa: string | null
  logo: string
  musica: string
}

export type Palabra = { t: string; ini: number; fin: number }

/** Sin acentos ni mayúsculas, para buscar una palabra de la voz. */
const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Segundo en que la voz dice `en` (la primera palabra que la contiene); 0 si no la encuentra. */
export function momento(palabras: Palabra[], en?: string): number {
  if (!en) return 0
  return palabras.find((p) => normal(p.t).includes(normal(en)))?.ini ?? 0
}

export const SHORTS = manifiesto as unknown as Record<string, DatosShort>

export const planDe = (d: DatosShort) => planShort(d.guion.lineas.map((l) => ({ id: l.id, seg: d.voz[l.id].seg })))

/** Por pilar: `color` (rellenos), `tinta` (texto sobre blanco, más oscura) e `icono` (el de src/rooms/biblioteca/pilares.ts). */
export const PILARES: Record<string, { color: string; tinta: string; nombre: string; icono: string }> = {
  filosofia: { color: '#a78bfa', tinta: '#6d28d9', nombre: 'Filosofía y religión', icono: '🧠' },
  psicologia: { color: '#34d399', tinta: '#047857', nombre: 'Psicología', icono: '🧩' },
  matematicas: { color: '#60a5fa', tinta: '#1d4ed8', nombre: 'Matemáticas', icono: '🔢' },
  naturales: { color: '#4ade80', tinta: '#15803d', nombre: 'Ciencias naturales', icono: '⚛️' },
  tierra: { color: '#38bdf8', tinta: '#0369a1', nombre: 'Tierra y universo', icono: '🌍' },
  salud: { color: '#f87171', tinta: '#b91c1c', nombre: 'Salud, alimentación y deporte', icono: '🏥' },
  tecnologia: { color: '#22d3ee', tinta: '#0e7490', nombre: 'Tecnología, ingeniería y oficios', icono: '⚙️' },
  economia: { color: '#facc15', tinta: '#a16207', nombre: 'Economía, trabajo y derecho', icono: '💼' },
  sociales: { color: '#fb923c', tinta: '#c2410c', nombre: 'Sociedad y política', icono: '👥' },
  humanidades: { color: '#f59e0b', tinta: '#b45309', nombre: 'Historia y geografía', icono: '📜' },
  lengua: { color: '#c084fc', tinta: '#7e22ce', nombre: 'Lengua, literatura e idiomas', icono: '📖' },
  artes: { color: '#f472b6', tinta: '#be185d', nombre: 'Artes, diseño y ocio', icono: '🎨' },
}

/** Texto oscuro sobre los fondos blancos. */
export const TINTA = '#0f172a'

/** «10 000», «19 671»: separador de miles con espacio fino, como en la entrada. */
export const miles = (n: number) => Math.round(n).toLocaleString('es-MX').replace(/,/g, ' ')

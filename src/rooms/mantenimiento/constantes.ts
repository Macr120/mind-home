import type { AreaCasa, TrabajoCasa } from '../../core/data/db'
import type { NombreIcono } from '../../core/ui/iconos/catalogo'

export const COLOR_FABRICA = '#fb923c'
/** El color del cuarto abierto (`--ui-app`) y, fuera de él, el de fábrica. */
export const COLOR = `var(--ui-app, ${COLOR_FABRICA})`

/** Hora del recordatorio cuando el preventivo no fija una. */
export const HORA_MANT = '10:00'

/**
 * Especialidades de la casa. `emoji` es un DATO de la rutina que se proyecta en
 * el calendario, no un icono de UI.
 */
export const AREAS: { id: AreaCasa; label: string; icono: NombreIcono; emoji: string }[] = [
  { id: 'plomeria', label: 'Plomería', icono: 'humedad', emoji: '🚰' },
  { id: 'electricidad', label: 'Electricidad', icono: 'energia', emoji: '⚡' },
  { id: 'gas', label: 'Gas', icono: 'cilindro', emoji: '🔥' },
  { id: 'climatizacion', label: 'Clima y ventilación', icono: 'viento', emoji: '❄️' },
  { id: 'electrodomesticos', label: 'Electrodomésticos', icono: 'fregadero', emoji: '🧺' },
  { id: 'carpinteria', label: 'Carpintería', icono: 'madera', emoji: '🪚' },
  { id: 'pintura', label: 'Pintura y acabados', icono: 'pincel', emoji: '🎨' },
  { id: 'techo', label: 'Techo e impermeabilización', icono: 'techo', emoji: '🏠' },
  { id: 'cerrajeria', label: 'Cerrajería y puertas', icono: 'llaves', emoji: '🔑' },
  { id: 'seguridad', label: 'Seguridad', icono: 'escudo', emoji: '🛡️' },
  { id: 'red', label: 'Internet y redes', icono: 'red', emoji: '📶' },
  { id: 'jardin', label: 'Jardín y exterior', icono: 'arbol', emoji: '🌳' },
  { id: 'limpieza', label: 'Limpieza profunda', icono: 'escoba', emoji: '🧹' },
  { id: 'plagas', label: 'Control de plagas', icono: 'roedor', emoji: '🐜' },
  { id: 'otro', label: 'Otro', icono: 'herramienta', emoji: '🔧' },
]

export function getArea(id: AreaCasa) {
  return AREAS.find((a) => a.id === id) ?? AREAS[AREAS.length - 1]
}

export const PRIORIDADES: { id: TrabajoCasa['prioridad']; label: string; color: string }[] = [
  { id: 'urgente', label: 'Urgente', color: '#f87171' },
  { id: 'normal', label: 'Normal', color: COLOR },
  { id: 'baja', label: 'Cuando se pueda', color: '#94a3b8' },
]

export function getPrioridad(id: TrabajoCasa['prioridad']) {
  return PRIORIDADES.find((p) => p.id === id) ?? PRIORIDADES[1]
}

// Periodicidades y avisos: los mismos del garaje (y sus textos ya traducidos).
export { ANTICIPACIONES, PERIODICIDADES } from '../garage/constantes'

/**
 * Preventivo típico de una casa, para darlo de alta con un toque. Las
 * frecuencias son las recomendaciones habituales de fabricantes y protección
 * civil; el usuario las ajusta al editar.
 */
export const SUGERIDOS: { clave: string; titulo: string; area: AreaCasa; cadaMeses: number }[] = [
  { clave: 'detectores', titulo: 'Cambiar pilas de los detectores de humo', area: 'seguridad', cadaMeses: 12 },
  { clave: 'extintor', titulo: 'Revisar el extintor', area: 'seguridad', cadaMeses: 12 },
  { clave: 'gas', titulo: 'Revisar fugas de gas', area: 'gas', cadaMeses: 12 },
  { clave: 'tinaco', titulo: 'Lavar tinaco y cisterna', area: 'plomeria', cadaMeses: 6 },
  { clave: 'calentador', titulo: 'Purgar el calentador de agua', area: 'plomeria', cadaMeses: 12 },
  { clave: 'filtroAgua', titulo: 'Cambiar el filtro de agua', area: 'plomeria', cadaMeses: 6 },
  { clave: 'juntas', titulo: 'Resellar juntas de baño y cocina', area: 'plomeria', cadaMeses: 12 },
  { clave: 'aire', titulo: 'Limpiar filtros del aire acondicionado', area: 'climatizacion', cadaMeses: 3 },
  { clave: 'breakers', titulo: 'Revisar el centro de carga', area: 'electricidad', cadaMeses: 12 },
  { clave: 'lavadora', titulo: 'Limpiar el filtro de la lavadora', area: 'electrodomesticos', cadaMeses: 3 },
  { clave: 'refri', titulo: 'Limpiar el serpentín del refrigerador', area: 'electrodomesticos', cadaMeses: 6 },
  { clave: 'canaletas', titulo: 'Limpiar canaletas y bajadas de agua', area: 'techo', cadaMeses: 6 },
  { clave: 'impermeabilizar', titulo: 'Impermeabilizar el techo', area: 'techo', cadaMeses: 24 },
  { clave: 'fumigar', titulo: 'Fumigar', area: 'plagas', cadaMeses: 6 },
]

export const nuevoId = (prefijo: 'tc' | 'mc' | 'tt') => `${prefijo}-${crypto.randomUUID()}`

import { lazy } from 'react'
import type { Plantilla } from '../../core/appContrato'
import { COLOR_FABRICA } from './constantes'

// La app 2D se descarga al entrar al cuarto, no en el arranque.
const MantenimientoApp = lazy(() =>
  import('./MantenimientoApp').then((m) => ({ default: m.MantenimientoApp })),
)

/**
 * Mantenimiento de la casa: reparaciones y trabajos técnicos (plomería,
 * electricidad, gas…), el preventivo en el calendario y los técnicos de
 * confianza. Tablas `trabajosCasa`, `mantenimientosCasa` y `tecnicosCasa` (v156).
 */
const mantenimiento: Plantilla = {
  id: 'mantenimiento',
  nombre: 'Mantenimiento · Casa',
  icon: '🪛',
  categoria: 'complemento',
  color: COLOR_FABRICA,
  App: MantenimientoApp,
  // Como el garaje: una revisión toca cada varios meses, no es un hábito diario.
  sinMetaDiaria: true,
  comandos: [
    { seccion: 'resumen', etiqueta: 'Resumen', nombres: ['resumen de mantenimiento', 'mantenimiento de la casa'] },
    {
      seccion: 'trabajos',
      etiqueta: 'Reparaciones',
      nombres: ['reparaciones', 'arreglos de la casa', 'trabajos de la casa', 'que hay que arreglar'],
    },
    {
      seccion: 'preventivo',
      etiqueta: 'Preventivo',
      nombres: ['mantenimiento preventivo', 'preventivo', 'revisiones de la casa'],
    },
    {
      seccion: 'tecnicos',
      etiqueta: 'Técnicos',
      nombres: ['tecnicos', 'plomero', 'electricista', 'cerrajero', 'mis tecnicos'],
    },
  ],
}

export default mantenimiento

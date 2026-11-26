import type { TFunc } from '../../../core/i18n/useT'
import { CODIGOS_WB } from './datosAtlas'

export type GrupoAtlas = 'poblacion' | 'sociedad' | 'economia' | 'ambiente'

type Formato = 'compacto' | 'km2' | 'densidad' | 'pct' | 'pctSigno' | 'anios' | 'decimal' | 'usd' | 'usdCompacto' | 'co2'

export interface IndicadorAtlas {
  id: string
  codigo: (typeof CODIGOS_WB)[number]
  grupo: GrupoAtlas
  nombreEs: string
  formato: Formato
}

export const GRUPOS_ATLAS: { id: GrupoAtlas; nombreEs: string }[] = [
  { id: 'poblacion', nombreEs: 'Población' },
  { id: 'sociedad', nombreEs: 'Sociedad' },
  { id: 'economia', nombreEs: 'Economía' },
  { id: 'ambiente', nombreEs: 'Ambiente' },
]

export const INDICADORES_ATLAS: IndicadorAtlas[] = [
  { id: 'pob', codigo: 'SP.POP.TOTL', grupo: 'poblacion', nombreEs: 'Población', formato: 'compacto' },
  { id: 'sup', codigo: 'AG.SRF.TOTL.K2', grupo: 'poblacion', nombreEs: 'Superficie', formato: 'km2' },
  { id: 'dens', codigo: 'EN.POP.DNST', grupo: 'poblacion', nombreEs: 'Densidad', formato: 'densidad' },
  { id: 'crec', codigo: 'SP.POP.GROW', grupo: 'poblacion', nombreEs: 'Crecimiento poblacional', formato: 'pctSigno' },
  { id: 'urb', codigo: 'SP.URB.TOTL.IN.ZS', grupo: 'poblacion', nombreEs: 'Población urbana', formato: 'pct' },
  { id: 'ninos', codigo: 'SP.POP.0014.TO.ZS', grupo: 'poblacion', nombreEs: 'Menores de 15 años', formato: 'pct' },
  { id: 'mayores', codigo: 'SP.POP.65UP.TO.ZS', grupo: 'poblacion', nombreEs: 'Mayores de 65 años', formato: 'pct' },
  { id: 'vida', codigo: 'SP.DYN.LE00.IN', grupo: 'sociedad', nombreEs: 'Esperanza de vida', formato: 'anios' },
  { id: 'fecund', codigo: 'SP.DYN.TFRT.IN', grupo: 'sociedad', nombreEs: 'Hijos por mujer', formato: 'decimal' },
  { id: 'internet', codigo: 'IT.NET.USER.ZS', grupo: 'sociedad', nombreEs: 'Usuarios de internet', formato: 'pct' },
  { id: 'luz', codigo: 'EG.ELC.ACCS.ZS', grupo: 'sociedad', nombreEs: 'Acceso a electricidad', formato: 'pct' },
  { id: 'pib', codigo: 'NY.GDP.MKTP.CD', grupo: 'economia', nombreEs: 'PIB', formato: 'usdCompacto' },
  { id: 'pibpc', codigo: 'NY.GDP.PCAP.CD', grupo: 'economia', nombreEs: 'PIB por habitante', formato: 'usd' },
  { id: 'infl', codigo: 'FP.CPI.TOTL.ZG', grupo: 'economia', nombreEs: 'Inflación', formato: 'pctSigno' },
  { id: 'desemp', codigo: 'SL.UEM.TOTL.ZS', grupo: 'economia', nombreEs: 'Desempleo', formato: 'pct' },
  { id: 'bosque', codigo: 'AG.LND.FRST.ZS', grupo: 'ambiente', nombreEs: 'Superficie de bosque', formato: 'pct' },
  { id: 'co2', codigo: 'EN.GHG.CO2.PC.CE.AR5', grupo: 'ambiente', nombreEs: 'Emisiones por habitante', formato: 'co2' },
]

/** Regiones y niveles de ingreso del Banco Mundial (sus códigos vienen en los datos). */
export const REGIONES_ATLAS: Record<string, string> = {
  EAS: 'Asia oriental y Pacífico',
  ECS: 'Europa y Asia central',
  LCN: 'América Latina y el Caribe',
  MEA: 'Oriente Medio y norte de África',
  NAC: 'América del Norte',
  SAS: 'Asia meridional',
  SSF: 'África subsahariana',
}
export const INGRESOS_ATLAS: Record<string, string> = {
  HIC: 'Ingreso alto',
  UMC: 'Ingreso medio alto',
  LMC: 'Ingreso medio bajo',
  LIC: 'Ingreso bajo',
}

/** Posición del indicador dentro de los arreglos `v`/`a` de cada país. */
export const posicion = (ind: IndicadorAtlas) => CODIGOS_WB.indexOf(ind.codigo)

/** Valor del indicador con su unidad, en el formato del idioma activo. */
export function formatear(ind: IndicadorAtlas, v: number, locale: string, t: TFunc): string {
  const num = (o: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, o).format(v)
  switch (ind.formato) {
    case 'compacto':
      return num({ notation: 'compact', maximumFractionDigits: 1 })
    case 'km2':
      return `${num({ notation: 'compact', maximumFractionDigits: 1 })} km²`
    case 'densidad':
      return `${num({ maximumFractionDigits: v < 10 ? 1 : 0 })} ${t('sala.atlas.uHabKm2', 'hab./km²')}`
    case 'pct':
      return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(v / 100)
    case 'pctSigno':
      return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(v / 100)
    case 'anios':
      return `${num({ maximumFractionDigits: 1 })} ${t('sala.atlas.uAnios', 'años')}`
    case 'decimal':
      return num({ maximumFractionDigits: 2 })
    case 'usd':
      return num({ style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
    case 'usdCompacto':
      return num({ style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 })
    case 'co2':
      return `${num({ maximumFractionDigits: 1 })} ${t('sala.atlas.uCo2', 't CO₂e')}`
  }
}

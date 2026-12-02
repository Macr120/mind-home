import type { Idioma } from '../../core/i18n/idiomas'
import type { AreaFabrica } from './constantes'

/**
 * Registro de traducciones del formulario de fábrica.
 *
 * Las 54 estructuras no se duplican por idioma: la notación (`tex`, la
 * expresión, los símbolos) es universal y solo cambian los NOMBRES, así que
 * cada idioma aporta cinco tablas de consulta y `catalogo.ts` arma el catálogo
 * traducido con ellas. Dar de alta un idioma es crear su `catalogo<Xx>.ts` y
 * añadir su cargador aquí; lo que falte se queda en español.
 *
 * Cada idioma se carga con import() PEREZOSO: el barril estático metía los 15
 * (~100 KB) en el chunk de ComputoApp para usar uno.
 */
export interface TraduccionCatalogo {
  areas: Record<AreaFabrica, string>
  /** Por `slug` de fórmula. */
  formulas: Record<string, string>
  grupos: Record<string, string>
  /** Global: «masa» sale en once fórmulas. */
  variables: Record<string, string>
  unidades: Record<string, string>
}

export const CARGADORES_CATALOGO: Partial<Record<Idioma, () => Promise<TraduccionCatalogo>>> = {
  en: () =>
    import('./catalogoEn').then((m) => ({
      areas: m.AREAS_EN,
      formulas: m.FORMULAS_EN,
      grupos: m.GRUPOS_EN,
      variables: m.VARIABLES_EN,
      unidades: m.UNIDADES_EN,
    })),
  pt: () =>
    import('./catalogoPt').then((m) => ({
      areas: m.AREAS_PT,
      formulas: m.FORMULAS_PT,
      grupos: m.GRUPOS_PT,
      variables: m.VARIABLES_PT,
      unidades: m.UNIDADES_PT,
    })),
  fr: () =>
    import('./catalogoFr').then((m) => ({
      areas: m.AREAS_FR,
      formulas: m.FORMULAS_FR,
      grupos: m.GRUPOS_FR,
      variables: m.VARIABLES_FR,
      unidades: m.UNIDADES_FR,
    })),
  de: () =>
    import('./catalogoDe').then((m) => ({
      areas: m.AREAS_DE,
      formulas: m.FORMULAS_DE,
      grupos: m.GRUPOS_DE,
      variables: m.VARIABLES_DE,
      unidades: m.UNIDADES_DE,
    })),
  ja: () =>
    import('./catalogoJa').then((m) => ({
      areas: m.AREAS_JA,
      formulas: m.FORMULAS_JA,
      grupos: m.GRUPOS_JA,
      variables: m.VARIABLES_JA,
      unidades: m.UNIDADES_JA,
    })),
  zh: () =>
    import('./catalogoZh').then((m) => ({
      areas: m.AREAS_ZH,
      formulas: m.FORMULAS_ZH,
      grupos: m.GRUPOS_ZH,
      variables: m.VARIABLES_ZH,
      unidades: m.UNIDADES_ZH,
    })),
  hi: () =>
    import('./catalogoHi').then((m) => ({
      areas: m.AREAS_HI,
      formulas: m.FORMULAS_HI,
      grupos: m.GRUPOS_HI,
      variables: m.VARIABLES_HI,
      unidades: m.UNIDADES_HI,
    })),
}

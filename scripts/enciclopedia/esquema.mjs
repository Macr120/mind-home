/**
 * Reglas del formato de las entradas de fábrica (espejo de `src/core/enciclopedia/tipos.ts`
 * y del spec §5.2): qué partes exige cada plantilla y qué bloques existen.
 */

export const IDIOMAS = ['es', 'en', 'pt', 'fr', 'de', 'ja', 'zh', 'hi']

export const PARTES_OBLIGATORIAS = {
  concepto: ['queEs', 'comoFunciona', 'porQueImporta'],
  procedimiento: ['queLogras', 'queNecesitas', 'pasos', 'errores'],
  hecho: ['cuandoDonde', 'quePaso', 'causas', 'consecuencias'],
  ficha: ['datosClave', 'descripcion', 'porQueImporta'],
}

export const PARTES_OPCIONALES = {
  concepto: ['formula', 'ejemplo', 'limites', 'ideasErroneas'],
  procedimiento: ['seguridad', 'variantes', 'comoSaber'],
  hecho: ['fechasClave', 'protagonistas', 'debates'],
  ficha: ['galeria', 'contexto'],
}

export const BLOQUES = ['p', 'lista', 'pasos', 'tabla', 'nota', 'imagen', 'linea', 'grafica']

/** Licencias libres admitidas (Anexo A): dominio público, CC0, CC BY y CC BY-SA. */
export const LICENCIA_LIBRE = /^(PD|CC0 1\.0|CC BY(-SA)? \d\.\d)$/

export const AVISOS = ['salud', 'finanzas', 'electricidad', 'legal']

export const GANCHOS = ['dato', 'mito', 'error', 'pregunta']

/** Citas `[f1]`, `[f12]` dentro de un texto. */
export const citasDe = (texto) => [...String(texto).matchAll(/\[(f\d+)\]/g)].map((m) => m[1])

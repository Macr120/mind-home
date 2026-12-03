/**
 * Formato de las entradas de fábrica de la enciclopedia (spec
 * `docs/superpowers/specs/2026-12-01-enciclopedia-fabrica-design.md`).
 *
 * La fuente vive en `contenido/enciclopedia/<id>/` (meta.json + <idioma>.json),
 * la valida `scripts/enciclopedia/validar.mjs` y la publica a R2
 * `scripts/enciclopedia/publicar.mjs`. Este archivo solo declara tipos.
 */
import type { FechaBanco, PreguntaBanco } from '../../rooms/_shared/aprendizaje/tipos'

export type Plantilla = 'concepto' | 'procedimiento' | 'hecho' | 'ficha'

export type TipoParte =
  // concepto
  | 'queEs'
  | 'comoFunciona'
  | 'porQueImporta'
  | 'formula'
  | 'ejemplo'
  | 'limites'
  | 'ideasErroneas'
  // procedimiento
  | 'queLogras'
  | 'queNecesitas'
  | 'pasos'
  | 'errores'
  | 'seguridad'
  | 'variantes'
  | 'comoSaber'
  // hecho
  | 'cuandoDonde'
  | 'quePaso'
  | 'causas'
  | 'consecuencias'
  | 'fechasClave'
  | 'protagonistas'
  | 'debates'
  // ficha
  | 'datosClave'
  | 'descripcion'
  | 'galeria'
  | 'contexto'

/** Contenido de una parte. En los textos, `$…$` es fórmula y `[fN]` una cita. */
export type Bloque =
  | { t: 'p'; texto: string }
  | { t: 'lista'; items: string[] }
  | { t: 'pasos'; items: { texto: string; tex?: string }[] }
  | { t: 'tabla'; cabecera: string[]; filas: string[][] }
  | { t: 'nota'; texto: string }
  | { t: 'imagen'; archivo: string; alt: string; pie?: string }
  | { t: 'linea'; fechas: FechaBanco[] }
  | GraficaFuncion
  | GraficaDatos

/** Parámetro de una gráfica de función: se mueve con un deslizador. */
export interface ParametroGrafica {
  var: string
  nombre: string
  min: number
  max: number
  paso: number
  valor: number
  /** '%' enseña 0,07 como 7 %. */
  formato?: '%' | 'numero'
}

/** Curvas de una fórmula con deslizadores (Anexo A). */
export interface GraficaFuncion {
  t: 'grafica'
  tipo: 'funcion'
  x: { var: string; nombre: string; desde: number; hasta: number }
  y: { nombre: string }
  /** De 1 a 3 curvas, para comparar. */
  series: { expr: string; nombre: string }[]
  parametros: ParametroGrafica[]
  pie?: string
}

/** Barras o líneas a partir de cifras con fuente (Anexo A). */
export interface GraficaDatos {
  t: 'grafica'
  tipo: 'datos'
  forma: 'barras' | 'lineas'
  x: { nombre: string }
  y: { nombre: string }
  series: { nombre: string; puntos: [number, number][] }[]
  pie?: string
}

export interface Parte {
  tipo: TipoParte
  bloques: Bloque[]
  /** `formula`: la expresión en LaTeX. */
  tex?: string
  /** `ejemplo`: enunciado y pasos resueltos (mismo formato que las lecciones). */
  enunciado?: string
  pasos?: { texto?: string; tex?: string }[]
}

export type Aviso = 'salud' | 'finanzas' | 'electricidad' | 'legal'

/** Dónde se practica: lo que recibe `abrirAppOPlantilla`. */
export interface CuartoEntrada {
  plantillaId: string
  seccion?: string
  dato?: string
}

export interface FuenteEntrada {
  id: string
  titulo: string
  url?: string
  autor?: string
  anio?: number
}

/** Imagen libre (Anexo A): PD, CC0 1.0, CC BY x.y o CC BY-SA x.y, siempre con crédito. */
export interface ImagenEntrada {
  archivo: string
  autor: string
  licencia: string
  /** Página original del archivo (Commons, NASA…). */
  fuente: string
}

/** `meta.json`: igual en todos los idiomas. */
export interface MetaEntrada {
  id: string
  /** Nodo de `pilares.ts`; el pilar se deriva de él. */
  temaId: string
  plantilla: Plantilla
  /** El primero es el principal; vacío = sin «Hazlo aquí». */
  cuartos: CuartoEntrada[]
  relacionadas: string[]
  aviso?: Aviso
  fuentes: FuenteEntrada[]
  imagenes: ImagenEntrada[]
  /** yyyy-mm-dd de la última revisión de rigor. */
  revisada: string
  /** Sube con cada cambio de contenido (la URL publicada es inmutable por versión). */
  version: number
}

export type TipoGancho = 'dato' | 'mito' | 'error' | 'pregunta'

/** `<idioma>.json`. */
export interface TextoEntrada {
  titulo: string
  /** La respuesta directa, en 1–2 frases. */
  esencial: string
  partes: Parte[]
  hazloAqui?: { boton: string; texto: string }
  comprueba: PreguntaBanco[]
  /** Materia prima de los guiones de video: NUNCA se pinta. */
  ganchos: { tipo: TipoGancho; texto: string }[]
}

/** Lo que se publica por entrada e idioma: meta y texto fundidos. */
export type EntradaFabrica = MetaEntrada & TextoEntrada & { idioma: string }

/** Fila de `indice.<idioma>.json`: lo justo para el árbol y el buscador. */
export interface FilaIndice {
  id: string
  temaId: string
  plantilla: Plantilla
  titulo: string
  esencial: string
  cuarto?: CuartoEntrada
  version: number
}

/** Fila del índice con el idioma en que de verdad existe (caída es → en → es). */
export type FilaIndiceVista = FilaIndice & { idiomaReal: string }

/** Un nodo del grafo: una entrada del índice numerado, escrita o solo planeada. */
export interface NodoGrafoFabrica {
  id: string
  /** «8.1.11»; `null` si la entrada está escrita pero su pilar aún no tiene lista. */
  codigo: string | null
  tema: string
  /** En español (las listas planeadas aún no se traducen). */
  titulo: string
  escrita: boolean
}

/** `grafo.json`: lo publica `scripts/enciclopedia/publicar.mjs` (spec de enlaces y grafo). */
export interface GrafoFabrica {
  nodos: NodoGrafoFabrica[]
  temas: { id: string; rama: string; pilar: string }[]
  /** Enlaces `[[id]]` de las entradas escritas: [origen, destino]. */
  aristas: [string, string][]
  /** Posiciones del grafo general (entradas, `tema:`, `rama:` y `pilar:`). */
  posiciones: Record<string, [number, number]>
}

/**
 * Contrato del kit de aprendizaje: una RUTA por cuarto, partida en unidades y
 * lecciones, cada una atada a un tema de los pilares de la Biblioteca
 * (`rooms/biblioteca/pilares.ts`). Aquí solo van estructura e ids: los textos
 * (títulos, teoría) los pone cada cuarto desde su contenido traducido.
 */

/** Texto traducible: clave de i18n + fallback en español + variables. */
export interface TextoI18n {
  clave: string
  es: string
  vars?: Record<string, string>
}

/** Un paso de una solución: explicación corta y/o fórmula. */
export interface PasoEjercicio {
  texto?: TextoI18n
  tex?: string
}

/**
 * Cómo se responde:
 * - `numero`: un valor (se acepta cualquier expresión que valga lo mismo: 3/4 = 0.75).
 * - `expresion`: una expresión en `variable`, equivalente a la respuesta.
 * - `lista`: varios números separados por coma, sin importar el orden (raíces).
 * - `opcion`: elegir una de `opciones` (índice en `respuesta`).
 */
export type TipoRespuesta = 'numero' | 'expresion' | 'lista' | 'opcion'

export interface Ejercicio {
  /** Instrucción («Resuelve para x»). */
  pregunta: TextoI18n
  /** Enunciado en LaTeX, si lo hay. */
  tex?: string
  tipo: TipoRespuesta
  /** Respuesta canónica (expresión evaluable, lista «a, b» o índice de opción). */
  respuesta: string
  /** Cómo se escribe la respuesta para enseñarla (LaTeX). */
  respuestaTex: string
  /** Opciones en LaTeX (tipo `opcion`). */
  opciones?: string[]
  /** Variable de la expresión (tipo `expresion`). */
  variable?: string
  /** `integral`: se acepta cualquier primitiva (se compara su derivada con `integrando`). */
  comparar?: 'valor' | 'integral'
  integrando?: string
  /** Cálculo mental: sin teclado de notaciones ni vista previa. */
  mental?: boolean
  /** `lista` en orden fijo (x, y de un sistema) en vez de como conjunto. */
  ordenado?: boolean
  /** Tolerancia relativa para respuestas numéricas redondeadas. */
  tolerancia?: number
  pasos: PasoEjercicio[]
}

/** Generador aleatorio con semilla (ver `rng.ts`). */
export interface Rng {
  /** [0, 1). */
  sig(): number
  /** Entero en [a, b]. */
  entero(a: number, b: number): number
  /** Entero en [a, b] sin el cero. */
  noCero(a: number, b: number): number
  elegir<T>(lista: readonly T[]): T
}

export type Nivel = 1 | 2 | 3

export type Generador = (rng: Rng, nivel: Nivel) => Ejercicio

export interface Leccion {
  id: string
  /** Ids de generador (registro del cuarto); la ronda los alterna. */
  generadores: string[]
  /** Tema de `pilares.ts` si no es el de su unidad (estadística dentro de probabilidad). */
  temaPilar?: string
  /** Sección del cuarto donde se practica con la herramienta real. */
  herramienta?: string
}

export interface Unidad {
  id: string
  /** Tema de `pilares.ts` (p. ej. `mat-algebra`). */
  temaPilar: string
  lecciones: Leccion[]
}

export interface Ruta {
  /** Quién la lleva: el id de la plantilla del cuarto (`computo`). */
  ambito: string
  /** Pilar de la Biblioteca (`matematicas`). */
  pilarId: string
  unidades: Unidad[]
}

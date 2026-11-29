export type TipoObra = 'pintura' | 'escultura' | 'libro' | 'musica'

export type SalaId =
  | 'renacimiento'
  | 'barroco'
  | 'romanticismo'
  | 'impresionismo'
  | 'asia'
  | 'americas'
  | 'escultura'
  | 'letras'
  | 'musica'

/** Una obra de la colección curada; lo que se traduce vive en `TextosColeccion`. */
export interface Obra {
  id: string
  tipo: TipoObra
  sala: SalaId
  /** Nombre en español; cada idioma puede reescribirlo (`TextosColeccion.autores`). */
  autor: string
  /**
   * Año en formato neutro: `~` = hacia, `S15` = siglo XV, sufijo `aC` = antes de
   * Cristo (`~1200–900aC`). Lo pinta `formatoAnio` con las reglas del idioma.
   */
  anio: string
  /** Miniatura de 960 px en Wikimedia Commons (libros y música: portada o retrato). */
  img: string
  /** Página del archivo en Commons, con su licencia y autoría. */
  fuente: string
  licencia: string
  audio?: string
  fuenteAudio?: string
  licenciaAudio?: string
  /** Consulta para el catálogo de Project Gutenberg. */
  gutenberg?: string
}

export interface FormatoAnio {
  circa: (t: string) => string
  /** Siglo o rango de siglos con números arábigos (`'15'`, `'15–16'`). */
  siglo: (n: string) => string
  aC: (t: string) => string
}

export interface TextosColeccion {
  salas: Record<SalaId, [nombre: string, descripcion: string]>
  obras: Record<string, [titulo: string, nota: string]>
  /** Autores cuyo nombre cambia en este idioma (clave: el nombre en español). */
  autores: Record<string, string>
  anio: FormatoAnio
}

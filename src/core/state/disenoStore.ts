import { create } from 'zustand'
import {
  db,
  type DisenoRoom,
  type EnlaceObjetoApp,
  type FondoImagen,
  type ObjetoCuarto,
  type TemaPropio,
} from '../data/db'
import { apoyoEn, NIVEL_SUELO, recolocarApoyado, superficiesDeObjeto, TIPOS_ENCIMA } from '../house/apoyos'
import { claveEntrada, piezasEntrada } from '../house/formasEntrada'
import { guardarSeparacion, separarCompuestos } from '../house/separarCompuestos'
import { claveLS, esDemo, esDemoAutor } from '../edicion'
import { esAppNativa } from '../plataforma'
import { esGamaBaja } from '../gamaDispositivo'
import { filaSeed } from '../data/sync/syncables'
import { esMueblePrincipal } from '../house/muebles'
import {
  aplicarOverridesTema,
  aplicarTemasUsuario,
  baseDe,
  getTema,
  type Tema,
  type TemaClave,
  type TemaOverride,
} from '../house/temas'
import {
  getEstilo,
  configDeEstilo,
  type EstiloVisualId,
  type EfectosConfig,
  type EfectoId,
  type EfectoEstado,
} from '../house/estilos'
import type { PisoTipoId } from '../house/pisos'
import type { TechoTipoId, TechoFormaId, TechoParams, TechoCeldaForma } from '../house/techos'
import { techoSugeridoPorTema, TECHO_PARAMS_DEFAULT } from '../house/techos'
import type { FondoId, FamiliaAnimId } from '../house/fondos'
import { fondoSugeridoPorTema, esFamiliaAnim } from '../house/fondos'
import { CATS_RETIRADAS, RECURSOS } from '../house/recursos'
import { MODELOS } from '../house/modelosRecursos'
import {
  META_ESPECIAL_PLANTILLA,
  TIPO_LIBRERO_LIBRO,
  TIPO_GLOBO,
  TIPO_PERIODICO,
  TIPO_ESTANTERIA_HERR,
  TIPO_LAPTOP,
  TIPO_GUITARRA,
  TIPO_SILLON,
  TIPO_CAJA_FUERTE,
} from '../house/especialesPlantillaMeta'
import {
  MAPA_SUPERFICIE_DEFAULT,
  MAPA_SUPERFICIE_ID,
  parseMapaSuperficieRow,
  serializarMapaSuperficie,
  type MapaSuperficieAjustes,
} from '../house/mapaSuperficie'
import { AGUA_ALTURA_LOCAL } from '../house/walls'
import type { GrupoAccion } from './accionCuartoStore'
import { useFlotador, TIPO_FLOTADOR, NOMBRE_FLOTADOR, COLOR_FLOTADOR } from './flotadorStore'
import type { AjusteFondoImagen } from '../house/fondosImagen'
import { AJUSTE_FONDO_DEFAULT, ajusteADb, medirImagen } from '../house/fondosImagen'
import { useCuartos } from './cuartosStore'
import { useAjustes } from './ajustesStore'
import { useAsistentes } from './asistentesStore'
import type { Pieza3D, MascotaId } from '../chat/mascotas'
import type { Mueble } from '../muebles/tipos'
import type { AnimacionModelo } from '../house/animacion'
import { aplicarCuerpoPreset, type CuerpoPreset } from '../house/cuerpos'
import { ATUENDO_POR_TEMA, esAtuendoDeTema, ropaSinTemaLimpia } from '../house/atuendos'
import {
  ESCALA_DEFAULT,
  parseRopa,
  serializarRopa,
  type ExpresionId,
  type PeinadoId,
  type AjustePrenda,
  type PrendaId,
  type Ropa,
} from '../house/apariencia'
import { useLayout, roomWorldPos, cuartoEnMundo } from './layoutStore'
import { footprintCells, FOOTPRINT_DEFAULT, cellId, tileOcupado, SIZE, SIZE_DEFAULT } from '../house/walls'
import { remapearFormasOffTrasAncla } from '../house/formasLoseta'
import { celdasConexas } from '../house/techoCeldas'
import { tGlobal } from '../i18n/useT'

/** Color por defecto de un cuarto (su color de instancia, o gris si no existe). */
const colorCuarto = (roomId: string): string =>
  useCuartos.getState().cuartos.find((c) => c.id === roomId)?.color ?? '#94a3b8'

/** roomId sentinela donde se persiste el tema global de la casa. */
const TEMA_ROW = '__tema__'
/** roomId sentinela del estilo de render (`nombre` = estilo, `color` = '1'|'0' efectos). */
const ESTILO_ROW = '__estilo__'
/** Prefijo de las filas centinela con la personalización de cada tema (`__tema_ov_<id>__`). */
const TEMA_OV_PREFIX = '__tema_ov_'
const temaOvRow = (id: TemaClave) => `${TEMA_OV_PREFIX}${id}__`
/** Prefijo de las filas centinela con cada tema creado por el usuario (`__tema_def_<id>__`). */
const TEMA_DEF_PREFIX = '__tema_def_'
const temaDefRow = (id: TemaClave) => `${TEMA_DEF_PREFIX}${id}__`
/** roomId sentinela con la lista de temas de fábrica que el usuario borró. */
const TEMAS_OCULTOS_ROW = '__temas_ocultos__'
/**
 * roomId sentinela del fondo de cielo (`nombre` = id, `color` = animaciones).
 * `color`: '0' = apagadas; con decimales ('0.60') = intensidad; '1' a secas = fila
 * antigua, anterior al slider → se lee como la intensidad por defecto.
 */
const FONDO_ROW = '__fondo__'
/** Intensidad inicial de las microanimaciones (≈ la densidad que había antes del slider). */
export const ANIM_INTENSIDAD_DEFAULT = 0.6
/**
 * roomId sentinela del fondo de la pantalla de inicio (`PanelCuartosRapido`).
 * `muebleColor` = id de la imagen en `fondosImagen` (la MISMA galería que el cielo),
 * `color` = atenuación del velo con dos decimales.
 */
const PANTALLA_ROW = '__pantalla__'
/**
 * El fondo del panel se ve tal cual: quien lo tapa son las tarjetas, que llevan
 * fondo sólido. El velo queda de rescate para fotos que compliquen la lectura.
 */
export const PANTALLA_ATENUACION_DEFAULT = 0
/** roomId sentinela donde se persiste el tipo de piso de la casa. */
const PISO_TIPO_ROW = '__piso_tipo__'
const TECHO_TIPO_ROW = '__techo_tipo__'
/** roomId sentinela de la mascota (lo gestiona mascotaStore; aquí solo se ignora). */
const MASCOTA_ROW = '__mascota__'
/** roomId de objetos LIBRES sobre el mapa (x,z en coordenadas de mundo). */
export const MAPA_ROOM = '__mapa__'
/** ¿El objeto es un objeto libre del mapa (no pertenece a un cuarto)? */
export const esObjetoMapa = (o: ObjetoCuarto) => o.roomId === MAPA_ROOM
/** roomId de la BIBLIOTECA del inventario: objetos plantilla que NO se renderizan ni colisionan. */
const LIBRERIA_ROOM = '__libreria__'
/** ¿El objeto pertenece a la biblioteca del inventario (no está en la casa)? */
export const esObjetoLibreria = (o: ObjetoCuarto) => o.roomId === LIBRERIA_ROOM

/**
 * «La biblioteca ya se sembró». La versión del sufijo la sube la propia siembra
 * cuando cambia el catálogo base (v14 retiró las carpetas anticuadas); la siembra
 * deduplica y migra lo previo, así que subirla es seguro.
 */
export const SEED_LIBRERIA = claveLS('mh_libreria_seeded_v14')

/**
 * Colores del avatar por defecto (estilo Roblox): los de la app — piel amarilla,
 * playera roja y pantalón morado (rojo y morado del logo).
 * Se sobreescriben con los datos guardados en DB.
 */
export const AVATAR_DEFAULT = {
  cabeza: '#ffd23b',
  torso: '#f53b4b',
  piernas: '#b36bfb',
}

/** Una prenda a medida puesta: copia de la geometría + `refId` al guardarropa. */
export interface PrendaCustomPuesta {
  /** id de la prenda en el guardarropa (para saber si está puesta y refrescarla). */
  refId: number
  nombre?: string
  piezas: Pieza3D[]
}

/** Un tatuaje propio puesto: copia de la imagen + `refId` a su diseño, y dónde va. */
export interface TatuajePuesto extends AjustePrenda {
  refId: number
  nombre?: string
  /** Data URL de la imagen (PNG/WebP con transparencia). */
  imagen: string
}

/** Apariencia completa del personaje principal (colores + tamaño + ropa + forma 3D). */
export interface Avatar {
  /** Nombre del personaje principal (vacío = "Tú" por defecto). */
  nombre?: string
  cabeza: string
  torso: string
  piernas: string
  /** Tamaño del personaje (1 = normal). */
  escala: number
  /** Prendas que lleva puestas. */
  ropa: Ropa
  /** Prendas a medida puestas (del guardarropa). */
  ropaCustom?: PrendaCustomPuesta[]
  /** Tatuajes propios puestos (dibujados o subidos). */
  tatuajesCustom?: TatuajePuesto[]
  /** Ropa que llevaba antes de que el tema de la casa lo vistiera (se repone al quitar el tema). */
  ropaSinTema?: Ropa
  /** Expresión del rostro dibujado (ojos + boca) del cuerpo base. */
  expresion?: ExpresionId
  /** Imagen de rostro subida por el usuario (tapa el frente de la cabeza). */
  rostro?: Blob
  /** Peinado dibujado sobre la cabeza del cuerpo base. */
  peinado?: PeinadoId
  /** Color del pelo. */
  peloColor?: string
  /** Forma integrada (mago/gato/perro/búho/robot) como cuerpo del avatar. */
  forma?: MascotaId
  /** Color del cuerpo con `forma` (vacío = el propio de la forma, `COLOR_FORMA`). */
  formaColor?: string
  /**
   * Qué preset de `CUERPOS_PRESET` (o `'base'`) originó `modelo3d`, mientras no
   * se edite (pieza movida/recoloreada, pose aplicada): así el ícono y la
   * animación de marcha saben qué cuerpo concreto es. Se limpia en cualquier
   * edición posterior.
   */
  cuerpoPresetId?: string
  /** Forma 3D descrita a la IA (gana a los cubos de colores). */
  modelo3d?: Pieza3D[]
  /** Modelo .glb subido por el usuario (gana a modelo3d y a los cubos). */
  modeloGlb?: Blob
  /** Animación del personaje (preset idle y/o poses de sus piezas). */
  animacion?: AnimacionModelo
}

/** Avatar por defecto (colores base, tamaño normal, sin ropa ni forma propia). */
const AVATAR_INICIAL: Avatar = { ...AVATAR_DEFAULT, escala: ESCALA_DEFAULT, ropa: {} }

/**
 * Estado de diseño visual: colores de cuartos y avatar.
 * Lo leen Room3D y Character para pintar la escena 3D en tiempo real.
 * Se carga desde DB al iniciar y se persiste al cambiar.
 */
interface DisenoState {
  /** color por roomId, vacío = usar el default del módulo */
  roomColors: Record<string, string>
  /** nombres personalizados por roomId, vacío = usar el nombre del módulo */
  roomNames: Record<string, string>
  /** Material de piso por cuarto (solo si el usuario personalizó). null = color/imagen custom. */
  roomPisoTipos: Record<string, PisoTipoId | null>
  /** Color de piso custom por cuarto (cuando roomPisoTipos[id] === null y no hay imagen). */
  roomPisoColors: Record<string, string>
  /** URL de objeto (objeto URL) de la imagen de piso guardada por cuarto (activa o no). */
  roomPisoImagenes: Record<string, string>
  /** true = la imagen está siendo mostrada en el piso del cuarto. */
  roomPisoImagenActiva: Record<string, boolean>
  /** Modo de repetición de la imagen de piso: 'x1' | 'x2' | 'x4'. */
  roomPisoImagenAjuste: Record<string, string>
  /**
   * Material del piso EXTERIOR de las celdas con forma (triángulo/círculo) por cuarto.
   * PisoTipoId = textura, null = color sólido (roomPisoExtColors), ausente = jardín.
   */
  roomPisoExtTipos: Record<string, PisoTipoId | null>
  /** Color del piso exterior cuando roomPisoExtTipos[id] === null. */
  roomPisoExtColors: Record<string, string>
  /** Techo por cuarto: material (null = color del cuarto). Ausente = heredar el global. */
  roomTechoTipos: Record<string, TechoTipoId | null>
  /** Tinte de color del techo por cuarto (ausente = color nativo del material). */
  roomTechoColors: Record<string, string>
  /** Object URL de la imagen de techo guardada por cuarto (activa o no). */
  roomTechoImagenes: Record<string, string>
  /** true = la imagen está siendo mostrada en el techo del cuarto. */
  roomTechoImagenActiva: Record<string, boolean>
  /** Modo de repetición de la imagen de techo: 'x1' | 'x2' | 'x4'. */
  roomTechoImagenAjuste: Record<string, string>
  /** Object URL de la imagen de muro guardada por arista. Clave: `${roomId}::${edgeKey}`. */
  roomMuroImagenes: Record<string, string>
  /** true = la imagen está siendo mostrada en ese muro. Clave: `${roomId}::${edgeKey}`. */
  roomMuroImagenActiva: Record<string, boolean>
  /** Modo de repetición de la imagen de muro: 'x1' | 'x2' | 'x4'. Clave: `${roomId}::${edgeKey}`. */
  roomMuroImagenAjuste: Record<string, string>
  /** Forma del techo por cuarto (ausente = plano). */
  roomTechoFormas: Record<string, TechoFormaId>
  /** Parámetros editables de la forma del techo por cuarto (ausente = valores por defecto). */
  roomTechoParams: Record<string, TechoParams>
  /** Forma de techo POR CELDA: roomId → (offKey `offCol,offRow` → forma). Fabricación por rejilla. */
  roomTechoFormasCelda: Record<string, Record<string, TechoCeldaForma>>
  /** Extensiones de techo (celdas absolutas fuera del footprint del cuarto). */
  roomTechoExtra: Record<string, import('../house/walls').Cell[]>
  /** objetos colocados (muebles permanentes + decoración) */
  objetos: ObjetoCuarto[]
  /** objeto que se está arrastrando dentro de un cuarto (modo edición) */
  draggingObjeto: number | null
  /** IDs de objetos seleccionados para agrupar (siempre del mismo roomId). */
  seleccion: number[]
  /** Offsets de cada miembro del grupo respecto al objeto arrastrado (se calculan al iniciar el drag). */
  dragGroupOffsets: Record<number, { x: number; z: number }>
  /** El arrastre en curso es "cargarlo" caminando (herramienta mover): se dibuja
   * elevado sobre la cabeza en vez del leve levantón del arrastre con mouse. */
  arrastreElevado: boolean
  avatar: Avatar
  /** tema estacional global de la casa; null = sin tema (se controla en el editor de mapa) */
  temaGlobal: TemaClave | null
  /** Personalizaciones del usuario por tema (colores, materiales, luz, niebla). */
  temasOverrides: Partial<Record<TemaClave, TemaOverride>>
  /** Temas creados por el usuario (p. ej. con la IA). */
  temasUsuario: Tema[]
  /** Temas de fábrica que el usuario borró del selector. */
  temasOcultos: string[]
  /** Contador que cambia al editar un tema; los componentes de escena lo observan para refrescar. */
  temaRev: number
  /** estilo de render ACTIVO del mapa 3D (derivado del tema o de "sin tema") */
  estiloVisual: EstiloVisualId
  /** postprocesado ACTIVO (derivado del tema o de "sin tema") */
  efectosVisuales: boolean
  /** ajuste fino ACTIVO de efectos (on/off + intensidad por efecto) */
  efectosConfig: EfectosConfig
  /** estilo/efectos que se usan cuando NO hay tema activo */
  estiloSinTema: EstiloVisualId
  efectosSinTema: boolean
  efectosConfigSinTema: EfectosConfig
  /** estilo de techo global; null = color de cada cuarto */
  techoTipo: TechoTipoId | null
  /** fondo de cielo; `auto` = ciclo día/noche, `color_fijo` = color sólido sin cambio horario */
  fondoId: FondoId
  /** Color sólido cuando fondoId = 'color_fijo' (no varía con la hora). */
  fondoColorFijo: string
  /** Imagen personalizada activa (null = usar fondoId preset). */
  fondoImagenActivo: number | null
  /** Galería de fondos con imagen guardados localmente. */
  fondosImagen: FondoImagen[]
  /** Galería propia de la pantalla de inicio (aparte de la del fondo de cielo). */
  fondosPanel: FondoImagen[]
  /** Fondo de la pantalla de inicio: id dentro de `fondosPanel` (null = sin fondo). */
  panelFondoId: number | null
  /** Velo sobre ese fondo (0–1); arranca en 0, la foto se ve tal cual. */
  panelFondoAtenuacion: number
  /** Temas propios del usuario (tema base + personalización + fondo, con nombre). */
  temasPropios: TemaPropio[]
  /** microanimaciones de fondo (cometas, dragones, nieve, etc.) */
  animacionesFondo: boolean
  /** Intensidad de las microanimaciones (0.1–1): cantidad y discreción de los elementos. */
  animacionesIntensidad: number
  /** Microanimaciones elegidas a mano; null = automáticas (las que sugiere el fondo). */
  animacionesIds: FamiliaAnimId[] | null
  /** Papel del croquis, rejilla y base del mapa 3D. */
  mapaSuperficie: MapaSuperficieAjustes
  cargado: boolean
  cargar: () => Promise<void>
  setTemaGlobal: (tema: TemaClave | null) => Promise<void>
  /** Sobreescribe campos de un tema (merge profundo con lo ya guardado). */
  setTemaOverride: (tema: TemaClave, patch: TemaOverride) => Promise<void>
  /** Restaura un tema a sus valores originales (borra la personalización). */
  resetTema: (tema: TemaClave) => Promise<void>
  /** Guarda un tema nuevo del usuario y lo pone como tema de la casa. */
  crearTema: (def: Tema) => Promise<void>
  /** Borra un tema: el del usuario desaparece; el de fábrica se oculta del selector. */
  borrarTema: (id: TemaClave) => Promise<void>
  /** Vuelve a mostrar los temas de fábrica borrados. */
  restaurarTemasFabrica: () => Promise<void>
  setEstiloVisual: (estilo: EstiloVisualId) => Promise<void>
  setEfectosVisuales: (activo: boolean) => Promise<void>
  /** Ajusta un efecto individual (on/off + intensidad) del contexto activo (tema o sin-tema). */
  setEfecto: (id: EfectoId, estado: EfectoEstado) => Promise<void>
  setFondoId: (fondo: FondoId) => Promise<void>
  /** Activa el fondo de color sólido fijo con el color dado. */
  setFondoColorFijo: (color: string) => Promise<void>
  setFondoImagenActivo: (id: number | null) => Promise<void>
  agregarFondoImagen: (
    blob: Blob,
    nombre: string,
    ajuste?: AjusteFondoImagen,
  ) => Promise<number>
  actualizarFondoImagen: (
    id: number,
    patch: Partial<Pick<FondoImagen, 'nombre' | 'ajusteX' | 'ajusteY' | 'escala'>>,
  ) => Promise<void>
  eliminarFondoImagen: (id: number) => Promise<void>
  /** Sube una imagen a la galería de la pantalla de inicio y la estrena. */
  agregarFondoPanel: (blob: Blob, nombre: string) => Promise<number>
  eliminarFondoPanel: (id: number) => Promise<void>
  /** Fija el fondo de la pantalla de inicio (null = sin fondo). */
  setPanelFondo: (id: number | null, atenuacion: number) => Promise<void>
  /** Congela el tema actual (con su personalización y su fondo) con un nombre. */
  guardarTemaPropio: (nombre: string) => Promise<void>
  /** Vuelve a poner un tema propio: tema base, personalización y fondo. */
  aplicarTemaPropio: (id: number) => Promise<void>
  eliminarTemaPropio: (id: number) => Promise<void>
  setAnimacionesFondo: (activo: boolean) => Promise<void>
  setAnimacionesIntensidad: (valor: number) => Promise<void>
  /** Fija las microanimaciones a mano (null = volver a las del fondo). */
  setAnimacionesIds: (ids: FamiliaAnimId[] | null) => Promise<void>
  setMapaSuperficie: (ajustes: MapaSuperficieAjustes) => Promise<void>
  setTechoTipo: (tipo: TechoTipoId | null) => Promise<void>
  setRoomColor: (roomId: string, color: string) => Promise<void>
  setRoomName: (roomId: string, nombre: string) => Promise<void>
  setRoomPisoTipo: (roomId: string, tipo: PisoTipoId | null) => Promise<void>
  setRoomPisoColor: (roomId: string, color: string) => Promise<void>
  /** Sube y activa una imagen de piso nueva (blob). Reemplaza la anterior si existía. */
  subirRoomPisoImagen: (roomId: string, blob: Blob) => Promise<void>
  /** Activa la imagen guardada para este cuarto (sin re-subir). */
  activarRoomPisoImagen: (roomId: string) => Promise<void>
  /** Desactiva la imagen (la imagen sigue guardada) sin borrarla. */
  desactivarRoomPisoImagen: (roomId: string) => Promise<void>
  /** Elimina permanentemente la imagen de piso del cuarto. */
  eliminarRoomPisoImagen: (roomId: string) => Promise<void>
  /** Cambia el modo de ajuste/repetición de la imagen de piso. */
  setRoomPisoImagenAjuste: (roomId: string, ajuste: string) => Promise<void>
  resetRoomPiso: (roomId: string) => Promise<void>
  /** Fija el material del piso EXTERIOR de las celdas con forma (null = color sólido). */
  setRoomPisoExtTipo: (roomId: string, tipo: PisoTipoId | null) => Promise<void>
  /** Fija el color del piso exterior (celdas con forma); pasa a modo color sólido. */
  setRoomPisoExtColor: (roomId: string, color: string) => Promise<void>
  /** Quita la personalización del piso exterior (vuelve al jardín por defecto). */
  resetRoomPisoExt: (roomId: string) => Promise<void>
  /** Fija el material del techo del cuarto (null = color del cuarto). */
  setRoomTechoTipo: (roomId: string, tipo: TechoTipoId | null) => Promise<void>
  /** Fija el tinte de color del techo del cuarto (null = quitar tinte). */
  setRoomTechoColor: (roomId: string, color: string | null) => Promise<void>
  /** Sube y activa una imagen de techo nueva (blob). Reemplaza la anterior si existía. */
  subirRoomTechoImagen: (roomId: string, blob: Blob) => Promise<void>
  /** Activa la imagen guardada para este techo (sin re-subir). */
  activarRoomTechoImagen: (roomId: string) => Promise<void>
  /** Desactiva la imagen del techo (sigue guardada) sin borrarla. */
  desactivarRoomTechoImagen: (roomId: string) => Promise<void>
  /** Elimina permanentemente la imagen de techo del cuarto. */
  eliminarRoomTechoImagen: (roomId: string) => Promise<void>
  /** Cambia el modo de ajuste/repetición de la imagen de techo. */
  setRoomTechoImagenAjuste: (roomId: string, ajuste: string) => Promise<void>
  /** Sube y activa una imagen de muro (arista) nueva (blob). Reemplaza la anterior si existía. */
  subirRoomMuroImagen: (roomId: string, clave: string, blob: Blob) => Promise<void>
  /** Activa la imagen guardada para ese muro (sin re-subir). */
  activarRoomMuroImagen: (roomId: string, clave: string) => Promise<void>
  /** Desactiva la imagen del muro (sigue guardada) sin borrarla. */
  desactivarRoomMuroImagen: (roomId: string, clave: string) => Promise<void>
  /** Elimina permanentemente la imagen de ese muro. */
  eliminarRoomMuroImagen: (roomId: string, clave: string) => Promise<void>
  /** Cambia el modo de ajuste/repetición de la imagen del muro. */
  setRoomMuroImagenAjuste: (roomId: string, clave: string, ajuste: string) => Promise<void>
  /** Fija la forma del techo del cuarto. */
  setRoomTechoForma: (roomId: string, forma: TechoFormaId) => Promise<void>
  /** Ajusta uno o varios parámetros de la forma del techo del cuarto. */
  setRoomTechoParam: (roomId: string, patch: Partial<TechoParams>) => Promise<void>
  /** Fija (o limpia con null) la forma de techo de UNA celda del cuarto (fabricación por rejilla). */
  setRoomTechoCeldaForma: (roomId: string, offKey: string, forma: TechoCeldaForma | null) => Promise<void>
  /** Repone colores, pisos y techos por cuarto de golpe (deshacer/rehacer de la pestaña Mapa). */
  restaurarDisenoCuartos: (c: DisenoCuartos) => Promise<void>
  /**
   * Renumera las claves del techo por celda cuando el cuarto cambia de ancla o footprint
   * (crecer/encoger): van por offset igual que `formasCelda`, así que sin esto el techo se
   * quedaría en la celda equivocada. La llama layoutStore al reanclar.
   */
  remapearTechoCeldas: (
    roomId: string,
    anchorAntes: import('../house/walls').Cell,
    fpAntes: import('../house/walls').Footprint,
    anchorDespues: import('../house/walls').Cell,
    fpDespues: import('../house/walls').Footprint,
  ) => Promise<void>
  /** Extiende el techo una línea completa (toda una dirección) sobre cuartos vecinos. */
  addTechoLinea: (roomId: string, celdas: import('../house/walls').Cell[]) => Promise<void>
  /** Retrae una línea completa (borde) de extensión del techo. */
  removeTechoLinea: (roomId: string, celdas: import('../house/walls').Cell[]) => Promise<void>
  /** Desplaza coordenadas absolutas de techoExtra (al expandir/contraer mapa al O/N). */
  desplazarTechoExtra: (dc: number, dr: number) => Promise<void>
  /** Elimina techos en el borde que se contrae y desplaza el resto. */
  ajustarTechoEnContraccion: (dir: 'N' | 'S' | 'E' | 'O') => Promise<void>
  /** Quita celdas de techo fuera de la rejilla tras contraer al E/S. */
  podarTechoExtra: (gridCols: number, gridRows: number) => Promise<void>
  /** Quita la personalización de techo del cuarto (vuelve a heredar el global y plano). */
  resetRoomTecho: (roomId: string) => Promise<void>
  /** Agrega un objeto al cuarto (posición opcional). Devuelve el id del objeto creado. */
  addObjeto: (
    roomId: string,
    tipo: string,
    color: string,
    plantillaId?: string,
    pos?: { x: number; z: number },
    /** Campos extra que se guardan en la misma escritura (un mueble del taller). */
    extra?: Partial<ObjetoCuarto>,
  ) => Promise<number>
  /** Asigna (o quita, con null) la plantilla/app de un objeto. */
  setObjetoPlantilla: (id: number, plantillaId: string | null) => Promise<void>
  /** Asigna (o quita, con null) el enlace web de un objeto; `nombre` renombra el objeto de paso. */
  setObjetoEnlace: (id: number, url: string | null, nombre?: string) => Promise<void>
  /** Asigna (o quita, con null) el programa del equipo de un objeto; excluyente con el enlace web. */
  setObjetoPrograma: (id: number, ruta: string | null, nombre?: string) => Promise<void>
  /**
   * Asigna (o quita, con null) la entrada de app a la que lleva un objeto;
   * excluyente con web y programa. Una entrada vive en UN solo objeto: se suelta
   * de cualquier otro de la casa (el que solo existía por ella se borra).
   */
  setObjetoEnlaceApp: (id: number, e: EnlaceObjetoApp | null, nombre?: string) => Promise<void>
  /** Apoya el objeto en el nivel `nivel` de su mueble (null = bajarlo al piso). */
  setObjetoApoyo: (id: number, nivel: number | null) => Promise<void>
  /** Apoya en el mueble de debajo lo recién sembrado que la siembra deja encima (monitor, TV…). */
  asentarSobreMuebles: (ids: number[]) => Promise<void>
  /** Un compuesto suelta sus partes como objetos propios (`house/separables.ts`); idempotente. */
  separarCompuesto: (id: number) => Promise<void>
  /** Escribe campos sueltos de un objeto (estado + BD) sin tocar lo apoyado en él (el grupo de un estante). */
  parcharObjeto: (id: number, patch: Partial<ObjetoCuarto>) => Promise<void>
  /** Carpeta del enlace del objeto en «Tu navegador → Sitios»; null = la de su dominio. */
  setObjetoCarpetaWeb: (id: number, clave: string | null) => Promise<void>
  /** Agrega un objeto LIBRE sobre el mapa (editor de mapa, inventario completo). */
  addObjetoMapa: (tipo: string, color: string) => Promise<void>
  /** Alberca: siembra su dona flotadora al llenarla de agua y la retira al vaciarla. */
  sincronizarFlotadorAlberca: (roomId: string, hayAgua: boolean) => Promise<void>
  /** Crea un objeto construido con geometría básica. `roomId` = destino elegido (mapa o cuarto). Devuelve su id. */
  addObjetoPiezas: (
    piezas: Pieza3D[],
    color: string,
    roomId?: string,
    grupoAccion?: GrupoAccion,
  ) => Promise<number>
  /** Crea un objeto con un modelo .glb subido por el usuario. `roomId` = destino elegido. Devuelve su id. */
  addObjetoGlb: (glb: Blob, color: string, roomId?: string) => Promise<number>
  /** Reemplaza el contenido de un objeto por un modelo .glb subido por el usuario. */
  setObjetoModeloGlb: (id: number, glb: Blob) => Promise<void>
  /** Foto de un cuadro especial o espectacular; undefined = quitarla. */
  setObjetoFoto: (id: number, foto: Blob | undefined) => Promise<void>
  /** Texto de un anuncio (espectacular/letreros); vacío = texto de muestra. */
  setObjetoTexto: (id: number, texto: string) => Promise<void>
  /** Siembra en la BIBLIOTECA los objetos base del catálogo que falten. Devuelve cuántos añadió. */
  sembrarLibreriaBase: () => Promise<number>
  /** Crea un objeto en la BIBLIOTECA dentro de una categoría/carpeta. Devuelve su id. */
  addObjetoLibreria: (
    tipo: string,
    color: string,
    categoria: string,
    piezas?: Pieza3D[],
    grupoAccion?: GrupoAccion,
  ) => Promise<number>
  /** Coloca en el mundo una copia (instancia) de un objeto de la biblioteca. `pos` = coords de mundo (omitida = posición por defecto); `roomId` = destino elegido. Devuelve su id. */
  instanciarObjetoEnMapa: (
    libId: number,
    pos?: { x: number; z: number },
    roomId?: string,
  ) => Promise<number | null>
  /** Renombra una carpeta (categoría) de la biblioteca en todos sus objetos. */
  renombrarCategoriaLibreria: (oldCat: string, newCat: string) => Promise<void>
  /** Aplica categoría+orden a varios objetos de biblioteca de una vez (drag & drop). */
  reordenarLibreria: (cambios: { id: number; categoria: string; orden: number }[]) => Promise<void>
  /**
   * Reemplaza las piezas de un objeto construido con geometría básica.
   * `grupoAccion`: 'ninguno' limpia la clasificación previa; `undefined`/`null`
   * la deja intacta (una regeneración sin clasificación no debe pisar una
   * corrección manual ya hecha en el editor).
   */
  setObjetoPiezas: (
    id: number,
    piezas: Pieza3D[],
    grupoAccion?: GrupoAccion | 'ninguno' | null,
  ) => Promise<void>
  /** Convierte un objeto existente a piezas editables (guarda su tipo para restaurarlo). */
  convertirObjetoAPiezas: (id: number, piezas: Pieza3D[]) => Promise<void>
  /** Devuelve un objeto convertido a su modelo original (predeterminado). */
  restaurarObjetoPredeterminado: (id: number) => Promise<void>
  /** Corrige a mano el grupo de acción (sentarse/acostarse/conducir) de un objeto; null = quitarlo. */
  setObjetoGrupoAccion: (id: number, grupo: GrupoAccion | null) => Promise<void>
  /** Pone el nombre personalizado de un objeto (vacío = quitarlo). */
  setObjetoNombre: (id: number, nombre: string) => Promise<void>
  /**
   * Guarda junto al objeto la receta del taller de muebles con la que se
   * generaron sus piezas. Es lo que permite reabrirlo y volver a ajustar sus
   * medidas en vez de tener que rehacerlo.
   */
  setObjetoMueble: (id: number, mueble: Mueble | undefined) => Promise<void>
  toggleSeleccion: (id: number) => void
  clearSeleccion: () => void
  /** Agrupa los objetos en `seleccion` (deben ser del mismo roomId). */
  agrupar: () => Promise<void>
  /** Rompe el grupo: quita grupoId de todos sus miembros. */
  desagrupar: (grupoId: string) => Promise<void>
  setObjetoColor: (id: number, color: string) => Promise<void>
  /** Segundo color de un mueble detallado (undefined = volver al de fábrica). */
  setObjetoColor2: (id: number, color2: string | undefined) => Promise<void>
  setObjetoRotacion: (id: number, rotY: number) => Promise<void>
  /** Fija la rotación de un objeto en un eje (grados 0-359). x/z = inclinar, y = girar. */
  setObjetoRotEje: (id: number, eje: 'x' | 'y' | 'z', grados: number) => Promise<void>
  /** Fija la altura extra (levantar/flotar) de un objeto, en unidades. */
  setObjetoAltura: (id: number, y: number) => Promise<void>
  /** Fija el tamaño (escala) de un objeto colocado. */
  setObjetoEscala: (id: number, escala: number) => Promise<void>
  /** Fija la intensidad de los efectos (agua/luz/velocidad) de un objeto especial. */
  setObjetoFx: (id: number, fx: number) => Promise<void>
  /** Fija (o quita, con undefined) la animación de un objeto colocado. */
  setObjetoAnimacion: (id: number, anim: AnimacionModelo | undefined) => Promise<void>
  /** Marca que alimentaron o acariciaron un objeto con el preset «Dale vida». */
  setObjetoVida: (id: number, patch: { vidaComidaEn?: number; vidaMimoEn?: number }) => Promise<void>
  /** Devuelve un objeto a un estado anterior completo (lo usa deshacer/rehacer). */
  restaurarObjeto: (o: ObjetoCuarto) => Promise<void>
  /** Mueve un objeto a (x,z) relativo al centro del cuarto (solo estado); `extra` = el apoyo en vivo. */
  setObjetoPos: (
    id: number,
    x: number,
    z: number,
    extra?: Pick<ObjetoCuarto, 'y' | 'apoyoId' | 'apoyoNivel'>,
  ) => void
  /** Fija y PERSISTE posición+rumbo de un objeto sin reasignarlo de cuarto (estacionar un vehículo). */
  setObjetoPose: (id: number, x: number, z: number, rotY: number) => Promise<void>
  /** Desplaza (dx,dz) un objeto y su grupo, acotado a su cuarto, y PERSISTE de inmediato (flechas del modo mover-objetos). */
  nudgeObjeto: (id: number, dx: number, dz: number) => Promise<void>
  /** Reescala las posiciones de los objetos libres del mapa al cambiar el tamaño de celda. */
  reescalarObjetosMapa: (factor: number) => Promise<void>
  /** `elevado`: el arrastre es "cargarlo" caminando, no un drag de mouse (ver `arrastreElevado`). */
  startObjetoDrag: (id: number, elevado?: boolean) => void
  endObjetoDrag: () => Promise<void>
  removeObjeto: (id: number) => Promise<void>
  /** Marca un objeto como punto de entrada del cuarto (solo uno por cuarto). */
  setObjetoPrincipal: (id: number) => Promise<void>
  /** Fija el nombre del personaje principal. */
  setAvatarNombre: (nombre: string) => Promise<void>
  setAvatarColor: (
    parte: 'cabeza' | 'torso' | 'piernas',
    color: string,
  ) => Promise<void>
  /** Fija el tamaño (escala) del personaje principal. */
  setAvatarEscala: (escala: number) => Promise<void>
  /**
   * Pone (con color) o quita (null) una prenda del personaje principal. Cambiar
   * el color conserva su colocación; `ajuste` la mueve (tatuajes).
   */
  setAvatarPrenda: (prenda: PrendaId, color: string | null, ajuste?: AjustePrenda) => Promise<void>
  /**
   * Color de piel del cuerpo base (cabeza y brazos). El torso y las piernas que
   * iban «desnudos» (del mismo color que la piel) la siguen.
   */
  setAvatarPiel: (color: string) => Promise<void>
  /** Reemplaza TODA la ropa puesta (aplicar un atuendo completo de un toque). */
  setAvatarRopaCompleta: (ropa: Ropa) => Promise<void>
  /**
   * Quita TODA la ropa del personaje principal (ropa vacía) y deja el torso y
   * las piernas del color de la piel (cabeza), como un maniquí en blanco listo
   * para vestir de nuevo.
   */
  desnudarAvatar: () => Promise<void>
  /**
   * Devuelve al personaje principal la ropa de fábrica: sin prendas y con el
   * torso y las piernas de `AVATAR_DEFAULT`. No toca piel, rostro ni tamaño.
   */
  ropaDeFabrica: () => Promise<void>
  /** Fija la expresión del rostro dibujado del personaje principal. */
  setAvatarExpresion: (expresion: ExpresionId) => Promise<void>
  /** Sube (o quita, con undefined) la imagen de rostro del personaje principal. */
  setAvatarRostro: (rostro: Blob | undefined) => Promise<void>
  /** Fija el peinado del personaje principal. */
  setAvatarPeinado: (peinado: PeinadoId) => Promise<void>
  /** Fija el color de pelo del personaje principal. */
  setAvatarPeloColor: (color: string) => Promise<void>
  /** Pone (o reemplaza) una prenda a medida del guardarropa en el personaje principal. */
  ponerAvatarPrendaCustom: (refId: number, piezas: Pieza3D[], nombre?: string) => Promise<void>
  /** Quita una prenda a medida del personaje principal (por su refId). */
  quitarAvatarPrendaCustom: (refId: number) => Promise<void>
  /** Pone (o refresca) un tatuaje propio; conserva dónde estaba si ya lo llevaba. */
  ponerAvatarTatuaje: (refId: number, imagen: string, nombre?: string) => Promise<void>
  /** Quita un tatuaje propio (por su refId). */
  quitarAvatarTatuaje: (refId: number) => Promise<void>
  /** Mueve o cambia de tamaño un tatuaje propio puesto. */
  ajustarAvatarTatuaje: (refId: number, ajuste: AjustePrenda) => Promise<void>
  /** Usa una forma integrada (mago/gato/…) como cuerpo del avatar (limpia piezas/.glb). */
  setAvatarForma: (forma: MascotaId) => Promise<void>
  /** Color del cuerpo con `forma` (vacío = el propio de la forma, `COLOR_FORMA`). */
  setAvatarFormaColor: (color: string) => Promise<void>
  /** Fija la forma 3D del avatar generada por IA (limpia el .glb y la forma integrada). */
  setAvatarModelo3d: (piezas: Pieza3D[]) => Promise<void>
  /** Aplica un preset de `CUERPOS_PRESET` (piezas + su id, para el ícono y la marcha). */
  setAvatarCuerpoPreset: (preset: CuerpoPreset) => Promise<void>
  /** Fija el modelo .glb del avatar subido por el usuario (limpia las piezas IA). */
  setAvatarGlb: (blob: Blob) => Promise<void>
  /** Quita la forma 3D personalizada y vuelve a los cubos de colores. */
  quitarAvatarModelo: () => Promise<void>
  /** Fija (o quita, con undefined) la animación del personaje principal. */
  setAvatarAnimacion: (anim: AnimacionModelo | undefined) => Promise<void>
  resetRoom: (roomId: string) => Promise<void>
  /** Devuelve el personaje principal a su apariencia de fábrica (conserva el nombre). */
  resetAvatar: () => Promise<void>
  /** Reemplaza el avatar entero (lo usa deshacer/rehacer). */
  setAvatarCompleto: (av: Avatar) => Promise<void>
}

/** Posición por defecto (local) de un objeto nuevo en un cuarto, según cuántos haya. */
function posDefault(n: number): { x: number; z: number } {
  return { x: ((n % 3) - 1) * 1.6, z: 1.4 - Math.floor(n / 3) * 1.6 }
}
/** Posición de mundo por defecto de un objeto libre nuevo, según cuántos haya. */
function posMundoDefault(n: number): { x: number; z: number } {
  return { x: ((n % 5) - 2) * 1.3, z: ((Math.floor(n / 5)) % 5) * 1.3 }
}

/**
 * Destino de un objeto NUEVO creado desde el editor. Con `destino` explícito (el que
 * el usuario eligió en `DestinoObjetoDialog`) manda ese; si no, editando un cuarto
 * (`editingRoomId`) cae dentro de él, cerca de su centro, y en cualquier otro caso
 * queda libre sobre el mapa.
 */
function destinoObjetoNuevo(
  objetos: ObjetoCuarto[],
  destino?: string,
): { roomId: string; x: number; z: number } {
  const room = destino ?? useLayout.getState().editingRoomId
  if (room && room !== MAPA_ROOM && useLayout.getState().placed[room]) {
    return { roomId: room, ...posDefault(objetosDeCuarto(objetos, room).length) }
  }
  return { roomId: MAPA_ROOM, ...posMundoDefault(objetosMapa(objetos).length) }
}

/** Garantiza exactamente un objeto principal (`permanente`) por cuarto con objetos. */
async function asegurarPrincipalPorCuarto(objetos: ObjetoCuarto[]): Promise<ObjetoCuarto[]> {
  const lista = [...objetos]
  const porCuarto = new Map<string, ObjetoCuarto[]>()
  for (const o of lista) {
    if (o.roomId === MAPA_ROOM || o.roomId === LIBRERIA_ROOM) continue
    const arr = porCuarto.get(o.roomId) ?? []
    arr.push(o)
    porCuarto.set(o.roomId, arr)
  }
  for (const items of porCuarto.values()) {
    if (items.length === 0) continue
    const marcados = items.filter((o) => o.permanente === true)
    const elegido =
      marcados.length === 1
        ? marcados[0]
        : (marcados[0] ?? items.find((o) => o.tipo.startsWith('mueble:')) ?? items[0])
    for (const o of items) {
      const debe = o.id === elegido.id
      if (o.permanente === debe || o.id == null) continue
      // Casa demo: se corrige en memoria; escribirlo solo la ensuciaría.
      if (!esDemo()) await db.objetosCuarto.update(o.id, { permanente: debe })
      const i = lista.findIndex((x) => x.id === o.id)
      if (i >= 0) lista[i] = { ...lista[i], permanente: debe }
    }
  }
  return lista
}

async function guardarMapaSuperficieRow(a: MapaSuperficieAjustes) {
  const existing = await db.disenoRooms.where('roomId').equals(MAPA_SUPERFICIE_ID).first()
  const row = serializarMapaSuperficie(a)
  if (existing?.id) await db.disenoRooms.update(existing.id, row)
  else await db.disenoRooms.add({ roomId: MAPA_SUPERFICIE_ID, ...row })
}

/**
 * Estilo/efectos ACTIVOS según el tema: cada tema recuerda el suyo (override) o usa
 * su estilo sugerido; sin tema, usa la config de "sin tema". Los efectos por defecto van ON.
 * `config` = ajuste fino guardado, o el del preset del estilo si no se ha tocado.
 */
function resolverEstilo(
  temaGlobal: TemaClave | null,
  temasOverrides: Partial<Record<TemaClave, TemaOverride>>,
  estiloSinTema: EstiloVisualId,
  efectosSinTema: boolean,
  efectosConfigSinTema: EfectosConfig,
): { estilo: EstiloVisualId; efectos: boolean; config: EfectosConfig } {
  if (temaGlobal == null) {
    return { estilo: estiloSinTema, efectos: efectosSinTema, config: efectosConfigSinTema }
  }
  const ov = temasOverrides[temaGlobal]
  // getTema ya lleva fusionado el override, pero aquí se separa lo guardado de lo sugerido.
  const def = getTema(temaGlobal)
  const estilo = ov?.estilo ?? def?.estilo ?? 'normal'
  return {
    estilo,
    efectos: ov?.efectos ?? true,
    // Un tema del usuario trae sus efectos de nacimiento; si luego se elige otro estilo, manda su preset.
    config: ov?.efectosConfig ?? (ov?.estilo ? undefined : def?.efectosConfig) ?? configDeEstilo(estilo),
  }
}

/**
 * Serializa las escrituras a filas centinela. Sin esto, arrastrar un slider dispara
 * muchos setTemaOverride seguidos y varios hacen `.add()` antes de que el primero
 * termine → filas duplicadas para el mismo roomId.
 */
let colaDiseno: Promise<unknown> = Promise.resolve()
function enCola<T>(fn: () => Promise<T>): Promise<T> {
  const p = colaDiseno.then(fn, fn)
  colaDiseno = p.catch(() => {})
  return p
}

async function guardarEstiloRow(estilo: EstiloVisualId, efectos: boolean, config: EfectosConfig) {
  const existing = await db.disenoRooms.where('roomId').equals(ESTILO_ROW).first()
  const row = { nombre: estilo, color: efectos ? '1' : '0', efectosConfig: config }
  if (existing?.id) await db.disenoRooms.update(existing.id, row)
  else await db.disenoRooms.add({ roomId: ESTILO_ROW, ...row })
}

async function guardarTemasOcultos(temasOcultos: string[]) {
  const existing = await db.disenoRooms.where('roomId').equals(TEMAS_OCULTOS_ROW).first()
  if (existing?.id) await db.disenoRooms.update(existing.id, { temasOcultos })
  else await db.disenoRooms.add({ roomId: TEMAS_OCULTOS_ROW, color: '', temasOcultos })
}

async function guardarFondoRow(
  fondo: FondoId,
  anim: boolean,
  intensidad: number,
  ids: FamiliaAnimId[] | null,
  imagenId: number | null,
  colorFijo: string,
) {
  const existing = await db.disenoRooms.where('roomId').equals(FONDO_ROW).first()
  const row = {
    nombre: fondo,
    // Siempre con 2 decimales: así '1.00' (elegido) no se confunde con el '1' antiguo.
    color: anim ? intensidad.toFixed(2) : '0',
    // Microanimaciones elegidas a mano; '' = automáticas (las del fondo).
    pisoTipo: ids ? ids.join(',') : '',
    muebleColor: imagenId != null ? String(imagenId) : '',
    pisoColor: colorFijo, // color sólido cuando fondoId = 'color_fijo'
  }
  if (existing?.id) await db.disenoRooms.update(existing.id, row)
  else await db.disenoRooms.add({ roomId: FONDO_ROW, ...row })
}

/** Persiste la fila única del fondo de la pantalla de inicio. */
async function guardarPantallaRow(imagenId: number | null, atenuacion: number) {
  const existing = await db.disenoRooms.where('roomId').equals(PANTALLA_ROW).first()
  const row = {
    nombre: '',
    color: atenuacion.toFixed(2),
    muebleColor: imagenId != null ? String(imagenId) : '',
  }
  if (existing?.id) await db.disenoRooms.update(existing.id, row)
  else await db.disenoRooms.add({ roomId: PANTALLA_ROW, ...row })
}

/** Persiste la fila única del avatar (colores + forma 3D personalizada). */
async function guardarAvatar(av: DisenoState['avatar']) {
  const row = {
    nombre: av.nombre ?? '',
    cabeza: av.cabeza,
    torso: av.torso,
    piernas: av.piernas,
    escala: av.escala,
    ropa: serializarRopa(av.ropa),
    ropaCustom: av.ropaCustom?.length ? JSON.stringify(av.ropaCustom) : '',
    tatuajesCustom: av.tatuajesCustom?.length ? JSON.stringify(av.tatuajesCustom) : '',
    // No usa serializarRopa: devuelve '' para {} y se confundiría con «sin respaldo».
    ropaSinTema: av.ropaSinTema ? JSON.stringify(av.ropaSinTema) : '',
    expresion: av.expresion ?? '',
    rostro: av.rostro,
    peinado: av.peinado ?? '',
    peloColor: av.peloColor ?? '',
    forma: av.forma ?? '',
    formaColor: av.formaColor ?? '',
    cuerpoPresetId: av.cuerpoPresetId ?? '',
    modelo3d: av.modelo3d ? JSON.stringify(av.modelo3d) : '',
    modeloGlb: av.modeloGlb,
    animacion: av.animacion ? JSON.stringify(av.animacion) : '',
  }
  const existing = await db.disenoAvatar.toArray()
  if (existing[0]?.id) await db.disenoAvatar.update(existing[0].id, row)
  else await db.disenoAvatar.add(row)
}

export function objetosDeCuarto(objetos: ObjetoCuarto[], roomId: string) {
  return objetos.filter((o) => o.roomId === roomId)
}

/**
 * Índice `roomId -> objetos`, recalculado solo cuando cambia el array.
 *
 * `objetos` es UN array plano con los objetos de todos los cuartos, del mapa y
 * de la librería, y cada `Room3D` lo filtraba entero en cada render: con 17
 * cuartos eso son 17 barridos por cambio de cualquier cosa del store. Aquí el
 * barrido se hace UNA vez por versión del array, y cada cuarto saca su lista en
 * O(1) — con referencia estable, así que el selector de zustand ya no necesita
 * `useShallow` ni provoca re-render cuando cambia algo ajeno.
 */
let idxObjetos: ObjetoCuarto[] | null = null
let idxPorRoom = new Map<string, ObjetoCuarto[]>()
let idxPorId = new Map<number, ObjetoCuarto>()
const SIN_OBJETOS: ObjetoCuarto[] = []

function reindexar(objetos: ObjetoCuarto[]) {
  if (objetos === idxObjetos) return
  idxObjetos = objetos
  idxPorRoom = new Map()
  idxPorId = new Map()
  for (const o of objetos) {
    const lista = idxPorRoom.get(o.roomId)
    if (lista) lista.push(o)
    else idxPorRoom.set(o.roomId, [o])
    if (o.id != null) idxPorId.set(o.id, o)
  }
}

/** Los objetos de un cuarto, con referencia estable mientras `objetos` no cambie. */
export function objetosDeCuartoIdx(objetos: ObjetoCuarto[], roomId: string): ObjetoCuarto[] {
  reindexar(objetos)
  return idxPorRoom.get(roomId) ?? SIN_OBJETOS
}

/**
 * Un objeto por id en O(1) (mismo índice memoizado). Para los consumidores POR
 * FRAME (`Animado`, etiquetas, armas): un `.find()` sobre el array entero por
 * objeto montado era O(N×M) mientras se carga/mueve algo.
 */
export function objetoPorId(objetos: ObjetoCuarto[], id: number): ObjetoCuarto | undefined {
  reindexar(objetos)
  return idxPorId.get(id)
}

/**
 * Ids de plantillas asignadas a algún objeto, ordenados. Para selectores con
 * `useShallow`: los catálogos que solo necesitan «qué apps están en uso» no
 * deben suscribirse a `s.objetos` crudo (re-render a 60 Hz al cargar/mover).
 */
export function idsPlantillasAsignadas(objetos: ObjetoCuarto[]): string[] {
  const reales = new Set(useCuartos.getState().cuartos.map((c) => c.id))
  const ids: string[] = []
  for (const o of objetos) {
    if (o.plantillaId && reales.has(o.roomId) && !ids.includes(o.plantillaId)) ids.push(o.plantillaId)
  }
  return ids.sort()
}

/**
 * ¿Este objeto pone su app en la casa? Solo si su cuarto existe: el sync puede
 * devolver los objetos de un cuarto ya borrado (huérfanos, sin fila en
 * `cuartos`) y esa app quedaba «en uso» sin verse en ningún sitio.
 */
export const asignaAppEnCasa = (o: ObjetoCuarto): boolean =>
  !!o.plantillaId && useCuartos.getState().cuartos.some((c) => c.id === o.roomId)

/** Los objetos LIBRES del mapa, con la misma referencia estable. */
export function objetosMapaIdx(objetos: ObjetoCuarto[]): ObjetoCuarto[] {
  return objetosDeCuartoIdx(objetos, MAPA_ROOM)
}

/** Objetos libres colocados sobre el mapa (fuera de los cuartos). */
function objetosMapa(objetos: ObjetoCuarto[]) {
  return objetos.filter(esObjetoMapa)
}

export function muebleDeCuarto(objetos: ObjetoCuarto[], roomId: string) {
  const delCuarto = objetosDeCuarto(objetos, roomId)
  return delCuarto.find((o) => esMueblePrincipal(o)) ?? delCuarto[0]
}

/** Rebanada del diseño POR CUARTO que el historial de la pestaña Mapa guarda y repone. */
export const CLAVES_DISENO_CUARTOS = [
  'roomColors',
  'roomPisoTipos',
  'roomPisoColors',
  'roomTechoTipos',
  'roomTechoColors',
  'roomTechoFormas',
  'roomTechoParams',
  'roomTechoFormasCelda',
] as const
export type DisenoCuartos = Pick<DisenoState, (typeof CLAVES_DISENO_CUARTOS)[number]>

/**
 * Lo apoyado en un mueble lo sigue cuando el mueble cambia de `antes` a
 * `despues` (giro, escala, altura o receta nueva), y lo apoyado en ESO también.
 */
async function seguirApoyados(antes: ObjetoCuarto, despues: ObjetoCuarto, prof = 0): Promise<void> {
  if (antes.id == null || prof > 4) return
  const hijos = useDiseño.getState().objetos.filter((a) => a.apoyoId === antes.id && a.id != null)
  for (const a of hijos) {
    const cambios = recolocarApoyado(a, antes, despues)
    const nuevo = { ...a, ...cambios }
    useDiseño.setState((s) => ({ objetos: s.objetos.map((x) => (x.id === a.id ? nuevo : x)) }))
    await db.objetosCuarto.update(a.id!, cambios)
    await seguirApoyados(a, nuevo, prof + 1)
  }
}

/**
 * Una entrada vive en UN objeto: `exceptoId` se la queda y cualquier otro de la
 * casa la suelta. El que solo existía para representarla (un libro, un frasco
 * creados para ella) se borra; los demás —también las partes de un compuesto—
 * se quedan, sin enlace.
 */
async function soltarEntrada(e: EnlaceObjetoApp, exceptoId: number): Promise<void> {
  const clave = claveEntrada(e)
  if (!clave) return
  const otros = useDiseño
    .getState()
    .objetos.filter((o) => o.id != null && o.id !== exceptoId && claveEntrada(o.enlaceApp) === clave)
  for (const o of otros) {
    if (o.formaEntrada && !o.parte) await useDiseño.getState().removeObjeto(o.id!)
    else await useDiseño.getState().setObjetoEnlaceApp(o.id!, null)
  }
}

/**
 * De dónde salió el objeto que se está arrastrando: una parte que va en el suelo
 * junto a su base (`NIVEL_SUELO`) solo se independiza si de verdad se movió.
 */
let inicioArrastre: { x: number; z: number; apoyoId?: number } | null = null

/**
 * Un objeto de entrada dejó el mueble `apoyoId` (se borró o se lo llevaron): si
 * era un estante de entradas, se encoge y se reacomoda. Import diferido: el
 * acomodo importa este store.
 */
function salioDeEstante(apoyoId: number | undefined): void {
  if (apoyoId == null || !useDiseño.getState().objetos.some((o) => o.id === apoyoId && o.estante)) return
  void import('../house/acomodarEntradas').then((a) => a.compactarLuego(apoyoId))
}

/** Ids de lo que viaja con `o` al arrastrarlo: su grupo y lo apoyado encima (en cadena). */
function acompanantesDe(objetos: ObjetoCuarto[], o: ObjetoCuarto): number[] {
  const ids = new Set<number>()
  const cola = o.grupoId ? objetos.filter((m) => m.grupoId === o.grupoId) : [o]
  while (cola.length) {
    const m = cola.shift()!
    if (m.id == null || ids.has(m.id)) continue
    ids.add(m.id)
    cola.push(...objetos.filter((a) => a.apoyoId === m.id))
  }
  ids.delete(o.id!)
  return [...ids]
}

export const useDiseño = create<DisenoState>((set, get) => ({
  roomColors: {},
  roomNames: {},
  roomPisoTipos: {},
  roomPisoColors: {},
  roomPisoImagenes: {},
  roomPisoImagenActiva: {},
  roomPisoImagenAjuste: {},
  roomPisoExtTipos: {},
  roomPisoExtColors: {},
  roomTechoTipos: {},
  roomTechoColors: {},
  roomTechoImagenes: {},
  roomTechoImagenActiva: {},
  roomTechoImagenAjuste: {},
  roomMuroImagenes: {},
  roomMuroImagenActiva: {},
  roomMuroImagenAjuste: {},
  roomTechoFormas: {},
  roomTechoParams: {},
  roomTechoFormasCelda: {},
  roomTechoExtra: {},
  objetos: [],
  draggingObjeto: null,
  seleccion: [],
  dragGroupOffsets: {},
  arrastreElevado: false,
  avatar: { ...AVATAR_INICIAL },
  temaGlobal: null,
  temasOverrides: {},
  temasUsuario: [],
  temasOcultos: [],
  temaRev: 0,
  estiloVisual: 'normal',
  efectosVisuales: !esAppNativa() && !esGamaBaja(),
  efectosConfig: configDeEstilo('normal'),
  estiloSinTema: 'normal',
  efectosSinTema: !esAppNativa() && !esGamaBaja(),
  efectosConfigSinTema: configDeEstilo('normal'),
  techoTipo: null,
  fondoId: 'auto',
  fondoColorFijo: '#87ceeb',
  fondoImagenActivo: null,
  fondosImagen: [],
  fondosPanel: [],
  panelFondoId: null,
  panelFondoAtenuacion: PANTALLA_ATENUACION_DEFAULT,
  temasPropios: [],
  animacionesFondo: true,
  animacionesIntensidad: ANIM_INTENSIDAD_DEFAULT,
  animacionesIds: null,
  mapaSuperficie: { ...MAPA_SUPERFICIE_DEFAULT },
  cargado: false,

  cargar: async () => {
    const [disenoRooms, disenoAvatars, objetos, fondosImagen, fondosPanel, temasPropios, pisosImagen, techosImagen, murosImagen] = await Promise.all([
      db.disenoRooms.toArray(),
      db.disenoAvatar.toArray(),
      db.objetosCuarto.toArray(),
      db.fondosImagen.orderBy('creado').reverse().toArray(),
      db.fondosPanel.orderBy('creado').reverse().toArray(),
      db.temasPropios.orderBy('creado').reverse().toArray(),
      db.pisosImagenCuarto.toArray(),
      db.techosImagenCuarto.toArray(),
      db.murosImagenCuarto.toArray(),
    ])
    // Casa demo: nace bien construida — NINGUNA reparación one-shot aplica, y
    // sus escrituras la marcarían sucia de arranque (reposición en cada
    // recarga, sin que el visitante tocara nada). De ahí el `!demo` de cada bloque.
    const demo = esDemo()
    // Limpieza única (pedido del usuario): quita de los cuartos la TV grande
    // (recurso:58) y la consola+control (recurso:59) de entretenimiento; se
    // conservan en la biblioteca para volver a colocarlas si se quiere.
    const LIMPIEZA_TV = claveLS('mh_limpieza_tv_entretenimiento_v1')
    if (!demo && !localStorage.getItem(LIMPIEZA_TV)) {
      localStorage.setItem(LIMPIEZA_TV, '1')
      const aBorrar = objetos.filter(
        (o) => o.id != null && o.roomId !== LIBRERIA_ROOM && (o.tipo === 'recurso:58' || o.tipo === 'recurso:59'),
      )
      if (aBorrar.length) {
        await db.objetosCuarto.bulkDelete(aBorrar.map((o) => o.id!))
        for (const o of aBorrar) {
          const i = objetos.findIndex((x) => x.id === o.id)
          if (i >= 0) objetos.splice(i, 1)
        }
      }
    }
    // Reposición única v2 (pedido del usuario): librero a una esquina + sofá de
    // biblioteca girado; globo+mesa de sala a la izquierda de la TV (centrada);
    // sofá de diario a la esquina izquierda; garage: principal a la izquierda,
    // estantería metálica a la derecha, banco al centro y se borra la puerta de
    // garage. Identifica el cuarto de cada app por el `plantillaId` de su objeto
    // principal (el id del cuarto no es el de la app).
    const REPOSICION = claveLS('mh_reposicion_v2')
    if (!demo && !localStorage.getItem(REPOSICION)) {
      localStorage.setItem(REPOSICION, '1')
      const roomDe = (plantillaId: string) => objetos.find((o) => o.plantillaId === plantillaId)?.roomId
      const enCuarto = (room: string | undefined, tipo: string) =>
        room ? objetos.find((o) => o.roomId === room && o.tipo === tipo) : undefined
      const patch = async (o: (typeof objetos)[number] | undefined, cambios: { x?: number; z?: number; rotY?: number }) => {
        if (o?.id == null) return
        await db.objetosCuarto.update(o.id, cambios)
        Object.assign(o, cambios)
      }
      const roomBiblioteca = roomDe('biblioteca')
      await patch(enCuarto(roomBiblioteca, TIPO_LIBRERO_LIBRO), { x: -2.1, z: -2.35 })
      await patch(enCuarto(roomBiblioteca, 'recurso:30'), { rotY: 180 })
      const roomSala = roomDe('sala')
      await patch(enCuarto(roomSala, TIPO_GLOBO), { x: -2.0, z: -2.3 })
      await patch(enCuarto(roomSala, 'recurso:67'), { x: -2.0, z: -2.3 })
      await patch(enCuarto(roomSala, 'recurso:68'), { x: 0, z: -2.4 })
      await patch(enCuarto(roomSala, 'recurso:69'), { x: 0, z: -2.5 })
      await patch(enCuarto(roomSala, 'recurso:66'), { x: 0, z: 1.5 })
      const roomDiario = roomDe('diario')
      await patch(enCuarto(roomDiario, TIPO_PERIODICO), { x: -1.4, z: -2.3 })
      const roomGarage = roomDe('garage')
      await patch(enCuarto(roomGarage, TIPO_ESTANTERIA_HERR), { x: -2.1, z: -2.5 })
      await patch(enCuarto(roomGarage, 'recurso:22'), { x: 2.1, z: -2.5 })
      await patch(enCuarto(roomGarage, 'recurso:21'), { x: 0, z: 0 })
      // Borra la puerta de garage, salvo que sea la que lleva la app (no romper el cuarto).
      const puerta = enCuarto(roomGarage, 'recurso:20')
      if (puerta?.id != null && !puerta.plantillaId) {
        await db.objetosCuarto.delete(puerta.id)
        const i = objetos.findIndex((x) => x.id === puerta.id)
        if (i >= 0) objetos.splice(i, 1)
      }
    }
    // Reposición única v3 (pedido del usuario): mesa de diario a la esquina
    // izquierda a 175%; despacho con escritorio+computadora al fondo, silla al
    // frente girada 180° y se quita el monitor suelto duplicado.
    const REPOSICION3 = claveLS('mh_reposicion_v3')
    if (!demo && !localStorage.getItem(REPOSICION3)) {
      localStorage.setItem(REPOSICION3, '1')
      const roomDe = (plantillaId: string) => objetos.find((o) => o.plantillaId === plantillaId)?.roomId
      const enCuarto = (room: string | undefined, tipo: string) =>
        room ? objetos.find((o) => o.roomId === room && o.tipo === tipo) : undefined
      const patch = async (
        o: (typeof objetos)[number] | undefined,
        cambios: { x?: number; z?: number; rotY?: number; escala?: number },
      ) => {
        if (o?.id == null) return
        await db.objetosCuarto.update(o.id, cambios)
        Object.assign(o, cambios)
      }
      const roomDiario = roomDe('diario')
      await patch(enCuarto(roomDiario, TIPO_PERIODICO), { x: -2.0, z: -2.3, escala: 1.75 })
      const roomDespacho = roomDe('despacho')
      await patch(enCuarto(roomDespacho, TIPO_LAPTOP), { x: 0, z: -1.8 })
      await patch(enCuarto(roomDespacho, 'recurso:49'), { x: 0, z: -0.85, rotY: 180 })
      const monitor = enCuarto(roomDespacho, 'recurso:50') // monitor suelto → borrar (salvo que lleve la app)
      if (monitor?.id != null && !monitor.plantillaId) {
        await db.objetosCuarto.delete(monitor.id)
        const i = objetos.findIndex((x) => x.id === monitor.id)
        if (i >= 0) objetos.splice(i, 1)
      }
    }
    // Reposición única v4 (pedido del usuario): escritorio+silla centrados,
    // mesa de diario casi al doble (2x), piano de hobbies a la esquina izquierda.
    const REPOSICION4 = claveLS('mh_reposicion_v4')
    if (!demo && !localStorage.getItem(REPOSICION4)) {
      localStorage.setItem(REPOSICION4, '1')
      const roomDe = (plantillaId: string) => objetos.find((o) => o.plantillaId === plantillaId)?.roomId
      const enCuarto = (room: string | undefined, tipo: string) =>
        room ? objetos.find((o) => o.roomId === room && o.tipo === tipo) : undefined
      const patch = async (
        o: (typeof objetos)[number] | undefined,
        cambios: { x?: number; z?: number; rotY?: number; escala?: number },
      ) => {
        if (o?.id == null) return
        await db.objetosCuarto.update(o.id, cambios)
        Object.assign(o, cambios)
      }
      const roomDespacho = roomDe('despacho')
      await patch(enCuarto(roomDespacho, TIPO_LAPTOP), { x: 0, z: -1.7 })
      await patch(enCuarto(roomDespacho, 'recurso:49'), { x: 0, z: -0.8, rotY: 180 })
      await patch(enCuarto(roomDe('diario'), TIPO_PERIODICO), { escala: 2.0 })
      await patch(enCuarto(roomDe('hobbies'), TIPO_GUITARRA), { x: -2.0, z: -2.2 })
    }
    // Reposición única v5 (pedido del usuario): escritorio de noticias (ahora
    // ambiental, pulsa al acercarse) a la esquina izquierda y más grande.
    const REPOSICION5 = claveLS('mh_reposicion_v5')
    if (!demo && !localStorage.getItem(REPOSICION5)) {
      localStorage.setItem(REPOSICION5, '1')
      const roomDiario = objetos.find((o) => o.plantillaId === 'diario')?.roomId
      const escritorio = roomDiario
        ? objetos.find((o) => o.roomId === roomDiario && o.tipo === TIPO_PERIODICO)
        : undefined
      if (escritorio?.id != null) {
        const cambios = { x: -1.4, z: -2.3, escala: 2.2 }
        await db.objetosCuarto.update(escritorio.id, cambios)
        Object.assign(escritorio, cambios)
      }
    }
    // Reparación única v6: cuartos de diario amueblados ANTES del escritorio
    // especial tienen un principal viejo (silla/mesa genérica), no `periodico`,
    // así que las migraciones previas no los tocaron. Convierte ese principal en
    // el escritorio de noticias y limpia el mobiliario suelto sobrante.
    const REPARA_DIARIO = claveLS('mh_repara_diario_v1')
    if (!demo && !localStorage.getItem(REPARA_DIARIO)) {
      localStorage.setItem(REPARA_DIARIO, '1')
      const carrier = objetos.find((o) => o.plantillaId === 'diario')
      if (carrier?.id != null && carrier.tipo !== TIPO_PERIODICO) {
        const cambios = { tipo: TIPO_PERIODICO, x: -1.4, z: -2.3, escala: 2.2, color: '#6b4423' }
        await db.objetosCuarto.update(carrier.id, cambios)
        Object.assign(carrier, cambios)
        const sobrantes = objetos.filter(
          (o) => o.roomId === carrier.roomId && o.id != null && o.id !== carrier.id && !o.plantillaId,
        )
        if (sobrantes.length) {
          await db.objetosCuarto.bulkDelete(sobrantes.map((o) => o.id!))
          for (const o of sobrantes) {
            const i = objetos.findIndex((x) => x.id === o.id)
            if (i >= 0) objetos.splice(i, 1)
          }
        }
      }
    }
    // Intercambio único (tras aclarar nombres): el cuarto de NOTICIAS (plantilla
    // `diario`) pasa a un sillón de lectura donde el personaje se sienta; el
    // DIARIO PERSONAL (plantilla `anecdotario`) recibe el escritorio, más chico.
    // Convierte el principal de cada cuarto sin importar qué tenga ahora.
    const SWAP_NOTICIA_DIARIO = claveLS('mh_swap_noticia_diario_v1')
    if (!demo && !localStorage.getItem(SWAP_NOTICIA_DIARIO)) {
      localStorage.setItem(SWAP_NOTICIA_DIARIO, '1')
      const convertir = async (plantillaId: string, tipo: string, escala: number, color: string) => {
        const carrier = objetos.find((o) => o.plantillaId === plantillaId)
        if (carrier?.id == null) return
        const cambios = { tipo, x: -1.4, z: -2.3, escala, color }
        await db.objetosCuarto.update(carrier.id, cambios)
        Object.assign(carrier, cambios)
      }
      await convertir('diario', TIPO_SILLON, 1, '#9ca3af')
      await convertir('anecdotario', TIPO_PERIODICO, 1.2, '#6b4423')
    }
    // Limpieza única: la silla ejecutiva (recurso:49) venía en la siembra VIEJA
    // del diario personal (anecdotario) junto con la libreta; ya no se siembra,
    // pero sigue colocada en cuartos creados antes de este cambio.
    const LIMPIA_SILLA_ANECDOTARIO = claveLS('mh_limpia_silla_anecdotario_v1')
    if (!demo && !localStorage.getItem(LIMPIA_SILLA_ANECDOTARIO)) {
      localStorage.setItem(LIMPIA_SILLA_ANECDOTARIO, '1')
      const roomAnecdotario = objetos.find((o) => o.plantillaId === 'anecdotario')?.roomId
      const silla = roomAnecdotario
        ? objetos.find((o) => o.roomId === roomAnecdotario && o.tipo === 'recurso:49')
        : undefined
      if (silla?.id != null && !silla.plantillaId) {
        await db.objetosCuarto.delete(silla.id)
        const i = objetos.findIndex((x) => x.id === silla.id)
        if (i >= 0) objetos.splice(i, 1)
      }
    }
    // Reposición única (pedido del usuario): el objeto principal del despacho
    // pasa de la computadora a una CAJA FUERTE, y la laptop se queda de mueble
    // decorativo — así el cuarto no pierde ni su objeto usable ni su historia.
    //
    // Se busca por el PORTADOR de la app (`plantillaId === 'despacho'`) y no por
    // `tipo === laptop`: tras sincronizar, el otro dispositivo ve el portador ya
    // convertido y no toca nada. Buscar por tipo convertiría la laptop
    // DECORATIVA que llegó del primer dispositivo en una segunda caja fuerte.
    const CAJA_FUERTE = claveLS('mh_caja_fuerte_v1')
    if (!demo && !localStorage.getItem(CAJA_FUERTE)) {
      localStorage.setItem(CAJA_FUERTE, '1')
      const carrier = objetos.find((o) => o.plantillaId === 'despacho')
      // Si el usuario ya había cambiado el principal por otra cosa, se respeta.
      if (carrier?.id != null && carrier.tipo === TIPO_LAPTOP) {
        const cambios = { tipo: TIPO_CAJA_FUERTE, x: -1.9, z: -2.2, color: '#3f4b5b' }
        await db.objetosCuarto.update(carrier.id, cambios)
        Object.assign(carrier, cambios)
        // Un nombre guardado a mano («Laptop de trabajo») mentiría sobre el
        // objeto nuevo; sin nombre hereda el de META_ESPECIAL_PLANTILLA.
        if (carrier.nombre) {
          await db.objetosCuarto.update(carrier.id, { nombre: undefined })
          delete carrier.nombre
        }
        const yaHayLaptop = objetos.some((o) => o.roomId === carrier.roomId && o.tipo === TIPO_LAPTOP)
        if (!yaHayLaptop) {
          await get().addObjeto(carrier.roomId, TIPO_LAPTOP, '#475569', undefined, { x: 0, z: -1.7 })
        }
      }
    }
    // Los muebles de siembra (librero, estanterías, escritorio, mesas, burós…)
    // pasan a ser recetas del taller: editables y con entrepaños donde apoyar
    // cosas. Solo los que siguen siendo el recurso de fábrica.
    const MUEBLES_TALLER = claveLS('mh_muebles_taller_v1')
    if (!demo && !localStorage.getItem(MUEBLES_TALLER)) {
      localStorage.setItem(MUEBLES_TALLER, '1')
      const { convertirMueblesDeRecurso } = await import('../muebles/recetasSiembra')
      await convertirMueblesDeRecurso(objetos)
    }
    // La estructura metálica cerró su marco (el nivel de arriba va a ras de los
    // postes): la casa pinta las piezas GUARDADAS, así que se regeneran de la receta.
    const MARCO_METAL = claveLS('mh_muebles_metal_marco_v1')
    if (!demo && !localStorage.getItem(MARCO_METAL)) {
      localStorage.setItem(MARCO_METAL, '1')
      const { piezas3DDeMueble } = await import('../muebles/piezas3d')
      for (const o of objetos) {
        if (o.id == null || o.mueble?.moduloId !== 'metal') continue
        o.piezas = piezas3DDeMueble(o.mueble)
        await db.objetosCuarto.update(o.id, { piezas: o.piezas })
      }
    }
    // Los compuestos (el escritorio con su monitor, el sofá con sus cojines, el
    // rack con sus mancuernas…) sueltan sus partes como objetos propios. El rack
    // del gimnasio pasa antes al taller: crece con los ejercicios.
    const SEPARAR = claveLS('mh_separar_compuestos_v1')
    if (!demo && !localStorage.getItem(SEPARAR)) {
      localStorage.setItem(SEPARAR, '1')
      const { convertirMueblesDeRecurso } = await import('../muebles/recetasSiembra')
      await convertirMueblesDeRecurso(objetos, [11])
      await separarCompuestos(objetos)
    }
    const roomColors: Record<string, string> = {}
    const roomNames: Record<string, string> = {}
    const roomPisoTipos: Record<string, PisoTipoId | null> = {}
    const roomPisoColors: Record<string, string> = {}
    const roomPisoExtTipos: Record<string, PisoTipoId | null> = {}
    const roomPisoExtColors: Record<string, string> = {}
    const roomTechoTipos: Record<string, TechoTipoId | null> = {}
    const roomTechoColors: Record<string, string> = {}
    const roomTechoFormas: Record<string, TechoFormaId> = {}
    const roomTechoParams: Record<string, TechoParams> = {}
    const roomTechoFormasCelda: Record<string, Record<string, TechoCeldaForma>> = {}
    const roomTechoExtra: Record<string, import('../house/walls').Cell[]> = {}
    let temaGlobal: TemaClave | null = null
    const temasOverrides: Partial<Record<TemaClave, TemaOverride>> = {}
    const temaOvIds: Partial<Record<TemaClave, number[]>> = {}
    const temasUsuario: Tema[] = []
    let temasOcultos: string[] = []
    let estiloSinTema: EstiloVisualId = 'normal'
    // En la app nativa (Capacitor) y en la web de un equipo de gama baja, el
    // postprocesado (oclusión + bloom) es demasiado caro para el GPU: arranca
    // apagado por defecto (el usuario lo puede encender igual desde
    // Configuraciones si su equipo aguanta).
    let efectosSinTema = !esAppNativa() && !esGamaBaja()
    let efectosConfigSinTema: EfectosConfig = configDeEstilo('normal')
    let techoTipo: TechoTipoId | null = null
    let fondoId: FondoId = 'auto'
    let animacionesFondo = true
    let animacionesIntensidad = ANIM_INTENSIDAD_DEFAULT
    let animacionesIds: FamiliaAnimId[] | null = null
    let fondoColorFijo = '#87ceeb'
    let fondoImagenActivo: number | null = null
    let panelFondoId: number | null = null
    let panelFondoAtenuacion = PANTALLA_ATENUACION_DEFAULT
    let mapaSuperficie: MapaSuperficieAjustes = { ...MAPA_SUPERFICIE_DEFAULT }
    for (const d of disenoRooms) {
      if (d.roomId === MAPA_SUPERFICIE_ID) {
        mapaSuperficie = parseMapaSuperficieRow(d.color, d.nombre)
        continue
      }
      if (d.roomId === TEMA_ROW) {
        temaGlobal = d.nombre || null
        continue
      }
      if (d.roomId.startsWith(TEMA_DEF_PREFIX)) {
        if (d.temaDef) temasUsuario.push(d.temaDef)
        continue
      }
      if (d.roomId === TEMAS_OCULTOS_ROW) {
        temasOcultos = d.temasOcultos ?? []
        continue
      }
      if (d.roomId === ESTILO_ROW) {
        estiloSinTema = getEstilo(d.nombre)
        efectosSinTema = d.color !== '0'
        efectosConfigSinTema = d.efectosConfig ?? configDeEstilo(estiloSinTema)
        continue
      }
      if (d.roomId.startsWith(TEMA_OV_PREFIX)) {
        const temaId = d.roomId.slice(TEMA_OV_PREFIX.length, -2)
        if (d.temaOverride) {
          // Fusiona por si hubiera filas duplicadas de una carrera antigua (no se pierde nada).
          const prev = temasOverrides[temaId]
          temasOverrides[temaId] = {
            ...prev,
            ...d.temaOverride,
            shell: { ...prev?.shell, ...d.temaOverride.shell },
            luz: { ...prev?.luz, ...d.temaOverride.luz },
            niebla: { ...prev?.niebla, ...d.temaOverride.niebla },
          }
        }
        ;(temaOvIds[temaId] ??= []).push(d.id!)
        continue
      }
      if (d.roomId === FONDO_ROW) {
        fondoId = (d.nombre as FondoId) || 'auto'
        animacionesFondo = d.color !== '0'
        // Solo el valor con decimales lo eligió el usuario; '1' es la fila vieja.
        if (d.color?.includes('.')) {
          const n = parseFloat(d.color)
          if (Number.isFinite(n)) animacionesIntensidad = Math.min(1, Math.max(0.1, n))
        }
        if (d.pisoTipo) {
          const ids = d.pisoTipo.split(',').filter(esFamiliaAnim)
          if (ids.length) animacionesIds = ids
        }
        if (d.pisoColor) fondoColorFijo = d.pisoColor
        const imgId = parseInt(d.muebleColor ?? '', 10)
        if (!Number.isNaN(imgId) && fondosImagen.some((f) => f.id === imgId)) {
          fondoImagenActivo = imgId
        }
        continue
      }
      if (d.roomId === PANTALLA_ROW) {
        const n = parseFloat(d.color ?? '')
        if (Number.isFinite(n)) panelFondoAtenuacion = Math.min(1, Math.max(0, n))
        // La imagen pudo borrarse de la galería desde que se eligió aquí.
        const imgId = parseInt(d.muebleColor ?? '', 10)
        if (!Number.isNaN(imgId) && fondosPanel.some((f) => f.id === imgId)) panelFondoId = imgId
        continue
      }
      if (d.roomId === PISO_TIPO_ROW) continue
      if (d.roomId === TECHO_TIPO_ROW) {
        techoTipo = (d.nombre as TechoTipoId) || null
        continue
      }
      if (d.roomId === MASCOTA_ROW) continue
      if (d.color) roomColors[d.roomId] = d.color
      if (d.nombre) roomNames[d.roomId] = d.nombre
      if (d.pisoTipo !== undefined && d.pisoTipo !== '') {
        roomPisoTipos[d.roomId] = d.pisoTipo as PisoTipoId
      } else if (d.pisoColor) {
        roomPisoTipos[d.roomId] = null
      }
      if (d.pisoColor) roomPisoColors[d.roomId] = d.pisoColor
      if (d.pisoExtTipo !== undefined && d.pisoExtTipo !== '') {
        roomPisoExtTipos[d.roomId] = d.pisoExtTipo === '__color__' ? null : (d.pisoExtTipo as PisoTipoId)
      }
      if (d.pisoExtColor) roomPisoExtColors[d.roomId] = d.pisoExtColor
      if (d.techoTipo !== undefined) {
        roomTechoTipos[d.roomId] = d.techoTipo === '__color__' ? null : (d.techoTipo as TechoTipoId)
      }
      if (d.techoColor) roomTechoColors[d.roomId] = d.techoColor
      if (d.techoForma) roomTechoFormas[d.roomId] = d.techoForma as TechoFormaId
      if (d.techoParams) {
        roomTechoParams[d.roomId] = { ...TECHO_PARAMS_DEFAULT, ...(d.techoParams as Partial<TechoParams>) }
      }
      if (d.techoFormasCelda && Object.keys(d.techoFormasCelda).length) {
        roomTechoFormasCelda[d.roomId] = d.techoFormasCelda
      }
      if (d.techoExtra?.length) roomTechoExtra[d.roomId] = d.techoExtra
    }
    // Imágenes de piso persistidas: crear object URLs y poblar mapas
    const roomPisoImagenes: Record<string, string> = {}
    const roomPisoImagenActiva: Record<string, boolean> = {}
    const roomPisoImagenAjuste: Record<string, string> = {}
    for (const p of pisosImagen) {
      const url = URL.createObjectURL(p.imagen)
      roomPisoImagenes[p.roomId] = url
      roomPisoImagenActiva[p.roomId] = p.activa
      roomPisoImagenAjuste[p.roomId] = p.ajuste || 'x1'
      if (p.activa) {
        // La imagen activa marca el cuarto como "personalizado" (pisoTipo=null)
        roomPisoTipos[p.roomId] = null
      }
    }

    // Imágenes de techo persistidas: igual que el piso
    const roomTechoImagenes: Record<string, string> = {}
    const roomTechoImagenActiva: Record<string, boolean> = {}
    const roomTechoImagenAjuste: Record<string, string> = {}
    for (const t of techosImagen) {
      const url = URL.createObjectURL(t.imagen)
      roomTechoImagenes[t.roomId] = url
      roomTechoImagenActiva[t.roomId] = t.activa
      roomTechoImagenAjuste[t.roomId] = t.ajuste || 'x1'
    }

    // Imágenes de muro (por arista) persistidas: clave `${roomId}::${edgeKey}`
    const roomMuroImagenes: Record<string, string> = {}
    const roomMuroImagenActiva: Record<string, boolean> = {}
    const roomMuroImagenAjuste: Record<string, string> = {}
    for (const m of murosImagen) {
      const k = `${m.roomId}::${m.clave}`
      roomMuroImagenes[k] = URL.createObjectURL(m.imagen)
      roomMuroImagenActiva[k] = m.activa
      roomMuroImagenAjuste[k] = m.ajuste || 'x1'
    }

    // Sana filas duplicadas de temas (carreras antiguas): deja una sola por tema con el override fusionado.
    for (const [temaId, ids] of Object.entries(temaOvIds)) {
      if (!ids || ids.length <= 1) continue
      const ov = temasOverrides[temaId]
      await db.disenoRooms.bulkDelete(ids.slice(1))
      if (ov) await db.disenoRooms.update(ids[0], { temaOverride: ov })
    }

    const objetosConMuebles = await asegurarPrincipalPorCuarto(objetos)
    // Sincroniza el registro que usa getTema() para que la escena arranque con los temas ya personalizados.
    aplicarOverridesTema(temasOverrides)
    aplicarTemasUsuario(temasUsuario)
    // Un tema del usuario borrado en otro dispositivo deja la casa sin tema.
    if (temaGlobal && !getTema(temaGlobal)) temaGlobal = null
    // Estilo/efectos activos: los del tema cargado (o los de "sin tema").
    const {
      estilo: estiloVisual,
      efectos: efectosVisuales,
      config: efectosConfig,
    } = resolverEstilo(temaGlobal, temasOverrides, estiloSinTema, efectosSinTema, efectosConfigSinTema)
    const av = disenoAvatars[0]
    let avModelo3d: Pieza3D[] | undefined
    if (av?.modelo3d) {
      try {
        avModelo3d = JSON.parse(av.modelo3d) as Pieza3D[]
      } catch {
        avModelo3d = undefined
      }
    }
    let avAnimacion: AnimacionModelo | undefined
    if (av?.animacion) {
      try {
        avAnimacion = JSON.parse(av.animacion) as AnimacionModelo
      } catch {
        avAnimacion = undefined
      }
    }
    let avTatuajes: TatuajePuesto[] | undefined
    if (av?.tatuajesCustom) {
      try {
        avTatuajes = JSON.parse(av.tatuajesCustom) as TatuajePuesto[]
      } catch {
        avTatuajes = undefined
      }
    }
    let avRopaCustom: PrendaCustomPuesta[] | undefined
    if (av?.ropaCustom) {
      try {
        avRopaCustom = JSON.parse(av.ropaCustom) as PrendaCustomPuesta[]
      } catch {
        avRopaCustom = undefined
      }
    }
    set({
      roomColors,
      roomNames,
      roomPisoTipos,
      roomPisoColors,
      roomPisoImagenes,
      roomPisoImagenActiva,
      roomPisoImagenAjuste,
      roomPisoExtTipos,
      roomPisoExtColors,
      roomTechoTipos,
      roomTechoColors,
      roomTechoImagenes,
      roomTechoImagenActiva,
      roomTechoImagenAjuste,
      roomMuroImagenes,
      roomMuroImagenActiva,
      roomMuroImagenAjuste,
      roomTechoFormas,
      roomTechoParams,
      roomTechoFormasCelda,
      roomTechoExtra,
      objetos: objetosConMuebles,
      temaGlobal,
      temasOverrides,
      temasUsuario,
      temasOcultos,
      estiloVisual,
      efectosVisuales,
      efectosConfig,
      estiloSinTema,
      efectosSinTema,
      efectosConfigSinTema,
      techoTipo,
      fondoId,
      fondoColorFijo,
      fondoImagenActivo,
      fondosImagen,
      fondosPanel,
      panelFondoId,
      panelFondoAtenuacion,
      temasPropios,
      animacionesFondo,
      animacionesIntensidad,
      animacionesIds,
      mapaSuperficie,
      avatar: av
        ? {
            nombre: av.nombre || undefined,
            cabeza: av.cabeza,
            torso: av.torso,
            piernas: av.piernas,
            escala: av.escala ?? ESCALA_DEFAULT,
            ropa: parseRopa(av.ropa),
            ropaCustom: avRopaCustom,
            tatuajesCustom: avTatuajes,
            ropaSinTema: av.ropaSinTema ? parseRopa(av.ropaSinTema) : undefined,
            expresion: (av.expresion as ExpresionId) || undefined,
            rostro: av.rostro,
            peinado: (av.peinado as PeinadoId) || undefined,
            peloColor: av.peloColor || undefined,
            forma: (av.forma as MascotaId) || undefined,
            formaColor: av.formaColor || undefined,
            cuerpoPresetId: av.cuerpoPresetId || undefined,
            modelo3d: avModelo3d,
            modeloGlb: av.modeloGlb,
            animacion: avAnimacion,
          }
        : { ...AVATAR_INICIAL },
      cargado: true,
    })
    // Una casa que ya venía con tema (arranque, otro dispositivo, vuelta del demo) viste
    // la interfaz igual; el marcador de ajustesStore lo hace idempotente.
    useAjustes.getState().aplicarAparienciaDeTema(baseDe(temaGlobal))
  },

  setTechoTipo: async (tipo) => {
    set({ techoTipo: tipo })
    const existing = await db.disenoRooms.where('roomId').equals(TECHO_TIPO_ROW).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { nombre: tipo ?? '' })
    else await db.disenoRooms.add({ roomId: TECHO_TIPO_ROW, color: '', nombre: tipo ?? '' })
  },

  setTemaGlobal: async (tema) => {
    // Atuendo, interfaz, fondo y techo siguen al tema de fábrica (el propio o la base
    // de un tema del usuario); la escena usa el tema completo vía getTema().
    const base = baseDe(tema)
    const prevBase = baseDe(get().temaGlobal)
    const fondoPorTema = fondoSugeridoPorTema(base)
    const techoPorTema = techoSugeridoPorTema(base)
    // Al cambiar de tema se aplica su estilo/efectos (el guardado o el sugerido).
    const { estilo, efectos, config } = resolverEstilo(
      tema,
      get().temasOverrides,
      get().estiloSinTema,
      get().efectosSinTema,
      get().efectosConfigSinTema,
    )
    // El tema también viste al personaje: al pasar de «sin tema» a un tema se respalda
    // la ropa (el respaldo sobrevive a cambiar de un tema a otro) y al quitarlo se repone.
    // Va en el mismo set() que la escena para que casa y avatar cambien a la vez.
    let avatar = get().avatar
    if (base) {
      if (base !== prevBase)
        avatar = {
          ...avatar,
          ropa: ATUENDO_POR_TEMA[base],
          ropaSinTema: prevBase ? avatar.ropaSinTema : ropaSinTemaLimpia(avatar.ropa),
        }
    } else if (avatar.ropaSinTema) {
      // «Sin tema» desviste aunque el tema ya estuviera en null (el tema pudo
      // irse por sync o por otra vía sin pasar por aquí, y la ropa quedarse).
      avatar = { ...avatar, ropa: ropaSinTemaLimpia(avatar.ropaSinTema), ropaSinTema: undefined }
    } else if (esAtuendoDeTema(avatar.ropa)) {
      // Sin respaldo (tema puesto por una versión anterior o fila venida del
      // sync sin la columna): si lleva tal cual el atuendo de un tema, se quita.
      avatar = { ...avatar, ropa: {} }
    }
    const ropaCambio = avatar !== get().avatar
    set({
      temaGlobal: tema,
      fondoId: fondoPorTema,
      fondoImagenActivo: null,
      techoTipo: techoPorTema,
      estiloVisual: estilo,
      efectosVisuales: efectos,
      efectosConfig: config,
      avatar,
    })
    // La interfaz (color, luz, forma y tinte) sigue al tema; síncrono, vive en localStorage.
    useAjustes.getState().aplicarAparienciaDeTema(base)
    // Los asistentes también se visten (y se desvisten) con el tema.
    const asistentesListos = useAsistentes.getState().vestirPorTema(base, prevBase)
    const existing = await db.disenoRooms.where('roomId').equals(TEMA_ROW).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { nombre: tema ?? '' })
    else await db.disenoRooms.add({ roomId: TEMA_ROW, color: '', nombre: tema ?? '' })
    const et = await db.disenoRooms.where('roomId').equals(TECHO_TIPO_ROW).first()
    if (et?.id) await db.disenoRooms.update(et.id, { nombre: techoPorTema ?? '' })
    else await db.disenoRooms.add({ roomId: TECHO_TIPO_ROW, color: '', nombre: techoPorTema ?? '' })
    const anim = get().animacionesFondo
    await guardarFondoRow(
      fondoPorTema,
      anim,
      get().animacionesIntensidad,
      get().animacionesIds,
      null,
      get().fondoColorFijo,
    )
    if (ropaCambio) await guardarAvatar(get().avatar)
    await asistentesListos
  },

  setTemaOverride: async (tema, patch) => {
    const prev = get().temasOverrides[tema]
    const merged: TemaOverride = {
      ...prev,
      ...patch,
      shell: { ...prev?.shell, ...patch.shell },
      luz: { ...prev?.luz, ...patch.luz },
      niebla: { ...prev?.niebla, ...patch.niebla },
    }
    const temasOverrides = { ...get().temasOverrides, [tema]: merged }
    aplicarOverridesTema(temasOverrides)
    set({ temasOverrides, temaRev: get().temaRev + 1 })
    const roomId = temaOvRow(tema)
    await enCola(async () => {
      const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
      if (existing?.id) await db.disenoRooms.update(existing.id, { temaOverride: merged })
      else await db.disenoRooms.add({ roomId, color: '', temaOverride: merged })
    })
  },

  resetTema: async (tema) => {
    const temasOverrides = { ...get().temasOverrides }
    delete temasOverrides[tema]
    aplicarOverridesTema(temasOverrides)
    // Al restaurar, el estilo del tema vuelve a su sugerido: refresca el activo si es el tema en uso.
    const { estilo, efectos, config } = resolverEstilo(
      get().temaGlobal,
      temasOverrides,
      get().estiloSinTema,
      get().efectosSinTema,
      get().efectosConfigSinTema,
    )
    set({
      temasOverrides,
      temaRev: get().temaRev + 1,
      estiloVisual: estilo,
      efectosVisuales: efectos,
      efectosConfig: config,
    })
    await enCola(() => db.disenoRooms.where('roomId').equals(temaOvRow(tema)).delete())
  },

  crearTema: async (def) => {
    const temasUsuario = [...get().temasUsuario.filter((t) => t.id !== def.id), def]
    aplicarTemasUsuario(temasUsuario)
    set({ temasUsuario })
    const roomId = temaDefRow(def.id)
    await enCola(async () => {
      const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
      if (existing?.id) await db.disenoRooms.update(existing.id, { temaDef: def })
      else await db.disenoRooms.add({ roomId, color: '', temaDef: def })
    })
    await get().setTemaGlobal(def.id)
  },

  borrarTema: async (id) => {
    if (get().temaGlobal === id) await get().setTemaGlobal(null)
    if (get().temasUsuario.some((t) => t.id === id)) {
      const temasUsuario = get().temasUsuario.filter((t) => t.id !== id)
      const temasOverrides = { ...get().temasOverrides }
      delete temasOverrides[id]
      aplicarTemasUsuario(temasUsuario)
      aplicarOverridesTema(temasOverrides)
      set({ temasUsuario, temasOverrides, temaRev: get().temaRev + 1 })
      await enCola(() =>
        db.disenoRooms.where('roomId').anyOf([temaDefRow(id), temaOvRow(id)]).delete(),
      )
      return
    }
    // De fábrica: se oculta del selector; su personalización se conserva por si vuelve.
    const temasOcultos = [...new Set([...get().temasOcultos, id])]
    set({ temasOcultos })
    await enCola(() => guardarTemasOcultos(temasOcultos))
  },

  restaurarTemasFabrica: async () => {
    set({ temasOcultos: [] })
    await enCola(() => guardarTemasOcultos([]))
  },

  setEstiloVisual: async (estilo) => {
    // Elegir un estilo es un ATAJO: rellena la config de efectos con la del preset.
    const config = configDeEstilo(estilo)
    set({ estiloVisual: estilo, efectosConfig: config })
    const { temaGlobal } = get()
    if (temaGlobal == null) {
      set({ estiloSinTema: estilo, efectosConfigSinTema: config })
      await guardarEstiloRow(estilo, get().efectosSinTema, config)
    } else {
      await get().setTemaOverride(temaGlobal, { estilo, efectosConfig: config })
    }
  },

  setEfectosVisuales: async (activo) => {
    set({ efectosVisuales: activo })
    const { temaGlobal } = get()
    if (temaGlobal == null) {
      set({ efectosSinTema: activo })
      await guardarEstiloRow(get().estiloSinTema, activo, get().efectosConfigSinTema)
    } else {
      await get().setTemaOverride(temaGlobal, { efectos: activo })
    }
  },

  setEfecto: async (id, estado) => {
    const config = { ...get().efectosConfig, [id]: estado }
    set({ efectosConfig: config })
    const { temaGlobal } = get()
    if (temaGlobal == null) {
      set({ efectosConfigSinTema: config })
      await guardarEstiloRow(get().estiloSinTema, get().efectosSinTema, config)
    } else {
      await get().setTemaOverride(temaGlobal, { efectosConfig: config })
    }
  },

  setFondoId: async (fondo) => {
    set({ fondoId: fondo, fondoImagenActivo: null })
    await guardarFondoRow(
      fondo,
      get().animacionesFondo,
      get().animacionesIntensidad,
      get().animacionesIds,
      null,
      get().fondoColorFijo,
    )
  },

  setFondoColorFijo: async (color) => {
    set({ fondoId: 'color_fijo', fondoColorFijo: color, fondoImagenActivo: null })
    await guardarFondoRow(
      'color_fijo',
      get().animacionesFondo,
      get().animacionesIntensidad,
      get().animacionesIds,
      null,
      color,
    )
  },

  setFondoImagenActivo: async (id) => {
    if (id != null && !get().fondosImagen.some((f) => f.id === id)) return
    set({ fondoImagenActivo: id })
    await guardarFondoRow(
      get().fondoId,
      get().animacionesFondo,
      get().animacionesIntensidad,
      get().animacionesIds,
      id,
      get().fondoColorFijo,
    )
  },

  agregarFondoImagen: async (blob, nombre, ajuste = AJUSTE_FONDO_DEFAULT) => {
    const { ancho, alto } = await medirImagen(blob)
    const item: Omit<FondoImagen, 'id'> = {
      nombre: nombre.trim() || tGlobal('fondo.nombreDefecto', 'Mi fondo'),
      imagen: blob,
      ancho,
      alto,
      ...ajusteADb(ajuste),
      creado: new Date().toISOString(),
    }
    const id = await db.fondosImagen.add(item)
    const nuevo = { id, ...item }
    set((s) => ({ fondosImagen: [nuevo, ...s.fondosImagen], fondoImagenActivo: id }))
    await guardarFondoRow(
      get().fondoId,
      get().animacionesFondo,
      get().animacionesIntensidad,
      get().animacionesIds,
      id,
      get().fondoColorFijo,
    )
    return id
  },

  actualizarFondoImagen: async (id, patch) => {
    await db.fondosImagen.update(id, patch)
    set((s) => ({
      fondosImagen: s.fondosImagen.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }))
  },

  eliminarFondoImagen: async (id) => {
    await db.fondosImagen.delete(id)
    const eraActivo = get().fondoImagenActivo === id
    set((s) => ({
      fondosImagen: s.fondosImagen.filter((f) => f.id !== id),
      fondoImagenActivo: eraActivo ? null : s.fondoImagenActivo,
    }))
    if (eraActivo) {
      await guardarFondoRow(
        get().fondoId,
        get().animacionesFondo,
        get().animacionesIntensidad,
        get().animacionesIds,
        null,
        get().fondoColorFijo,
      )
    }
  },

  agregarFondoPanel: async (blob, nombre) => {
    const { ancho, alto } = await medirImagen(blob)
    const item: Omit<FondoImagen, 'id'> = {
      nombre: nombre.trim() || tGlobal('fondo.nombreDefecto', 'Mi fondo'),
      imagen: blob,
      ancho,
      alto,
      ...ajusteADb(AJUSTE_FONDO_DEFAULT),
      creado: new Date().toISOString(),
    }
    const id = await db.fondosPanel.add(item)
    set((s) => ({ fondosPanel: [{ id, ...item }, ...s.fondosPanel] }))
    await get().setPanelFondo(id, get().panelFondoAtenuacion)
    return id
  },

  eliminarFondoPanel: async (id) => {
    await db.fondosPanel.delete(id)
    const eraActivo = get().panelFondoId === id
    set((s) => ({
      fondosPanel: s.fondosPanel.filter((f) => f.id !== id),
      panelFondoId: eraActivo ? null : s.panelFondoId,
    }))
    if (eraActivo) await guardarPantallaRow(null, get().panelFondoAtenuacion)
  },

  setPanelFondo: async (id, atenuacion) => {
    if (id != null && !get().fondosPanel.some((f) => f.id === id)) return
    const velo = Math.min(1, Math.max(0, atenuacion))
    set({ panelFondoId: id, panelFondoAtenuacion: velo })
    await guardarPantallaRow(id, velo)
  },

  guardarTemaPropio: async (nombre) => {
    const base = get().temaGlobal
    // Sin tema activo no hay nada que congelar (la personalización vive por tema base).
    if (!base) return
    const item: Omit<TemaPropio, 'id'> = {
      nombre: nombre.trim().slice(0, 40) || tGlobal('tema.nombreDefecto', 'Mi tema'),
      base,
      override: get().temasOverrides[base] ?? {},
      fondoId: get().fondoId,
      fondoColorFijo: get().fondoColorFijo,
      fondoImagenActivo: get().fondoImagenActivo,
      creado: new Date().toISOString(),
    }
    const id = await db.temasPropios.add(item)
    set((s) => ({ temasPropios: [{ id, ...item }, ...s.temasPropios] }))
  },

  aplicarTemaPropio: async (id) => {
    const tp = get().temasPropios.find((t) => t.id === id)
    if (!tp) return
    // `setTemaGlobal` reinicia el fondo al sugerido por el tema, así que el fondo
    // guardado se repone DESPUÉS.
    await get().setTemaGlobal(tp.base)
    await get().setTemaOverride(tp.base, tp.override)
    await get().setFondoId(tp.fondoId as FondoId)
    if (tp.fondoId === 'color_fijo') await get().setFondoColorFijo(tp.fondoColorFijo)
    // La imagen pudo borrarse desde que se guardó el tema: `setFondoImagenActivo`
    // ignora los ids que ya no existen y el fondo se queda en el preset.
    if (tp.fondoImagenActivo != null) await get().setFondoImagenActivo(tp.fondoImagenActivo)
  },

  eliminarTemaPropio: async (id) => {
    await db.temasPropios.delete(id)
    set((s) => ({ temasPropios: s.temasPropios.filter((t) => t.id !== id) }))
  },

  setAnimacionesFondo: async (activo) => {
    set({ animacionesFondo: activo })
    await guardarFondoRow(
      get().fondoId,
      activo,
      get().animacionesIntensidad,
      get().animacionesIds,
      get().fondoImagenActivo,
      get().fondoColorFijo,
    )
  },

  setAnimacionesIntensidad: async (valor) => {
    const intensidad = Math.min(1, Math.max(0.1, valor))
    set({ animacionesIntensidad: intensidad })
    await guardarFondoRow(
      get().fondoId,
      get().animacionesFondo,
      intensidad,
      get().animacionesIds,
      get().fondoImagenActivo,
      get().fondoColorFijo,
    )
  },

  setAnimacionesIds: async (ids) => {
    // Sin ninguna elegida se vuelve al modo automático (para dejar el cielo quieto
    // está el interruptor, no una lista vacía).
    const limpio = ids?.length ? ids : null
    set({ animacionesIds: limpio })
    await guardarFondoRow(
      get().fondoId,
      get().animacionesFondo,
      get().animacionesIntensidad,
      limpio,
      get().fondoImagenActivo,
      get().fondoColorFijo,
    )
  },

  setMapaSuperficie: async (ajustes) => {
    set({ mapaSuperficie: ajustes })
    await guardarMapaSuperficieRow(ajustes)
  },

  setRoomColor: async (roomId, color) => {
    set((s) => ({ roomColors: { ...s.roomColors, [roomId]: color } }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { color })
    else await db.disenoRooms.add({ roomId, color, nombre: '' })
  },

  setRoomName: async (roomId, nombre) => {
    set((s) => ({ roomNames: { ...s.roomNames, [roomId]: nombre } }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { nombre })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre })
    }
  },

  setRoomPisoTipo: async (roomId, tipo) => {
    const colorFallback =
      get().roomPisoColors[roomId] ?? colorCuarto(roomId)
    set((s) => {
      const activa = { ...s.roomPisoImagenActiva }
      const cols = { ...s.roomPisoColors }
      if (tipo !== null) {
        activa[roomId] = false // un material concreto desactiva la imagen (sin borrarla)
        delete cols[roomId]   // la textura se muestra nativa; el color es un tinte opcional
      } else {
        cols[roomId] = cols[roomId] ?? colorFallback
      }
      return {
        roomPisoTipos: { ...s.roomPisoTipos, [roomId]: tipo },
        roomPisoImagenActiva: activa,
        roomPisoColors: cols,
      }
    })
    // Si hay imagen guardada y seleccionamos una textura, marcarla inactiva en DB
    if (tipo !== null) {
      const row = await db.pisosImagenCuarto.where('roomId').equals(roomId).first()
      if (row?.id) await db.pisosImagenCuarto.update(row.id, { activa: false })
    }
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    const pisoColor = tipo === null ? get().roomPisoColors[roomId] : ''
    if (existing?.id) {
      await db.disenoRooms.update(existing.id, { pisoTipo: tipo ?? '', pisoColor })
    } else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({
        roomId,
        color: defaultColor,
        nombre: '',
        pisoTipo: tipo ?? '',
        ...(tipo === null ? { pisoColor: get().roomPisoColors[roomId] ?? defaultColor } : {}),
      })
    }
  },

  setRoomPisoColor: async (roomId, color) => {
    // Conserva el tipo actual: si hay textura, el color la tinta; si no, es color sólido.
    const tipoActual = get().roomPisoTipos[roomId] ?? null
    set((s) => ({
      roomPisoTipos: { ...s.roomPisoTipos, [roomId]: tipoActual },
      roomPisoColors: { ...s.roomPisoColors, [roomId]: color },
      roomPisoImagenActiva: { ...s.roomPisoImagenActiva, [roomId]: false }, // desactiva la imagen
    }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    const pisoTipo = tipoActual ?? ''
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoTipo, pisoColor: color })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', pisoTipo, pisoColor: color })
    }
  },

  resetRoomPiso: async (roomId) => {
    const url = get().roomPisoImagenes[roomId]
    if (url) URL.revokeObjectURL(url)
    set((s) => {
      const tipos = { ...s.roomPisoTipos }
      const colores = { ...s.roomPisoColors }
      const imgs = { ...s.roomPisoImagenes }
      const activa = { ...s.roomPisoImagenActiva }
      const ajuste = { ...s.roomPisoImagenAjuste }
      delete tipos[roomId]; delete colores[roomId]; delete imgs[roomId]
      delete activa[roomId]; delete ajuste[roomId]
      return { roomPisoTipos: tipos, roomPisoColors: colores, roomPisoImagenes: imgs, roomPisoImagenActiva: activa, roomPisoImagenAjuste: ajuste }
    })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoTipo: '', pisoColor: '' })
    await db.pisosImagenCuarto.where('roomId').equals(roomId).delete()
  },

  setRoomPisoExtTipo: async (roomId, tipo) => {
    set((s) => ({ roomPisoExtTipos: { ...s.roomPisoExtTipos, [roomId]: tipo } }))
    const val = tipo === null ? '__color__' : tipo
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoExtTipo: val })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', pisoExtTipo: val })
    }
  },

  setRoomPisoExtColor: async (roomId, color) => {
    // Elegir un color pasa el exterior a modo "color sólido".
    set((s) => ({
      roomPisoExtTipos: { ...s.roomPisoExtTipos, [roomId]: null },
      roomPisoExtColors: { ...s.roomPisoExtColors, [roomId]: color },
    }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoExtTipo: '__color__', pisoExtColor: color })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', pisoExtTipo: '__color__', pisoExtColor: color })
    }
  },

  resetRoomPisoExt: async (roomId) => {
    set((s) => {
      const tipos = { ...s.roomPisoExtTipos }
      const cols = { ...s.roomPisoExtColors }
      delete tipos[roomId]; delete cols[roomId]
      return { roomPisoExtTipos: tipos, roomPisoExtColors: cols }
    })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoExtTipo: '', pisoExtColor: '' })
  },

  subirRoomPisoImagen: async (roomId, blob) => {
    // Revocar URL anterior si existía
    const oldUrl = get().roomPisoImagenes[roomId]
    if (oldUrl) URL.revokeObjectURL(oldUrl)
    const ajuste = get().roomPisoImagenAjuste[roomId] ?? 'x1'
    const row = await db.pisosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) {
      await db.pisosImagenCuarto.update(row.id, { imagen: blob, ajuste, activa: true })
    } else {
      await db.pisosImagenCuarto.add({ roomId, imagen: blob, ajuste, activa: true })
    }
    const url = URL.createObjectURL(blob)
    // Persiste pisoTipo=null en disenoRooms para que cargar() lo restaure correctamente
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoTipo: '' })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', pisoTipo: '' })
    }
    set((s) => ({
      roomPisoImagenes: { ...s.roomPisoImagenes, [roomId]: url },
      roomPisoImagenActiva: { ...s.roomPisoImagenActiva, [roomId]: true },
      roomPisoTipos: { ...s.roomPisoTipos, [roomId]: null },
    }))
  },

  activarRoomPisoImagen: async (roomId) => {
    const row = await db.pisosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.pisosImagenCuarto.update(row.id, { activa: true })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { pisoTipo: '' })
    set((s) => ({
      roomPisoImagenActiva: { ...s.roomPisoImagenActiva, [roomId]: true },
      roomPisoTipos: { ...s.roomPisoTipos, [roomId]: null },
    }))
  },

  desactivarRoomPisoImagen: async (roomId) => {
    const row = await db.pisosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.pisosImagenCuarto.update(row.id, { activa: false })
    set((s) => ({
      roomPisoImagenActiva: { ...s.roomPisoImagenActiva, [roomId]: false },
    }))
  },

  eliminarRoomPisoImagen: async (roomId) => {
    const url = get().roomPisoImagenes[roomId]
    if (url) URL.revokeObjectURL(url)
    await db.pisosImagenCuarto.where('roomId').equals(roomId).delete()
    set((s) => {
      const imgs = { ...s.roomPisoImagenes }
      const activa = { ...s.roomPisoImagenActiva }
      const ajuste = { ...s.roomPisoImagenAjuste }
      delete imgs[roomId]; delete activa[roomId]; delete ajuste[roomId]
      return { roomPisoImagenes: imgs, roomPisoImagenActiva: activa, roomPisoImagenAjuste: ajuste }
    })
  },

  setRoomPisoImagenAjuste: async (roomId, ajuste) => {
    set((s) => ({ roomPisoImagenAjuste: { ...s.roomPisoImagenAjuste, [roomId]: ajuste } }))
    const row = await db.pisosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.pisosImagenCuarto.update(row.id, { ajuste })
  },

  setRoomTechoTipo: async (roomId, tipo) => {
    // Elegir un material desactiva la imagen (pero la conserva para re-usarla).
    set((s) => ({
      roomTechoTipos: { ...s.roomTechoTipos, [roomId]: tipo },
      roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: false },
    }))
    const imgRow = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (imgRow?.id) await db.techosImagenCuarto.update(imgRow.id, { activa: false })
    const val = tipo === null ? '__color__' : tipo
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoTipo: val })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoTipo: val })
    }
  },

  setRoomTechoColor: async (roomId, color) => {
    // Elegir un color desactiva la imagen (pero la conserva para re-usarla).
    set((s) => {
      const cols = { ...s.roomTechoColors }
      if (color) cols[roomId] = color
      else delete cols[roomId]
      return { roomTechoColors: cols, roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: false } }
    })
    const imgRow = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (imgRow?.id) await db.techosImagenCuarto.update(imgRow.id, { activa: false })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoColor: color ?? '' })
    else if (color) {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoColor: color })
    }
  },

  subirRoomTechoImagen: async (roomId, blob) => {
    const oldUrl = get().roomTechoImagenes[roomId]
    if (oldUrl) URL.revokeObjectURL(oldUrl)
    const ajuste = get().roomTechoImagenAjuste[roomId] ?? 'x1'
    const row = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.techosImagenCuarto.update(row.id, { imagen: blob, ajuste, activa: true })
    else await db.techosImagenCuarto.add({ roomId, imagen: blob, ajuste, activa: true })
    const url = URL.createObjectURL(blob)
    set((s) => ({
      roomTechoImagenes: { ...s.roomTechoImagenes, [roomId]: url },
      roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: true },
    }))
  },

  activarRoomTechoImagen: async (roomId) => {
    const row = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.techosImagenCuarto.update(row.id, { activa: true })
    set((s) => ({ roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: true } }))
  },

  desactivarRoomTechoImagen: async (roomId) => {
    const row = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.techosImagenCuarto.update(row.id, { activa: false })
    set((s) => ({ roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: false } }))
  },

  eliminarRoomTechoImagen: async (roomId) => {
    const url = get().roomTechoImagenes[roomId]
    if (url) URL.revokeObjectURL(url)
    await db.techosImagenCuarto.where('roomId').equals(roomId).delete()
    set((s) => {
      const imgs = { ...s.roomTechoImagenes }
      const activa = { ...s.roomTechoImagenActiva }
      const ajuste = { ...s.roomTechoImagenAjuste }
      delete imgs[roomId]; delete activa[roomId]; delete ajuste[roomId]
      return { roomTechoImagenes: imgs, roomTechoImagenActiva: activa, roomTechoImagenAjuste: ajuste }
    })
  },

  setRoomTechoImagenAjuste: async (roomId, ajuste) => {
    set((s) => ({ roomTechoImagenAjuste: { ...s.roomTechoImagenAjuste, [roomId]: ajuste } }))
    const row = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (row?.id) await db.techosImagenCuarto.update(row.id, { ajuste })
  },

  subirRoomMuroImagen: async (roomId, clave, blob) => {
    const k = `${roomId}::${clave}`
    const oldUrl = get().roomMuroImagenes[k]
    if (oldUrl) URL.revokeObjectURL(oldUrl)
    const ajuste = get().roomMuroImagenAjuste[k] ?? 'x1'
    const row = await db.murosImagenCuarto.where({ roomId, clave }).first()
    if (row?.id) await db.murosImagenCuarto.update(row.id, { imagen: blob, ajuste, activa: true })
    else await db.murosImagenCuarto.add({ roomId, clave, imagen: blob, ajuste, activa: true })
    const url = URL.createObjectURL(blob)
    set((s) => ({
      roomMuroImagenes: { ...s.roomMuroImagenes, [k]: url },
      roomMuroImagenActiva: { ...s.roomMuroImagenActiva, [k]: true },
      roomMuroImagenAjuste: { ...s.roomMuroImagenAjuste, [k]: ajuste },
    }))
  },

  activarRoomMuroImagen: async (roomId, clave) => {
    const k = `${roomId}::${clave}`
    const row = await db.murosImagenCuarto.where({ roomId, clave }).first()
    if (row?.id) await db.murosImagenCuarto.update(row.id, { activa: true })
    set((s) => ({ roomMuroImagenActiva: { ...s.roomMuroImagenActiva, [k]: true } }))
  },

  desactivarRoomMuroImagen: async (roomId, clave) => {
    const k = `${roomId}::${clave}`
    const row = await db.murosImagenCuarto.where({ roomId, clave }).first()
    if (row?.id) await db.murosImagenCuarto.update(row.id, { activa: false })
    set((s) => ({ roomMuroImagenActiva: { ...s.roomMuroImagenActiva, [k]: false } }))
  },

  eliminarRoomMuroImagen: async (roomId, clave) => {
    const k = `${roomId}::${clave}`
    const url = get().roomMuroImagenes[k]
    if (url) URL.revokeObjectURL(url)
    await db.murosImagenCuarto.where({ roomId, clave }).delete()
    set((s) => {
      const imgs = { ...s.roomMuroImagenes }
      const activa = { ...s.roomMuroImagenActiva }
      const ajuste = { ...s.roomMuroImagenAjuste }
      delete imgs[k]; delete activa[k]; delete ajuste[k]
      return { roomMuroImagenes: imgs, roomMuroImagenActiva: activa, roomMuroImagenAjuste: ajuste }
    })
  },

  setRoomMuroImagenAjuste: async (roomId, clave, ajuste) => {
    const k = `${roomId}::${clave}`
    set((s) => ({ roomMuroImagenAjuste: { ...s.roomMuroImagenAjuste, [k]: ajuste } }))
    const row = await db.murosImagenCuarto.where({ roomId, clave }).first()
    if (row?.id) await db.murosImagenCuarto.update(row.id, { ajuste })
  },

  setRoomTechoForma: async (roomId, forma) => {
    set((s) => ({ roomTechoFormas: { ...s.roomTechoFormas, [roomId]: forma } }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoForma: forma })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoForma: forma })
    }
  },

  setRoomTechoParam: async (roomId, patch) => {
    const actual = get().roomTechoParams[roomId] ?? TECHO_PARAMS_DEFAULT
    const merged = { ...actual, ...patch }
    set((s) => ({ roomTechoParams: { ...s.roomTechoParams, [roomId]: merged } }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoParams: merged })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoParams: merged })
    }
  },

  setRoomTechoCeldaForma: async (roomId, offKey, forma) => {
    const prev = get().roomTechoFormasCelda[roomId] ?? {}
    const next = { ...prev }
    if (forma) next[offKey] = forma
    else delete next[offKey]
    set((s) => {
      const room = { ...s.roomTechoFormasCelda }
      if (Object.keys(next).length) room[roomId] = next
      else delete room[roomId]
      return { roomTechoFormasCelda: room }
    })
    const persistible = Object.keys(next).length ? next : undefined
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoFormasCelda: persistible })
    else if (persistible) {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoFormasCelda: persistible })
    }
  },

  restaurarDisenoCuartos: async (c) => {
    const antes = get()
    set({ ...c })
    // Fila de `disenoRooms` según la rebanada, con la codificación de los setters: '' = sin
    // valor, '__color__' = techo de color liso, techoTipo ausente = heredar el de la casa.
    const filaDe = (s: DisenoCuartos, id: string) => {
      const tt = s.roomTechoTipos[id]
      return {
        color: s.roomColors[id] ?? colorCuarto(id),
        pisoTipo: s.roomPisoTipos[id] ?? '',
        pisoColor: s.roomPisoColors[id] ?? '',
        techoTipo: tt === undefined ? undefined : tt === null ? '__color__' : tt,
        techoColor: s.roomTechoColors[id] ?? '',
        techoForma: s.roomTechoFormas[id],
        techoParams: s.roomTechoParams[id],
        techoFormasCelda: s.roomTechoFormasCelda[id],
      }
    }
    const ids = new Set<string>()
    for (const k of CLAVES_DISENO_CUARTOS) {
      for (const id of Object.keys(antes[k])) ids.add(id)
      for (const id of Object.keys(c[k])) ids.add(id)
    }
    for (const id of ids) {
      const nueva = filaDe(c, id)
      if (JSON.stringify(nueva) === JSON.stringify(filaDe(antes, id))) continue
      const existing = await db.disenoRooms.where('roomId').equals(id).first()
      if (existing?.id) await db.disenoRooms.update(existing.id, nueva)
      else await db.disenoRooms.add({ roomId: id, nombre: '', ...nueva })
    }
  },

  remapearTechoCeldas: async (roomId, anchorAntes, fpAntes, anchorDespues, fpDespues) => {
    const prev = get().roomTechoFormasCelda[roomId]
    if (!prev || !Object.keys(prev).length) return // el cuarto no fabrica techo por celda
    const next = remapearFormasOffTrasAncla(prev, anchorAntes, fpAntes, anchorDespues, fpDespues)
    set((s) => {
      const room = { ...s.roomTechoFormasCelda }
      if (next && Object.keys(next).length) room[roomId] = next
      else delete room[roomId]
      return { roomTechoFormasCelda: room }
    })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoFormasCelda: next })
  },

  resetRoomTecho: async (roomId) => {
    // Vuelve a heredar el techo de la casa, pero CONSERVA la imagen subida
    // (solo se desactiva) para poder re-elegirla después. Solo el botón ✕ la borra.
    set((s) => {
      const tipos = { ...s.roomTechoTipos }
      const cols = { ...s.roomTechoColors }
      const formas = { ...s.roomTechoFormas }
      const params = { ...s.roomTechoParams }
      const formasCelda = { ...s.roomTechoFormasCelda }
      const extra = { ...s.roomTechoExtra }
      delete tipos[roomId]; delete cols[roomId]
      delete formas[roomId]; delete params[roomId]; delete formasCelda[roomId]; delete extra[roomId]
      return {
        roomTechoTipos: tipos, roomTechoColors: cols,
        roomTechoFormas: formas, roomTechoParams: params, roomTechoFormasCelda: formasCelda, roomTechoExtra: extra,
        roomTechoImagenActiva: { ...s.roomTechoImagenActiva, [roomId]: false },
      }
    })
    const imgRow = await db.techosImagenCuarto.where('roomId').equals(roomId).first()
    if (imgRow?.id) await db.techosImagenCuarto.update(imgRow.id, { activa: false })
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) {
      await db.disenoRooms.where('id').equals(existing.id).modify((o) => {
        delete (o as DisenoRoom).techoTipo
        delete (o as DisenoRoom).techoColor
        delete (o as DisenoRoom).techoForma
        delete (o as DisenoRoom).techoParams
        delete (o as DisenoRoom).techoFormasCelda
        delete (o as DisenoRoom).techoExtra
      })
    }
  },

  addTechoLinea: async (roomId, celdas) => {
    const { cells, footprints, ocupadoPorNivel, niveles, gridCols, gridRows } =
      useLayout.getState()
    const anchor = cells[roomId]
    if (!anchor || !celdas.length) return

    const fp = footprints[roomId] ?? FOOTPRINT_DEFAULT
    const base = footprintCells(anchor, fp)
    const baseSet = new Set(base.map((c) => cellId(c.col, c.row)))
    const prev = get().roomTechoExtra[roomId] ?? []
    const prevSet = new Set(prev.map((c) => cellId(c.col, c.row)))
    const nivel = niveles[roomId] ?? 0
    const ocupado = ocupadoPorNivel.get(nivel)
    const ocupadoSup = ocupadoPorNivel.get(nivel + 1)

    const nuevas: import('../house/walls').Cell[] = []
    for (const abs of celdas) {
      if (abs.col < 0 || abs.row < 0 || abs.col > gridCols - 1 || abs.row > gridRows - 1) return
      const k = cellId(abs.col, abs.row)
      if (baseSet.has(k) || prevSet.has(k)) continue
      if (!ocupado || !tileOcupado(ocupado, abs.col, abs.row)) return // toda la línea debe estar sobre cuartos
      if (ocupadoSup && tileOcupado(ocupadoSup, abs.col, abs.row)) return
      nuevas.push(abs)
    }
    if (!nuevas.length) return

    const next = [...prev, ...nuevas]
    set((s) => ({ roomTechoExtra: { ...s.roomTechoExtra, [roomId]: next } }))
    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) await db.disenoRooms.update(existing.id, { techoExtra: next })
    else {
      const defaultColor = colorCuarto(roomId)
      await db.disenoRooms.add({ roomId, color: defaultColor, nombre: '', techoExtra: next })
    }
  },

  desplazarTechoExtra: async (dc, dr) => {
    const prev = get().roomTechoExtra
    const ids = Object.keys(prev)
    if (!ids.length) return
    const next: Record<string, import('../house/walls').Cell[]> = {}
    for (const roomId of ids) {
      next[roomId] = prev[roomId].map((c) => ({ col: c.col + dc, row: c.row + dr }))
    }
    set({ roomTechoExtra: next })
    await Promise.all(
      ids.map(async (roomId) => {
        const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
        if (existing?.id) await db.disenoRooms.update(existing.id, { techoExtra: next[roomId] })
      }),
    )
  },

  ajustarTechoEnContraccion: async (dir) => {
    const prev = get().roomTechoExtra
    const ids = Object.keys(prev)
    if (!ids.length) return

    const filtrar = (c: import('../house/walls').Cell) => {
      if (dir === 'O') return c.col !== 0
      if (dir === 'E') return true // se poda después por gridCols en layout
      if (dir === 'N') return c.row !== 0
      return true
    }
    const dc = dir === 'O' ? -1 : 0
    const dr = dir === 'N' ? -1 : 0

    const next: Record<string, import('../house/walls').Cell[]> = {}
    for (const roomId of ids) {
      const podado = prev[roomId].filter(filtrar).map((c) => ({ col: c.col + dc, row: c.row + dr }))
      if (podado.length) next[roomId] = podado
    }
    set({ roomTechoExtra: next })
    await Promise.all(
      Object.entries(next).map(async ([roomId, extra]) => {
        const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
        if (existing?.id) await db.disenoRooms.update(existing.id, { techoExtra: extra })
      }),
    )
    // Quitar techoExtra vacío de la DB
    for (const roomId of ids) {
      if (next[roomId]) continue
      const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
      if (existing?.id) {
        await db.disenoRooms.where('id').equals(existing.id).modify((o) => {
          delete (o as DisenoRoom).techoExtra
        })
      }
    }
  },

  podarTechoExtra: async (gridCols, gridRows) => {
    const prev = get().roomTechoExtra
    const ids = Object.keys(prev)
    if (!ids.length) return
    const next: Record<string, import('../house/walls').Cell[]> = {}
    for (const roomId of ids) {
      const filtrado = prev[roomId].filter(
        (c) => c.col >= 0 && c.row >= 0 && c.col < gridCols && c.row < gridRows,
      )
      if (filtrado.length) next[roomId] = filtrado
    }
    set({ roomTechoExtra: next })
    await Promise.all(
      ids.map(async (roomId) => {
        const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
        if (!existing?.id) return
        const extra = next[roomId]
        if (extra?.length) await db.disenoRooms.update(existing.id, { techoExtra: extra })
        else {
          await db.disenoRooms.where('id').equals(existing.id).modify((o) => {
            delete (o as DisenoRoom).techoExtra
          })
        }
      }),
    )
  },

  removeTechoLinea: async (roomId, celdas) => {
    const anchor = useLayout.getState().cells[roomId]
    if (!anchor || !celdas.length) return
    const fp = useLayout.getState().footprints[roomId] ?? FOOTPRINT_DEFAULT
    const prev = get().roomTechoExtra[roomId] ?? []
    const quitar = new Set(celdas.map((c) => cellId(c.col, c.row)))
    const resto = prev.filter((c) => !quitar.has(cellId(c.col, c.row)))
    if (resto.length === prev.length) return // nada que quitar

    const base = footprintCells(anchor, fp)
    if (!celdasConexas([...base, ...resto])) return

    set((s) => {
      const extra = { ...s.roomTechoExtra }
      if (resto.length === 0) delete extra[roomId]
      else extra[roomId] = resto
      return { roomTechoExtra: extra }
    })

    const existing = await db.disenoRooms.where('roomId').equals(roomId).first()
    if (existing?.id) {
      if (resto.length === 0) {
        await db.disenoRooms.where('id').equals(existing.id).modify((o) => {
          delete (o as DisenoRoom).techoExtra
        })
      } else {
        await db.disenoRooms.update(existing.id, { techoExtra: resto })
      }
    }
  },

  addObjeto: async (roomId, tipo, color, plantillaId, pos, extra) => {
    const delCuarto = objetosDeCuarto(get().objetos, roomId)
    const { x, z } = pos ?? posDefault(delCuarto.length)
    const item: ObjetoCuarto = {
      roomId,
      tipo,
      color,
      slot: 0,
      x,
      z,
      rotY: 0,
      permanente: delCuarto.length === 0,
      ...(plantillaId ? { plantillaId } : {}),
      ...extra,
    }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
    // Una entrada vive en un solo objeto: el nuevo se la lleva.
    if (item.enlaceApp) await soltarEntrada(item.enlaceApp, id)
    // Un compuesto (el escritorio con su monitor, el sofá con sus cojines) nace ya separado.
    await get().separarCompuesto(id)
    return id
  },

  setObjetoPlantilla: async (id, plantillaId) => {
    set((s) => ({
      objetos: s.objetos.map((o) =>
        o.id === id ? { ...o, plantillaId: plantillaId ?? undefined } : o,
      ),
    }))
    await db.objetosCuarto.update(id, { plantillaId: plantillaId ?? undefined })
  },

  setObjetoEnlace: async (id, url, nombre) => {
    // Un solo destino por objeto: poner (o quitar) el enlace limpia el programa.
    const cambios = {
      enlaceUrl: url ?? undefined,
      programa: undefined,
      enlaceApp: undefined,
      ...(nombre !== undefined ? { nombre: nombre || undefined } : {}),
    }
    set((s) => ({
      objetos: s.objetos.map((o) => (o.id === id ? { ...o, ...cambios } : o)),
    }))
    await db.objetosCuarto.update(id, cambios)
  },

  setObjetoCarpetaWeb: async (id, clave) => {
    const patch = { carpetaWeb: clave ?? undefined }
    set((s) => ({ objetos: s.objetos.map((o) => (o.id === id ? { ...o, ...patch } : o)) }))
    await db.objetosCuarto.update(id, patch)
  },

  setObjetoPrograma: async (id, ruta, nombre) => {
    const cambios = {
      programa: ruta ?? undefined,
      enlaceUrl: undefined,
      enlaceApp: undefined,
      ...(nombre !== undefined ? { nombre: nombre || undefined } : {}),
    }
    set((s) => ({
      objetos: s.objetos.map((o) => (o.id === id ? { ...o, ...cambios } : o)),
    }))
    await db.objetosCuarto.update(id, cambios)
  },

  setObjetoEnlaceApp: async (id, e, nombre) => {
    if (e) await soltarEntrada(e, id)
    const o = get().objetos.find((x) => x.id === id)
    const cambios: Partial<ObjetoCuarto> = {
      enlaceApp: e ?? undefined,
      enlaceUrl: undefined,
      programa: undefined,
      ...(nombre !== undefined ? { nombre: nombre || undefined } : {}),
    }
    // El objeto de una entrada (libro, frasco, mancuerna…) lleva su título pintado:
    // se vuelve a armar con la entrada nueva, o en blanco sin ella.
    if (o?.formaEntrada) {
      cambios.piezas = piezasEntrada(o.formaEntrada, o.color, e)
      if (nombre === undefined && e?.titulo) cambios.nombre = e.titulo
    }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...cambios } : x)),
    }))
    await db.objetosCuarto.update(id, cambios)
  },

  setObjetoApoyo: async (id, nivel) => {
    const { objetos } = get()
    const o = objetos.find((x) => x.id === id)
    const f = o?.apoyoId != null ? objetos.find((x) => x.id === o.apoyoId) : undefined
    if (!o) return
    const cambios: Partial<ObjetoCuarto> =
      nivel == null || !f
        ? { y: 0, apoyoId: undefined, apoyoNivel: undefined }
        : recolocarApoyado({ ...o, apoyoNivel: nivel }, f, f)
    const nuevo = { ...o, ...cambios }
    set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? nuevo : x)) }))
    await db.objetosCuarto.update(id, cambios)
    await seguirApoyados(o, nuevo)
  },

  asentarSobreMuebles: async (ids) => {
    for (const id of ids) {
      const { objetos } = get()
      const o = objetos.find((x) => x.id === id)
      if (!o || o.apoyoId != null || !TIPOS_ENCIMA.has(o.tipo)) continue
      const ap = apoyoEn(objetos, o, o.x ?? 0, o.z ?? 0)
      if (!ap) continue
      set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...ap } : x)) }))
      await db.objetosCuarto.update(id, { ...ap })
    }
  },

  separarCompuesto: async (id) => {
    const o = get().objetos.find((x) => x.id === id)
    if (!o) return
    const creadas = await guardarSeparacion(o)
    if (!creadas) return
    set((s) => ({
      objetos: [...s.objetos.map((x) => (x.id === id ? { ...x, separado: true } : x)), ...creadas],
    }))
  },

  parcharObjeto: async (id, patch) => {
    set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)) }))
    await db.objetosCuarto.update(id, patch)
  },

  addObjetoMapa: async (tipo, color) => {
    const { roomId, x, z } = destinoObjetoNuevo(get().objetos)
    const item = { roomId, tipo, color, slot: 0, x, z, rotY: 0 }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
  },

  sincronizarFlotadorAlberca: async (roomId, hayAgua) => {
    const donas = get().objetos.filter((o) => o.roomId === roomId && o.tipo === TIPO_FLOTADOR)
    if (hayAgua) {
      if (donas.length) return
      // Los objetos del cuarto se dibujan a 0.2 + y: la dona flota en la lámina.
      const item: ObjetoCuarto = {
        roomId,
        tipo: TIPO_FLOTADOR,
        color: COLOR_FLOTADOR,
        slot: 0,
        x: 0,
        z: 0,
        y: AGUA_ALTURA_LOCAL - 0.2,
        rotY: 0,
      }
      const id = await db.objetosCuarto.add(item)
      set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
      return
    }
    // Sin agua la dona quedaría en el aire: se retira (removeObjeto no borra el
    // último objeto de un cuarto, y en una alberca suele ser el único).
    const ids = donas.map((o) => o.id).filter((n): n is number => n != null)
    if (!ids.length) return
    if (ids.includes(useFlotador.getState().instanciaId ?? -1)) useFlotador.getState().salirForzado()
    set((s) => ({
      objetos: s.objetos.filter((o) => o.id == null || !ids.includes(o.id)),
      seleccion: s.seleccion.filter((x) => !ids.includes(x)),
    }))
    await db.objetosCuarto.bulkDelete(ids)
  },

  addObjetoPiezas: async (piezas, color, destino, grupoAccion) => {
    const { roomId, x, z } = destinoObjetoNuevo(get().objetos, destino)
    const item: ObjetoCuarto = {
      roomId, tipo: 'piezas', color, slot: 0, x, z, rotY: 0, piezas,
      ...(grupoAccion ? { grupoAccion } : {}),
    }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
    return id
  },

  addObjetoGlb: async (glb, color, destino) => {
    const { roomId, x, z } = destinoObjetoNuevo(get().objetos, destino)
    const item: ObjetoCuarto = { roomId, tipo: 'glb', color, slot: 0, x, z, rotY: 0, modeloGlb: glb }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
    return id
  },

  setObjetoModeloGlb: async (id, glb) => {
    const patch = { tipo: 'glb', modeloGlb: glb, piezas: undefined }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
  },

  setObjetoFoto: async (id, foto) => {
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, foto } : x)),
    }))
    await db.objetosCuarto.update(id, { foto })
  },

  setObjetoTexto: async (id, texto) => {
    const valor = texto || undefined
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, texto: valor } : x)),
    }))
    await db.objetosCuarto.update(id, { texto: valor })
  },

  sembrarLibreriaBase: async () => {
    const yaBase = new Set(
      get().objetos.filter(esObjetoLibreria).map((o) => o.baseId).filter((n): n is number => n != null),
    )
    const nuevos: ObjetoCuarto[] = []
    // Identidad determinista de siembra: misma biblioteca = mismos uids en
    // cualquier dispositivo (el sync deduplica solo).
    const addLib = (item: ObjetoCuarto) =>
      db.objetosCuarto.add(filaSeed(`objetosCuarto-lib-${item.baseId ?? item.tipo}`, item))
    for (const r of RECURSOS) {
      if (!MODELOS[r.id] || yaBase.has(r.id) || CATS_RETIRADAS.has(r.categoria)) continue
      const item: ObjetoCuarto = {
        roomId: LIBRERIA_ROOM,
        tipo: `recurso:${r.id}`,
        color: MODELOS[r.id].defaultColor,
        slot: 0,
        categoria: r.categoria,
        baseId: r.id,
        nombre: r.nombre,
      }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Vehículos montables: carpeta propia (no vienen de RECURSOS sino del catálogo;
    // se listan aquí para no importar vehiculos.tsx desde el store — ciclo).
    const VEHICULOS_LIB: [string, string, string][] = [
      ['bicicleta', '#ef4444', 'Bicicleta'],
      ['motocicleta', '#8b5cf6', 'Motocicleta'],
      ['automovil', '#3b82f6', 'Automóvil'],
      ['ovni', '#22c55e', 'Platillo OVNI'],
    ]
    const tiposLib = new Set(get().objetos.filter(esObjetoLibreria).map((o) => o.tipo))
    for (const [tipo, color, nombre] of VEHICULOS_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Vehículos', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Cuadro con foto y espejo: ambos son un apoyo de pared con reflejo/imagen
    // real (render dedicado en especiales.tsx; tipos literales por la misma razón).
    const CUADRO_ESPEJO_LIB: [string, string, string][] = [
      ['cuadro-foto', '#8b5a2b', 'Cuadro con foto'],
      ['espejo', '#94a3b8', 'Espejo'],
    ]
    for (const [tipo, color, nombre] of CUADRO_ESPEJO_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Cuadro y espejo', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Fuentes: agua animada (render dedicado en especiales.tsx).
    const FUENTES_LIB: [string, string, string][] = [
      ['fuente', '#a8a29e', 'Fuente clásica'],
      ['estanque', '#78716c', 'Estanque con chorro'],
      ['cascada-pared', '#a8a29e', 'Cascada de pared'],
    ]
    for (const [tipo, color, nombre] of FUENTES_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Fuentes', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Dona flotadora: la alberca ya nace con una, pero desde aquí se pueden poner más.
    if (!tiposLib.has(TIPO_FLOTADOR)) {
      const item: ObjetoCuarto = {
        roomId: LIBRERIA_ROOM, tipo: TIPO_FLOTADOR, color: COLOR_FLOTADOR, slot: 0, categoria: 'Alberca', nombre: NOMBRE_FLOTADOR,
      }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Migración: bibliotecas sembradas antes de separar 'Especiales' en las dos
    // carpetas de arriba deben mover sus filas ya existentes a la carpeta nueva.
    const MIGRA_CATEGORIA: [string, string][] = [
      ['cuadro-foto', 'Cuadro y espejo'],
      ['espejo', 'Cuadro y espejo'],
      ['fuente', 'Fuentes'],
      ['estanque', 'Fuentes'],
      ['cascada-pared', 'Fuentes'],
    ]
    for (const o of get().objetos) {
      if (o.id == null || !esObjetoLibreria(o) || o.categoria !== 'Especiales') continue
      const cat = MIGRA_CATEGORIA.find(([tipo]) => tipo === o.tipo)?.[1]
      if (!cat) continue
      await db.objetosCuarto.update(o.id, { categoria: cat })
      set((s) => ({
        objetos: s.objetos.map((x) => (x.id === o.id ? { ...x, categoria: cat } : x)),
      }))
    }
    // Juegos de parque: carpeta propia; el carrusel gira y el columpio se mece solos.
    const PARQUE_LIB: [string, string, string][] = [
      ['resbaladilla', '#ef4444', 'Resbaladilla'],
      ['pasamanos', '#3b82f6', 'Pasamanos'],
      ['carrusel', '#f59e0b', 'Carrusel'],
      ['columpio', '#22c55e', 'Columpio'],
    ]
    for (const [tipo, color, nombre] of PARQUE_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Parque', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Luces: carpeta propia; emiten luz real de noche (pointLight + emissive).
    // Nombre distinto de la categoría "Iluminación" de RECURSOS (mobiliario sin luz real):
    // usar el mismo nombre mezclaría ambas carpetas en una sola.
    const LUCES_LIB: [string, string, string][] = [
      ['antorcha', '#6b4423', 'Antorcha'],
      ['farol', '#2f2f33', 'Farol'],
      ['lampara-pie', '#c99a52', 'Lámpara de pie'],
      ['vela', '#c9a227', 'Vela'],
    ]
    for (const [tipo, color, nombre] of LUCES_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Luces', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Anuncios: letreros con texto/foto del usuario (espectacular tipo carretera,
    // marquesina Las Vegas y neón; render dedicado en especiales.tsx).
    const ANUNCIOS_LIB: [string, string, string][] = [
      ['espectacular', '#64748b', 'Espectacular de carretera'],
      ['letrero-vegas', '#b91c1c', 'Letrero Las Vegas'],
      ['letrero-neon', '#22d3ee', 'Letrero de neón'],
    ]
    for (const [tipo, color, nombre] of ANUNCIOS_LIB) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = { roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria: 'Anuncios', nombre }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Migración: filas ya sembradas como 'Iluminación' (categoría que colisionaba
    // con la de RECURSOS) deben pasar a 'Luces'.
    const TIPOS_LUCES = new Set(LUCES_LIB.map(([tipo]) => tipo))
    for (const o of get().objetos) {
      if (o.id == null || !esObjetoLibreria(o) || o.categoria !== 'Iluminación' || !TIPOS_LUCES.has(o.tipo)) continue
      await db.objetosCuarto.update(o.id, { categoria: 'Luces' })
      set((s) => ({
        objetos: s.objetos.map((x) => (x.id === o.id ? { ...x, categoria: 'Luces' } : x)),
      }))
    }
    // Objetos principales de plantilla: el objeto animado que encarna cada app
    // (render dedicado en especialesPlantilla.tsx; se colocan como principal al amueblar).
    for (const [tipo, meta] of Object.entries(META_ESPECIAL_PLANTILLA)) {
      if (tiposLib.has(tipo)) continue
      const item: ObjetoCuarto = {
        roomId: LIBRERIA_ROOM, tipo, color: meta.color, slot: 0, categoria: 'Principales', nombre: meta.nombre,
      }
      const id = await addLib(item)
      nuevos.push({ id, ...item })
    }
    // Retirada de las carpetas anticuadas (Estructural, Estructural / Deco,
    // Terreno): su contenido era la versión suelta de lo que ahora es el
    // catálogo de la casa. Solo se borran las filas de la BIBLIOTECA — lo que ya
    // esté colocado en el mapa se queda donde está.
    const retirar = get().objetos.filter(
      (o) => o.id != null && esObjetoLibreria(o) && CATS_RETIRADAS.has(o.categoria ?? ''),
    )
    if (retirar.length) {
      const ids = retirar.map((o) => o.id as number)
      await db.objetosCuarto.bulkDelete(ids)
      const fuera = new Set(ids)
      set((s) => ({ objetos: s.objetos.filter((o) => o.id == null || !fuera.has(o.id)) }))
    }
    if (nuevos.length) set((s) => ({ objetos: [...s.objetos, ...nuevos] }))
    return nuevos.length
  },

  addObjetoLibreria: async (tipo, color, categoria, piezas, grupoAccion) => {
    const item: ObjetoCuarto = {
      roomId: LIBRERIA_ROOM, tipo, color, slot: 0, categoria,
      ...(piezas ? { piezas } : {}),
      ...(grupoAccion ? { grupoAccion } : {}),
    }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
    return id
  },

  instanciarObjetoEnMapa: async (libId, pos, roomId) => {
    const lib = get().objetos.find((o) => o.id === libId)
    if (!lib) return null
    // Con `pos` explícita (p. ej. el chat la suelta junto al jugador) va libre al mapa;
    // sin ella manda el destino elegido (mapa o cuarto) y, en su defecto, el contexto.
    const destino = pos
      ? { roomId: MAPA_ROOM, x: pos.x, z: pos.z }
      : destinoObjetoNuevo(get().objetos, roomId)
    const item: ObjetoCuarto = {
      roomId: destino.roomId,
      tipo: lib.tipo,
      color: lib.color,
      slot: 0,
      x: destino.x,
      z: destino.z,
      rotY: 0,
      libreriaId: libId,
      ...(lib.piezas ? { piezas: JSON.parse(JSON.stringify(lib.piezas)) as Pieza3D[] } : {}),
      ...(lib.foto ? { foto: lib.foto } : {}),
      ...(lib.texto ? { texto: lib.texto } : {}),
      ...(lib.escala ? { escala: lib.escala } : {}),
      ...(lib.fx != null ? { fx: lib.fx } : {}),
      ...(lib.animacion
        ? { animacion: JSON.parse(JSON.stringify(lib.animacion)) as AnimacionModelo }
        : {}),
      ...(lib.grupoAccion ? { grupoAccion: lib.grupoAccion } : {}),
      // La receta del taller viaja con la copia: si no, la instancia colocada
      // no se puede reabrir para ajustarle las medidas.
      ...(lib.mueble ? { mueble: JSON.parse(JSON.stringify(lib.mueble)) as Mueble } : {}),
    }
    const id = await db.objetosCuarto.add(item)
    set((s) => ({ objetos: [...s.objetos, { id, ...item }] }))
    // En el inventario se ve el conjunto; colocado, suelta sus partes.
    await get().separarCompuesto(id)
    return id
  },

  renombrarCategoriaLibreria: async (oldCat, newCat) => {
    const cat = newCat.trim()
    if (!cat || cat === oldCat) return
    const afectados = get().objetos.filter((o) => esObjetoLibreria(o) && o.categoria === oldCat)
    set((s) => ({
      objetos: s.objetos.map((o) =>
        esObjetoLibreria(o) && o.categoria === oldCat ? { ...o, categoria: cat } : o,
      ),
    }))
    for (const o of afectados) if (o.id != null) await db.objetosCuarto.update(o.id, { categoria: cat })
  },

  reordenarLibreria: async (cambios) => {
    set((s) => ({
      objetos: s.objetos.map((o) => {
        const c = cambios.find((x) => x.id === o.id)
        return c ? { ...o, categoria: c.categoria, orden: c.orden } : o
      }),
    }))
    for (const c of cambios) await db.objetosCuarto.update(c.id, { categoria: c.categoria, orden: c.orden })
  },

  setObjetoPiezas: async (id, piezas, grupoAccion) => {
    // 'ninguno' (la IA lo dijo explícito) limpia; undefined/null (sin clasificar
    // esta vez) deja intacta una corrección manual previa del editor.
    const patch: Partial<ObjetoCuarto> = { piezas }
    if (grupoAccion === 'ninguno') patch.grupoAccion = undefined
    else if (grupoAccion) patch.grupoAccion = grupoAccion
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
  },

  convertirObjetoAPiezas: async (id, piezas) => {
    const o = get().objetos.find((x) => x.id === id)
    if (!o || o.tipo === 'piezas') return
    // Traslada el grupo de acción (explícito, o el default de 'silla' — ver
    // GRUPO_ACCION_DEFAULT en house/catalogo.tsx) para no perder "sentarse" al convertir.
    const grupo = o.grupoAccion ?? (o.tipo === 'silla' ? 'asiento' : undefined)
    const patch: Partial<ObjetoCuarto> = {
      tipo: 'piezas', tipoOriginal: o.tipo, piezas, ...(grupo ? { grupoAccion: grupo } : {}),
    }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
  },

  restaurarObjetoPredeterminado: async (id) => {
    const o = get().objetos.find((x) => x.id === id)
    if (!o?.tipoOriginal) return
    const patch = {
      tipo: o.tipoOriginal,
      piezas: undefined,
      tipoOriginal: undefined,
      grupoAccion: undefined,
      mueble: undefined,
    }
    const despues = { ...o, ...patch }
    set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? despues : x)) }))
    await db.objetosCuarto.update(id, patch)
    // Si el modelo de fábrica tiene dónde apoyar (un compuesto separado), lo de
    // encima lo sigue; si no, se queda donde está, suelto. Lo del suelo sigue siendo suyo.
    if (superficiesDeObjeto(despues).length) {
      await seguirApoyados(o, despues)
      return
    }
    const suelto = { apoyoId: undefined, apoyoNivel: undefined }
    const hijos = get().objetos.filter((x) => x.apoyoId === id && x.id != null && x.apoyoNivel !== NIVEL_SUELO)
    const ids = new Set(hijos.map((h) => h.id))
    set((s) => ({ objetos: s.objetos.map((x) => (ids.has(x.id) ? { ...x, ...suelto } : x)) }))
    await Promise.all(hijos.map((h) => db.objetosCuarto.update(h.id!, suelto)))
  },

  setObjetoGrupoAccion: async (id, grupo) => {
    const patch = { grupoAccion: grupo ?? undefined }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
  },

  setObjetoNombre: async (id, nombre) => {
    const limpio = nombre || undefined
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, nombre: limpio } : x)),
    }))
    await db.objetosCuarto.update(id, { nombre: limpio })
  },

  setObjetoMueble: async (id, mueble) => {
    const antes = get().objetos.find((x) => x.id === id)
    set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? { ...x, mueble } : x)) }))
    await db.objetosCuarto.update(id, { mueble })
    // Reeditado en el taller: lo apoyado se ajusta a los niveles nuevos.
    if (antes?.mueble && mueble) await seguirApoyados(antes, { ...antes, mueble })
  },

  setObjetoRotacion: async (id, rotY) => {
    const grados = ((rotY % 360) + 360) % 360
    const antes = get().objetos.find((x) => x.id === id)
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, rotY: grados } : x)),
    }))
    await db.objetosCuarto.update(id, { rotY: grados })
    if (antes) await seguirApoyados(antes, { ...antes, rotY: grados })
  },

  setObjetoRotEje: async (id, eje, grados) => {
    const g = ((grados % 360) + 360) % 360
    const patch: Partial<ObjetoCuarto> =
      eje === 'x' ? { rotX: g } : eje === 'z' ? { rotZ: g } : { rotY: g }
    const antes = get().objetos.find((x) => x.id === id)
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
    if (antes && eje === 'y') await seguirApoyados(antes, { ...antes, ...patch })
  },

  setObjetoAltura: async (id, y) => {
    const alt = Math.max(0, y)
    const antes = get().objetos.find((x) => x.id === id)
    // La altura puesta a mano manda: el objeto deja de estar apoyado.
    const patch: Partial<ObjetoCuarto> =
      antes?.apoyoId != null ? { y: alt, apoyoId: undefined, apoyoNivel: undefined } : { y: alt }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
    if (antes) await seguirApoyados(antes, { ...antes, ...patch })
  },

  setObjetoColor: async (id, color) => {
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, color } : x)),
    }))
    await db.objetosCuarto.update(id, { color })
  },

  setObjetoColor2: async (id, color2) => {
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, color2 } : x)),
    }))
    await db.objetosCuarto.update(id, { color2 })
  },

  setObjetoEscala: async (id, escala) => {
    const antes = get().objetos.find((x) => x.id === id)
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, escala } : x)),
    }))
    await db.objetosCuarto.update(id, { escala })
    if (antes) await seguirApoyados(antes, { ...antes, escala })
  },

  setObjetoFx: async (id, fx) => {
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, fx } : x)),
    }))
    await db.objetosCuarto.update(id, { fx })
  },

  setObjetoAnimacion: async (id, anim) => {
    // Al darle vida hay que sellar sus marcas: sin ellas, `ahora - undefined`
    // dejaría al objeto hambriento y aburrido desde el primer frame.
    const previo = get().objetos.find((x) => x.id === id)
    const estrena = anim?.preset === 'vida' && previo?.vidaComidaEn == null
    const patch = estrena
      ? { animacion: anim, vidaComidaEn: Date.now(), vidaMimoEn: Date.now() }
      : { animacion: anim }
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    // Con undefined, Dexie elimina la clave de la fila (quitar animación).
    await db.objetosCuarto.update(id, patch)
  },

  restaurarObjeto: async (o) => {
    if (o.id == null) return
    set((s) => ({ objetos: s.objetos.map((x) => (x.id === o.id ? o : x)) }))
    await db.objetosCuarto.put(o)
  },

  setObjetoVida: async (id, patch) => {
    set((s) => ({
      objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
    await db.objetosCuarto.update(id, patch)
  },

  setObjetoPos: (id, x, z, extra) =>
    set((s) => ({
      objetos: s.objetos.map((o) => (o.id === id ? { ...o, x, z, ...extra } : o)),
    })),

  setObjetoPose: async (id, x, z, rotY) => {
    const grados = ((rotY % 360) + 360) % 360
    set((s) => ({
      objetos: s.objetos.map((o) => (o.id === id ? { ...o, x, z, rotY: grados } : o)),
    }))
    await db.objetosCuarto.update(id, { x, z, rotY: grados })
  },

  nudgeObjeto: async (id, dx, dz) => {
    const { objetos } = get()
    const o = objetos.find((x) => x.id === id)
    if (!o) return
    // Mueve también al resto del grupo y lo apoyado encima, cada miembro acotado a su propio cuarto.
    const acomp = acompanantesDe(objetos, o)
    const miembros = [o, ...objetos.filter((m) => m.id != null && acomp.includes(m.id))]
    const cambios = miembros.map((m) => {
      let nx = (m.x ?? 0) + dx
      let nz = (m.z ?? 0) + dz
      if (!esObjetoMapa(m)) {
        const size = useLayout.getState().sizes[m.roomId] ?? SIZE_DEFAULT
        const halfW = (size.w * SIZE) / 2 - 0.7
        const halfH = (size.h * SIZE) / 2 - 0.7
        nx = Math.max(-halfW, Math.min(halfW, nx))
        nz = Math.max(-halfH, Math.min(halfH, nz))
      }
      return { id: m.id as number, x: nx, z: nz } as Partial<ObjetoCuarto> & { id: number }
    })
    // Solo, sube o baja al mueble que quede debajo (el mismo encaje que al soltarlo).
    if (!acomp.length) {
      const ap = apoyoEn(objetos, o, cambios[0].x ?? 0, cambios[0].z ?? 0)
      Object.assign(cambios[0], ap ?? (o.apoyoId != null ? { y: 0, apoyoId: undefined, apoyoNivel: undefined } : {}))
    }
    set((s) => ({
      objetos: s.objetos.map((x) => {
        const c = cambios.find((c) => c.id === x.id)
        return c ? { ...x, ...c } : x
      }),
    }))
    await Promise.all(cambios.map(({ id: cid, ...c }) => db.objetosCuarto.update(cid, c)))
  },

  reescalarObjetosMapa: async (factor) => {
    // `cellToWorld` es lineal en SPACING y está centrada en (0,0): multiplicar x/z por
    // nuevoTam/viejoTam deja cada objeto en SU MISMA celda. La `y` no se toca — las alturas
    // (WALL_H) no dependen del tamaño de celda. Los objetos DE CUARTO tampoco: sus coords
    // son locales al cuarto, que ya escala solo.
    const cambios = get()
      .objetos.filter((o) => o.id != null && esObjetoMapa(o))
      .map((o) => ({ id: o.id as number, x: (o.x ?? 0) * factor, z: (o.z ?? 0) * factor }))
    if (!cambios.length) return
    set((s) => ({
      objetos: s.objetos.map((o) => {
        const c = cambios.find((c) => c.id === o.id)
        return c ? { ...o, x: c.x, z: c.z } : o
      }),
    }))
    await Promise.all(cambios.map((c) => db.objetosCuarto.update(c.id, { x: c.x, z: c.z })))
  },

  startObjetoDrag: (id, elevado = false) => {
    const { objetos } = get()
    const o = objetos.find((x) => x.id === id)
    const offsets: Record<number, { x: number; z: number }> = {}
    // Viajan con él su grupo y lo apoyado encima (y lo apoyado en eso).
    for (const mid of o ? acompanantesDe(objetos, o) : []) {
      const m = objetos.find((x) => x.id === mid)!
      offsets[mid] = { x: (m.x ?? 0) - (o!.x ?? 0), z: (m.z ?? 0) - (o!.z ?? 0) }
    }
    inicioArrastre = o ? { x: o.x ?? 0, z: o.z ?? 0, apoyoId: o.apoyoId } : null
    set({ draggingObjeto: id, dragGroupOffsets: offsets, arrastreElevado: elevado })
  },

  endObjetoDrag: async () => {
    const id = get().draggingObjeto
    const acomp = Object.keys(get().dragGroupOffsets).map(Number)
    set({ draggingObjeto: null, dragGroupOffsets: {}, arrastreElevado: false })
    if (id == null) return
    const { objetos } = get()
    const o = objetos.find((x) => x.id === id)
    if (!o) return

    // Un objeto libre del mapa soltado dentro de un cuarto pasa a PERTENECER al cuarto
    // (desde entonces se mueve con él): reasigna roomId y pasa a coords locales del cuarto.
    // Con acompañantes (grupo o cosas encima) no: se quedarían en el mapa sin él.
    if (esObjetoMapa(o) && !acomp.length) {
      const roomId = cuartoEnMundo(o.x ?? 0, o.z ?? 0)
      if (roomId) {
        const [cx, , cz] = roomWorldPos(roomId)
        const size = useLayout.getState().sizes[roomId] ?? SIZE_DEFAULT
        const hw = (size.w * SIZE) / 2 - 0.7
        const hh = (size.h * SIZE) / 2 - 0.7
        const nx = Math.max(-hw, Math.min(hw, (o.x ?? 0) - cx))
        const nz = Math.max(-hh, Math.min(hh, (o.z ?? 0) - cz))
        // Suelto en el cuarto: el apoyo que tuviera en el mapa ya no aplica.
        const patch = { roomId, x: nx, z: nz, y: o.apoyoId != null ? 0 : o.y, apoyoId: undefined, apoyoNivel: undefined }
        set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...patch } : x)) }))
        await db.objetosCuarto.update(id, patch)
        return
      }
    }

    // Solo, se asienta en el mueble de debajo (el controlador ya lo dejó en el
    // estado en vivo); si ya no hay mueble debajo, lo baja al piso. Lo que va en
    // el suelo junto a su base sigue siendo suyo si no se movió.
    const movido =
      !inicioArrastre || Math.hypot((o.x ?? 0) - inicioArrastre.x, (o.z ?? 0) - inicioArrastre.z) > 0.05
    const apoyoAntes = inicioArrastre?.apoyoId
    inicioArrastre = null
    const suelta = o.apoyoId != null && (movido || o.apoyoNivel !== NIVEL_SUELO)
    const apoyo: Partial<ObjetoCuarto> = acomp.length
      ? {}
      : (apoyoEn(objetos, o, o.x ?? 0, o.z ?? 0) ?? (suelta ? { y: 0, apoyoId: undefined, apoyoNivel: undefined } : {}))
    if (Object.keys(apoyo).length) {
      set((s) => ({ objetos: s.objetos.map((x) => (x.id === id ? { ...x, ...apoyo } : x)) }))
    }
    await db.objetosCuarto.update(id, { x: o.x, z: o.z, rotY: o.rotY ?? 0, ...apoyo })
    // Persistir también lo que se movió con él (grupo y lo apoyado encima).
    for (const m of objetos) {
      if (m.id != null && acomp.includes(m.id)) await db.objetosCuarto.update(m.id, { x: m.x, z: m.z })
    }
    // Solo si SALIÓ del estante: moverla dentro de él (a otra repisa) es acomodarla a mano.
    const ahora = get().objetos
    const grupo = (mid?: number) => {
      const m = ahora.find((x) => x.id === mid)
      return m ? (m.grupoId ?? `id-${m.id}`) : null
    }
    const nuevoApoyo = ahora.find((x) => x.id === id)?.apoyoId
    if (o.formaEntrada && movido && grupo(apoyoAntes) !== grupo(nuevoApoyo)) salioDeEstante(apoyoAntes)
  },

  removeObjeto: async (id) => {
    const { objetos } = get()
    const o = objetos.find((x) => x.id === id)
    if (!o) return
    if (o.formaEntrada) salioDeEstante(o.apoyoId)

    // Lo que estaba apoyado en él baja al piso.
    const suelto = { y: 0, apoyoId: undefined, apoyoNivel: undefined }
    const hijos = objetos.filter((x) => x.apoyoId === id && x.id != null)
    if (hijos.length) {
      set((s) => ({ objetos: s.objetos.map((x) => (x.apoyoId === id ? { ...x, ...suelto } : x)) }))
      await Promise.all(hijos.map((h) => db.objetosCuarto.update(h.id!, suelto)))
    }

    if (o.roomId === MAPA_ROOM || o.roomId === LIBRERIA_ROOM) {
      set((s) => ({
        objetos: s.objetos.filter((x) => x.id !== id),
        seleccion: s.seleccion.filter((x) => x !== id),
        draggingObjeto: s.draggingObjeto === id ? null : s.draggingObjeto,
      }))
      await db.objetosCuarto.delete(id)
      return
    }

    const delCuarto = objetosDeCuarto(objetos, o.roomId)
    if (delCuarto.length <= 1) return
    const eraPrincipal = esMueblePrincipal(o)
    const restantes = delCuarto.filter((x) => x.id !== id)
    set((s) => ({
      objetos: s.objetos.filter((x) => x.id !== id),
      seleccion: s.seleccion.filter((x) => x !== id),
    }))
    await db.objetosCuarto.delete(id)
    if (eraPrincipal && restantes[0]?.id != null) {
      await get().setObjetoPrincipal(restantes[0].id)
    }
  },

  setObjetoPrincipal: async (id) => {
    const o = get().objetos.find((x) => x.id === id)
    if (!o || o.roomId === MAPA_ROOM || esMueblePrincipal(o)) return
    const roomId = o.roomId
    const idsActualizar: { id: number; permanente: boolean }[] = []
    set((s) => ({
      objetos: s.objetos.map((x) => {
        if (x.roomId !== roomId || x.id == null) return x
        const debe = x.id === id
        if (x.permanente !== debe) idsActualizar.push({ id: x.id, permanente: debe })
        return { ...x, permanente: debe }
      }),
    }))
    for (const u of idsActualizar) {
      await db.objetosCuarto.update(u.id, { permanente: u.permanente })
    }
  },

  toggleSeleccion: (id) =>
    set((s) => ({
      seleccion: s.seleccion.includes(id)
        ? s.seleccion.filter((x) => x !== id)
        : [...s.seleccion, id],
    })),

  clearSeleccion: () => set({ seleccion: [] }),

  agrupar: async () => {
    const { seleccion, objetos } = get()
    if (seleccion.length < 2) return
    // Solo se agrupa si todos los objetos son del mismo cuarto.
    const selected = objetos.filter((o) => o.id != null && seleccion.includes(o.id))
    const roomIds = new Set(selected.map((o) => o.roomId))
    if (roomIds.size !== 1) return
    const grupoId = Date.now().toString(36)
    set((s) => ({
      objetos: s.objetos.map((o) =>
        o.id != null && seleccion.includes(o.id) ? { ...o, grupoId } : o,
      ),
      seleccion: [],
    }))
    for (const id of seleccion) {
      await db.objetosCuarto.update(id, { grupoId })
    }
  },

  desagrupar: async (grupoId) => {
    const members = get().objetos.filter((o) => o.grupoId === grupoId)
    set((s) => ({
      objetos: s.objetos.map((o) =>
        o.grupoId === grupoId ? { ...o, grupoId: undefined } : o,
      ),
    }))
    for (const m of members) {
      if (m.id != null) {
        // Eliminar el campo del registro persistido (modify + delete).
        await db.objetosCuarto.where('id').equals(m.id).modify((o) => {
          delete (o as ObjetoCuarto).grupoId
        })
      }
    }
  },

  setAvatarNombre: async (nombre) => {
    set((s) => ({ avatar: { ...s.avatar, nombre } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarColor: async (parte, color) => {
    set((s) => ({ avatar: { ...s.avatar, [parte]: color } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarEscala: async (escala) => {
    set((s) => ({ avatar: { ...s.avatar, escala } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarPrenda: async (prenda, color, ajuste) => {
    set((s) => {
      const ropa = { ...s.avatar.ropa }
      if (color) ropa[prenda] = { ...ropa[prenda], color, ...ajuste }
      else delete ropa[prenda]
      return { avatar: { ...s.avatar, ropa } }
    })
    await guardarAvatar(get().avatar)
  },

  setAvatarPiel: async (color) => {
    set(({ avatar: a }) => ({
      avatar: {
        ...a,
        cabeza: color,
        torso: a.torso === a.cabeza ? color : a.torso,
        piernas: a.piernas === a.cabeza ? color : a.piernas,
      },
    }))
    await guardarAvatar(get().avatar)
  },

  setAvatarRopaCompleta: async (ropa) => {
    set((s) => ({ avatar: { ...s.avatar, ropa } }))
    await guardarAvatar(get().avatar)
  },

  desnudarAvatar: async () => {
    set((s) => ({ avatar: { ...s.avatar, ropa: {}, torso: s.avatar.cabeza, piernas: s.avatar.cabeza } }))
    await guardarAvatar(get().avatar)
  },

  ropaDeFabrica: async () => {
    set((s) => ({ avatar: { ...s.avatar, ropa: {}, torso: AVATAR_DEFAULT.torso, piernas: AVATAR_DEFAULT.piernas } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarExpresion: async (expresion) => {
    set((s) => ({ avatar: { ...s.avatar, expresion } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarRostro: async (rostro) => {
    set((s) => ({ avatar: { ...s.avatar, rostro } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarPeinado: async (peinado) => {
    set((s) => ({ avatar: { ...s.avatar, peinado } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarPeloColor: async (color) => {
    set((s) => ({ avatar: { ...s.avatar, peloColor: color } }))
    await guardarAvatar(get().avatar)
  },

  ponerAvatarPrendaCustom: async (refId, piezas, nombre) => {
    set((s) => {
      const otras = (s.avatar.ropaCustom ?? []).filter((g) => g.refId !== refId)
      return { avatar: { ...s.avatar, ropaCustom: [...otras, { refId, nombre, piezas }] } }
    })
    await guardarAvatar(get().avatar)
  },

  quitarAvatarPrendaCustom: async (refId) => {
    set((s) => ({
      avatar: { ...s.avatar, ropaCustom: (s.avatar.ropaCustom ?? []).filter((g) => g.refId !== refId) },
    }))
    await guardarAvatar(get().avatar)
  },

  ponerAvatarTatuaje: async (refId, imagen, nombre) => {
    set((s) => {
      const lista = s.avatar.tatuajesCustom ?? []
      const previo = lista.find((x) => x.refId === refId)
      const nuevo: TatuajePuesto = { ...previo, refId, nombre, imagen }
      return {
        avatar: {
          ...s.avatar,
          tatuajesCustom: previo ? lista.map((x) => (x.refId === refId ? nuevo : x)) : [...lista, nuevo],
        },
      }
    })
    await guardarAvatar(get().avatar)
  },

  quitarAvatarTatuaje: async (refId) => {
    set((s) => ({
      avatar: { ...s.avatar, tatuajesCustom: (s.avatar.tatuajesCustom ?? []).filter((x) => x.refId !== refId) },
    }))
    await guardarAvatar(get().avatar)
  },

  ajustarAvatarTatuaje: async (refId, ajuste) => {
    set((s) => ({
      avatar: {
        ...s.avatar,
        tatuajesCustom: (s.avatar.tatuajesCustom ?? []).map((x) => (x.refId === refId ? { ...x, ...ajuste } : x)),
      },
    }))
    await guardarAvatar(get().avatar)
  },

  setAvatarForma: async (forma) => {
    set((s) => ({
      avatar: { ...s.avatar, forma, modelo3d: undefined, modeloGlb: undefined, cuerpoPresetId: undefined },
    }))
    await guardarAvatar(get().avatar)
  },

  setAvatarFormaColor: async (color) => {
    set((s) => ({ avatar: { ...s.avatar, formaColor: color } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarModelo3d: async (piezas) => {
    set((s) => ({
      avatar: { ...s.avatar, modelo3d: piezas, modeloGlb: undefined, forma: undefined, cuerpoPresetId: undefined },
    }))
    await guardarAvatar(get().avatar)
  },

  setAvatarCuerpoPreset: async (preset) => {
    set((s) => ({ avatar: { ...s.avatar, ...aplicarCuerpoPreset(preset), forma: undefined } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarGlb: async (blob) => {
    set((s) => ({
      avatar: { ...s.avatar, modeloGlb: blob, modelo3d: undefined, forma: undefined, cuerpoPresetId: undefined },
    }))
    await guardarAvatar(get().avatar)
  },

  quitarAvatarModelo: async () => {
    set((s) => ({
      avatar: {
        ...s.avatar,
        modelo3d: undefined,
        modeloGlb: undefined,
        forma: undefined,
        cuerpoPresetId: undefined,
      },
    }))
    await guardarAvatar(get().avatar)
  },

  setAvatarAnimacion: async (anim) => {
    set((s) => ({ avatar: { ...s.avatar, animacion: anim } }))
    await guardarAvatar(get().avatar)
  },

  resetRoom: async (roomId) => {
    // Borra color/nombre y TODOS los objetos del cuarto, luego re-siembra.
    const urlPiso = get().roomPisoImagenes[roomId]
    if (urlPiso) URL.revokeObjectURL(urlPiso)
    const urlTecho = get().roomTechoImagenes[roomId]
    if (urlTecho) URL.revokeObjectURL(urlTecho)
    set((s) => {
      const rc = { ...s.roomColors }
      const rn = { ...s.roomNames }
      delete rc[roomId]
      delete rn[roomId]
      const rpt = { ...s.roomPisoTipos }
      const rpc = { ...s.roomPisoColors }
      const rtt = { ...s.roomTechoTipos }
      const rtc = { ...s.roomTechoColors }
      const rtf = { ...s.roomTechoFormas }
      const rtp = { ...s.roomTechoParams }
      const rte = { ...s.roomTechoExtra }
      const rimgs = { ...s.roomPisoImagenes }
      const ractiva = { ...s.roomPisoImagenActiva }
      const rajuste = { ...s.roomPisoImagenAjuste }
      const rtimgs = { ...s.roomTechoImagenes }
      const rtactiva = { ...s.roomTechoImagenActiva }
      const rtajuste = { ...s.roomTechoImagenAjuste }
      delete rpt[roomId]; delete rpc[roomId]; delete rtt[roomId]; delete rtc[roomId]
      delete rtf[roomId]; delete rtp[roomId]; delete rte[roomId]
      delete rimgs[roomId]; delete ractiva[roomId]; delete rajuste[roomId]
      delete rtimgs[roomId]; delete rtactiva[roomId]; delete rtajuste[roomId]
      return {
        roomColors: rc, roomNames: rn,
        roomPisoTipos: rpt, roomPisoColors: rpc,
        roomTechoTipos: rtt, roomTechoColors: rtc, roomTechoFormas: rtf, roomTechoParams: rtp, roomTechoExtra: rte,
        roomPisoImagenes: rimgs, roomPisoImagenActiva: ractiva, roomPisoImagenAjuste: rajuste,
        roomTechoImagenes: rtimgs, roomTechoImagenActiva: rtactiva, roomTechoImagenAjuste: rtajuste,
        objetos: s.objetos.filter((o) => o.roomId !== roomId),
      }
    })
    await db.pisosImagenCuarto.where('roomId').equals(roomId).delete()
    await db.techosImagenCuarto.where('roomId').equals(roomId).delete()
    await db.disenoRooms.where('roomId').equals(roomId).delete()
    const ids = (await db.objetosCuarto.where('roomId').equals(roomId).toArray())
      .map((o) => o.id!)
      .filter(Boolean)
    await db.objetosCuarto.bulkDelete(ids)
  },

  // El NOMBRE no es apariencia: se conserva. `guardarAvatar` escribe `rostro` y
  // `modeloGlb` como undefined, y el `update` de Dexie borra esas claves, así que
  // los Blobs se van igual que con un `clear()` pero sin perder la fila.
  resetAvatar: async () => {
    set((s) => ({ avatar: { ...AVATAR_INICIAL, nombre: s.avatar.nombre } }))
    await guardarAvatar(get().avatar)
  },

  setAvatarCompleto: async (av) => {
    set({ avatar: av })
    await guardarAvatar(av)
  },
}))

/**
 * Color y nombre EFECTIVOS de un cuarto = personalización del usuario si existe,
 * si no, los del registro. Fuente única para casa 3D, menú lateral y cabeceras.
 */
export function useRoomVisual(id: string, colorBase: string, nombreBase: string) {
  const color = useDiseño((s) => s.roomColors[id] ?? colorBase)
  const nombre = useDiseño((s) => s.roomNames[id] || nombreBase)
  return { color, nombre }
}

if (import.meta.env.DEV) {
  ;(window as unknown as { useDiseño: typeof useDiseño }).useDiseño = useDiseño
}

/**
 * Carga el diseño una vez al arrancar la app y, en cuanto está, siembra la
 * biblioteca de objetos si aún no existe. La siembra vivía en el catálogo del
 * inventario, pero ese ya no se monta solo: desde que se mudó al editor, quien
 * nunca lo abriera se quedaba sin biblioteca —y sin la migración de carpetas que
 * la siembra trae consigo.
 *
 * El flag se marca ANTES de sembrar para no duplicar con el doble montaje de
 * StrictMode. Auto-reparación: si el flag quedó puesto pero la biblioteca está
 * vacía (la siembra se interrumpió, p. ej. por una recarga), se reintenta.
 */
void useDiseño
  .getState()
  .cargar()
  .then(async () => {
    // Casa demo: su biblioteca se siembra al construirla (demo/sandbox.ts), ya
    // dentro de la foto del original. Resembrarla aquí solo la ensuciaría.
    if (esDemo() && !esDemoAutor()) return
    const st = useDiseño.getState()
    if (localStorage.getItem(SEED_LIBRERIA) && st.objetos.some(esObjetoLibreria)) return
    localStorage.setItem(SEED_LIBRERIA, '1')
    await st.sembrarLibreriaBase()
  })

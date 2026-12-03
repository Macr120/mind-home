import { create } from 'zustand'
import {
  aplicarTemaUI,
  aplicarTinteUI,
  aplicarVidrioUI,
  baseSegunLuz,
  TEMA_UI_DEFAULT,
  TINTE_UI_DEFAULT,
  MODO_UI_DEFAULT,
  VIDRIO_TRANSPARENCIA_DEFAULT,
  VIDRIO_INTENSIDAD_DEFAULT,
  TEMAS_UI,
  type TemaUIId,
  type ModoUI,
} from '../ui/temasUI'
import { UI_POR_TEMA, type AparienciaUI } from '../ui/temaCasaUI'
import type { TemaId } from '../house/temas'
import {
  aplicarTipografia,
  TIPOGRAFIA_DEFAULT,
  type TipografiaId,
} from '../ui/tipografias'
import { aplicarEstiloUI, ESTILO_UI_DEFAULT, esEstiloUI, type EstiloUIId } from '../ui/estilosUI'
import { colorFondo, estadoCielo } from '../house/cielo'
import { IDIOMA_BASE, IDIOMA_DEFAULT, IDIOMAS, idiomaValido, type Idioma } from '../i18n/idiomas'
import {
  guardarCalidadImagen,
  leerCalidadImagen,
  type CalidadImagen,
} from '../cuenta/calidadImagen'

/**
 * Preferencias de interfaz del usuario: idioma y tema visual del chrome.
 * Se persisten en localStorage (no en la BD de diseño, que es para la casa 3D)
 * porque son ajustes del dispositivo, no de la casa.
 */

// El catálogo de idiomas vive en `core/i18n/idiomas.ts` (módulo hoja); se
// reexporta el tipo porque media app lo importa desde aquí.
export type { Idioma }
/** Iconografía de la interfaz: emojis (clásica) o SVG de lucide (profesional). */
export type EstiloIconos = 'emoji' | 'profesional'

const LS_IDIOMA = 'mh.idioma'
const LS_TEMA_UI = 'mh.temaUI'
export const LS_MODO_UI = 'mh.modoUI'
const LS_TIPOGRAFIA = 'mh.tipografia'
const LS_ESTILO_ICONOS = 'mh.estiloIconos'
const LS_ESTILO_UI = 'mh.estiloUI'
const LS_TINTE_UI = 'mh.tinteUI'
/** Apariencia puesta por el tema de la casa y la que había antes (cruda, como el resto de prefs de la persona). */
const LS_UI_DE_TEMA = 'mh.ui.deTema'
const LS_VIDRIO_TRANSPARENCIA = 'mh.vidrio.transparencia'
const LS_VIDRIO_INTENSIDAD = 'mh.vidrio.intensidad'
const LS_NOTIF = 'mh.notif'
const LS_NOTIF_APPS = 'mh.notif.apps'
const LS_NOTIF_RUTINAS = 'mh.notif.rutinas'
const LS_NOTIF_METAS = 'mh.notif.metas'
const LS_NOTIF_HORA_METAS = 'mh.notif.horaMetas'
const LS_NOTIF_WRAPPED = 'mh.notif.wrapped'
const LS_MUSICA_VOLUMEN = 'mh.musica.volumen'
const LS_MUSICA_AMBIENTAL = 'mh.musica.ambiental'
const LS_MUSICA_FUENTE = 'mh.musica.fuente'
const LS_MUSICA_MOOD = 'mh.musica.mood'
const LS_MUSICA_PISTA = 'mh.musica.pista'
const LS_MUSICA_CARPETA = 'mh.musica.carpeta'
const LS_SFX_VOLUMEN = 'mh.sfx.volumen'
const LS_HUD_MUSICA = 'mh.hud.musica'
const LS_HUD_TUTORIALES = 'mh.hud.tutoriales'
const LS_VOZ_TUTORIALES = 'mh.voz.tutoriales'
const LS_NOMBRE_APP = 'mh.nombreApp'
const LS_MONEDA = 'mh.moneda'
const LS_CHECKLIST_APPS = 'mh.checklist.apps'
const LS_REALISMO = 'mh.realismo'

/**
 * Ajustes de la checklist diaria de una app; sin fila = con los hechos abajo.
 * La checklist no se puede apagar: siempre está en el header de su app.
 */
export interface AjusteChecklist {
  /** No pintar el plegable de los pasos ya cumplidos. */
  ocultarHechos?: boolean
}

/** De dónde sale la música: generada con Web Audio, pistas subidas o el audio del sistema capturado. */
export type FuenteMusica = 'generada' | 'pistas' | 'sistema'
/** Vibe de la música ambiental (las canciones viven en rooms/audio/ambiente.ts). */
export type MoodMusica =
  | 'calma'
  | 'festivo'
  | 'nocturno'
  | 'chiptune'
  | 'acogedor'
  | 'energia'
  | 'estudio'
  | 'arcade'
  | 'bosque'
  | 'viaje'
  | 'carrera'
  | 'cajita'
  // Añadidos para que cada app tenga ambiente propio (antes 4 no tenían ninguno
  // y otras 9 compartían el mismo). Ver MOOD_PLANTILLA en core/audio/temas.ts.
  | 'lectura'
  | 'oficina'
  | 'taller'
  | 'digital'
  | 'noticias'
  | 'campo'
  | 'deporte'
  | 'ruta'
  | 'tactico'

const MOODS: MoodMusica[] = [
  'calma',
  'festivo',
  'nocturno',
  'chiptune',
  'acogedor',
  'energia',
  'estudio',
  'arcade',
  'bosque',
  'viaje',
  'carrera',
  'cajita',
  'lectura',
  'oficina',
  'taller',
  'digital',
  'noticias',
  'campo',
  'deporte',
  'ruta',
  'tactico',
]

const ESTILO_ICONOS_DEFAULT: EstiloIconos = 'profesional'
/** Al caer la tarde: da margen para cumplir la meta antes de recordarla. */
const HORA_METAS_DEFAULT = '20:00'

function leerIdioma(): Idioma {
  const v = localStorage.getItem(LS_IDIOMA)
  if (v) return idiomaValido(v)
  // Sin nada guardado manda `IDIOMA_DEFAULT` (inglés), no el idioma base: la
  // puerta de entrada (`PuertaIdioma`) pregunta el idioma y tiene que pintarse
  // en algo neutro. Pero solo en una instalación NUEVA: a quien ya venía usando
  // la app no se le cambia el idioma por debajo — llevaba todo este tiempo en el
  // base y nunca le preguntamos. La bandera es la de `bienvenidaStore`, CRUDA a
  // propósito (sin claveLS): es señal de instalación veterana, no de casa.
  // Pero `mh.bienvenida` NO basta como señal de veterana: el sync también la
  // pone al bajar la casa de la cuenta en un dispositivo recién estrenado. Si
  // la puerta de idioma ya se contestó, la instalación es nueva y manda el
  // default.
  if (localStorage.getItem('mh.idioma.elegido') === '1') return IDIOMA_DEFAULT
  return localStorage.getItem('mh.bienvenida') === '1' ? IDIOMA_BASE : IDIOMA_DEFAULT
}

/**
 * Moneda de los importes: un código ISO 4217 o 'auto' (la de la región del
 * dispositivo para el idioma, ver `core/moneda.ts`). La primera vez que se lee,
 * quien ya usaba la app se queda en pesos: era la moneda fija de antes y sus
 * importes guardados no se convierten.
 */
function leerMoneda(): string {
  const v = localStorage.getItem(LS_MONEDA)
  if (v) return v
  const veterana = localStorage.getItem(LS_IDIOMA) !== null || localStorage.getItem('mh.bienvenida') === '1'
  const inicial = veterana ? 'MXN' : 'auto'
  localStorage.setItem(LS_MONEDA, inicial)
  return inicial
}

function leerTemaUI(): TemaUIId {
  return (localStorage.getItem(LS_TEMA_UI) as TemaUIId) || TEMA_UI_DEFAULT
}

export function leerModoUI(): ModoUI {
  const v = localStorage.getItem(LS_MODO_UI)
  // Los TRES valores explícitos (como en `leerEstiloIconos`): así cambiar el
  // default no le voltea el modo a quien sí lo eligió — con 'oscuro' cayendo al
  // default, quien lo tenía puesto a mano habría amanecido en claro.
  return v === 'claro' || v === 'oscuro' || v === 'transparente' ? v : MODO_UI_DEFAULT
}

function leerEstiloIconos(): EstiloIconos {
  const v = localStorage.getItem(LS_ESTILO_ICONOS)
  // Compara contra ambos valores explícitos para que cambiar el default
  // funcione aunque el usuario nunca haya tocado el ajuste.
  return v === 'profesional' || v === 'emoji' ? v : ESTILO_ICONOS_DEFAULT
}

function leerEstiloUI(): EstiloUIId {
  const v = localStorage.getItem(LS_ESTILO_UI)
  return esEstiloUI(v) ? v : ESTILO_UI_DEFAULT
}

function leerTipografia(): TipografiaId {
  return (localStorage.getItem(LS_TIPOGRAFIA) as TipografiaId) || TIPOGRAFIA_DEFAULT
}

/** Número 0..1 guardado; fuera de rango o ausente cae al default. */
function leer01(clave: string, def: number): number {
  const v = parseFloat(localStorage.getItem(clave) ?? '')
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : def
}

interface MarcadorUiDeTema {
  tema: TemaId
  previa: AparienciaUI
}

/** «La apariencia actual la puso este tema; esto había antes». Ausente o inválido → null. */
function leerMarcadorUiDeTema(): MarcadorUiDeTema | null {
  try {
    const m = JSON.parse(localStorage.getItem(LS_UI_DE_TEMA) ?? 'null') as MarcadorUiDeTema | null
    const p = m?.previa
    if (!m?.tema || !p) return null
    if (!TEMAS_UI.some((t) => t.id === p.temaUI)) return null
    if (p.modoUI !== 'claro' && p.modoUI !== 'oscuro' && p.modoUI !== 'transparente') return null
    if (!esEstiloUI(p.estiloUI)) return null
    const tinte = Number(p.tinteUI)
    return { tema: m.tema, previa: { ...p, tinteUI: Number.isFinite(tinte) ? Math.min(1, Math.max(0, tinte)) : 0 } }
  } catch {
    return null
  }
}

/** Los avisos nacen apagados: encenderlos es lo que pide permiso al navegador. */
const leerSiNo = (clave: string, def: boolean) => {
  const v = localStorage.getItem(clave)
  return v === 'si' ? true : v === 'no' ? false : def
}

/** Apps con el aviso apagado; ausente = encendida. */
function leerNotifApps(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(LS_NOTIF_APPS)
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

/**
 * Mejoras opcionales del motor 3D. Van por dispositivo (dependen de su GPU) y
 * nacen apagadas; en gama baja la escena las ignora aunque estén encendidas.
 */
export interface Realismo {
  /** Texturas PBR (color, relieve y rugosidad) en los muros. */
  pbrMuros: boolean
  /** Texturas PBR en los muebles (madera, metal, tela…). */
  pbrMuebles: boolean
  /** Entorno HDRI real para reflejos e iluminación. */
  hdri: boolean
  /** Sombras con penumbra (PCSS), oclusión ambiental fina y luz de cielo. */
  luzSuave: boolean
  /** Cantos redondeados (bisel) en las cajas de muebles y objetos. */
  biseles: boolean
  /** Gradación de color por hora del día (posproceso). */
  gradacion: boolean
  /** Modelos low-poly detallados (Kenney, CC0) para algunos muebles. */
  mueblesDetallados: boolean
}

export const REALISMO_APAGADO: Realismo = { pbrMuros: false, pbrMuebles: false, hdri: false, luzSuave: false, biseles: false, gradacion: false, mueblesDetallados: false }

function leerRealismo(): Realismo {
  try {
    const raw = localStorage.getItem(LS_REALISMO)
    return raw ? { ...REALISMO_APAGADO, ...(JSON.parse(raw) as Partial<Realismo>) } : { ...REALISMO_APAGADO }
  } catch {
    return { ...REALISMO_APAGADO }
  }
}

/** Ajustes de la checklist diaria por app; ausente = todo por defecto. */
function leerChecklistApps(): Record<string, AjusteChecklist> {
  try {
    const raw = localStorage.getItem(LS_CHECKLIST_APPS)
    return raw ? (JSON.parse(raw) as Record<string, AjusteChecklist>) : {}
  } catch {
    return {}
  }
}

interface AjustesState {
  idioma: Idioma
  temaUI: TemaUIId
  modoUI: ModoUI
  tipografia: TipografiaId
  estiloIconos: EstiloIconos
  /** Forma del chrome (esquinas, bordes, sombras); ortogonal al tema y al modo. */
  estiloUI: EstiloUIId
  /** Tinte de la interfaz (0..1): cuánto se tiñen fondo y paneles con el acento del tema. */
  tinteUI: number
  /** Calidad de las imágenes que genera la IA: decide el proveedor y el precio. */
  calidadImagen: CalidadImagen
  /** Vidrio de la interfaz (0..1): qué tanto se transparentan los paneles flotantes. */
  vidrioTransparencia: number
  /** Vidrio de la interfaz (0..1): fuerza del desenfoque tras el panel. */
  vidrioIntensidad: number
  /** Interruptor general de los avisos: en 'no' no suena nada. */
  notif: boolean
  /** Avisos de las rutinas/eventos con hora. */
  notifRutinas: boolean
  /** Recordatorio de las metas del día que siguen sin cumplir. */
  notifMetas: boolean
  /** 'HH:mm' a la que se recuerdan las metas pendientes. */
  notifHoraMetas: string
  /** Apps con el aviso apagado (por id); ausente = encendida. */
  notifApps: Record<string, boolean>
  /** Checklist diaria de cada app (por id); ausente = con los hechos abajo. */
  checklistApps: Record<string, AjusteChecklist>
  /** Aviso "tu wrapped está listo" al cerrar semana/mes/año. */
  notifWrapped: boolean
  /** Volumen maestro de la música (0..1). */
  musicaVolumen: number
  /** Música ambiental mientras se pasea por la casa. */
  musicaAmbiental: boolean
  musicaFuente: FuenteMusica
  musicaMood: MoodMusica
  /** Pista elegida (id de pistasMusica); null = todas en aleatorio. */
  musicaPistaId: number | null
  /** Carpeta elegida (carpetaId); null = todas las pistas. La pista concreta manda sobre ella. */
  musicaCarpetaId: string | null
  /** Volumen de los sonidos de acciones (0..1); 0 los apaga. */
  sfxVolumen: number
  /** Botón de música en el HUD de la casa; apagado, se maneja en Configuraciones. */
  hudMusica: boolean
  /** Botón "?" de tutoriales en el HUD; apagado, se lanzan desde Configuraciones. */
  hudTutoriales: boolean
  /** El mago lee cada paso del tutorial en voz alta. Nace apagado: no todos lo quieren. */
  vozTutoriales: boolean
  /** Nombre propio que el usuario le puso a su casa; vacío = el de fábrica traducido. */
  nombreApp: string
  /** Código ISO 4217 de los importes, o 'auto' (ver `leerMoneda`). */
  moneda: string
  /** Mejoras opcionales del motor 3D (texturas PBR y HDRI). */
  realismo: Realismo
  setRealismo: (patch: Partial<Realismo>) => void
  setIdioma: (idioma: Idioma) => void
  toggleIdioma: () => void
  setTemaUI: (tema: TemaUIId) => void
  setModoUI: (modo: ModoUI) => void
  setTipografia: (tipografia: TipografiaId) => void
  setEstiloIconos: (estilo: EstiloIconos) => void
  setEstiloUI: (estilo: EstiloUIId) => void
  setTinteUI: (v: number) => void
  /** El tema de la casa viste la interfaz; null = tema quitado, repone lo que había antes. */
  aplicarAparienciaDeTema: (tema: TemaId | null) => void
  setCalidadImagen: (calidad: CalidadImagen) => void
  setVidrioTransparencia: (v: number) => void
  setVidrioIntensidad: (v: number) => void
  setNotif: (v: boolean) => void
  setNotifRutinas: (v: boolean) => void
  setNotifMetas: (v: boolean) => void
  setNotifHoraMetas: (hora: string) => void
  setNotifApp: (plantillaId: string, v: boolean) => void
  setChecklistApp: (plantillaId: string, cambios: AjusteChecklist) => void
  setNotifWrapped: (v: boolean) => void
  setMusicaVolumen: (v: number) => void
  setMusicaAmbiental: (v: boolean) => void
  setMusicaFuente: (f: FuenteMusica) => void
  setMusicaMood: (m: MoodMusica) => void
  setMusicaPistaId: (id: number | null) => void
  setMusicaCarpetaId: (id: string | null) => void
  setSfxVolumen: (v: number) => void
  setHudMusica: (v: boolean) => void
  setHudTutoriales: (v: boolean) => void
  setVozTutoriales: (v: boolean) => void
  setNombreApp: (v: string) => void
  setMoneda: (v: string) => void
}

export const useAjustes = create<AjustesState>((set, get) => ({
  idioma: leerIdioma(),
  temaUI: leerTemaUI(),
  modoUI: leerModoUI(),
  tipografia: leerTipografia(),
  estiloIconos: leerEstiloIconos(),
  estiloUI: leerEstiloUI(),
  tinteUI: leer01(LS_TINTE_UI, TINTE_UI_DEFAULT),
  calidadImagen: leerCalidadImagen(),
  vidrioTransparencia: leer01(LS_VIDRIO_TRANSPARENCIA, VIDRIO_TRANSPARENCIA_DEFAULT),
  vidrioIntensidad: leer01(LS_VIDRIO_INTENSIDAD, VIDRIO_INTENSIDAD_DEFAULT),
  notif: leerSiNo(LS_NOTIF, false),
  notifRutinas: leerSiNo(LS_NOTIF_RUTINAS, true),
  notifMetas: leerSiNo(LS_NOTIF_METAS, true),
  notifHoraMetas: localStorage.getItem(LS_NOTIF_HORA_METAS) || HORA_METAS_DEFAULT,
  notifApps: leerNotifApps(),
  checklistApps: leerChecklistApps(),
  notifWrapped: leerSiNo(LS_NOTIF_WRAPPED, true),
  musicaVolumen: leer01(LS_MUSICA_VOLUMEN, 0.5),
  musicaAmbiental: leerSiNo(LS_MUSICA_AMBIENTAL, false),
  musicaFuente: ((): FuenteMusica => {
    const v = localStorage.getItem(LS_MUSICA_FUENTE)
    return v === 'pistas' || v === 'sistema' ? v : 'generada'
  })(),
  musicaMood: (MOODS as string[]).includes(localStorage.getItem(LS_MUSICA_MOOD) ?? '')
    ? (localStorage.getItem(LS_MUSICA_MOOD) as MoodMusica)
    : 'chiptune',
  musicaPistaId: (() => {
    const v = Number(localStorage.getItem(LS_MUSICA_PISTA))
    return Number.isFinite(v) && v > 0 ? v : null
  })(),
  musicaCarpetaId: localStorage.getItem(LS_MUSICA_CARPETA) || null,
  sfxVolumen: leer01(LS_SFX_VOLUMEN, 1),
  hudMusica: leerSiNo(LS_HUD_MUSICA, true),
  hudTutoriales: leerSiNo(LS_HUD_TUTORIALES, true),
  vozTutoriales: leerSiNo(LS_VOZ_TUTORIALES, false),
  nombreApp: localStorage.getItem(LS_NOMBRE_APP) ?? '',
  moneda: leerMoneda(),

  setIdioma: (idioma) => {
    localStorage.setItem(LS_IDIOMA, idioma)
    document.documentElement.lang = idioma
    // El árabe NO espeja la interfaz (pedido 14 ago 2026): el layout queda LTR
    // y solo el TEXTO se ordena RTL vía `unicode-bidi: plaintext` (index.css).
    document.documentElement.dir = 'ltr'
    // La manuscrita y la redondeada no tienen glifos CJK, devanagari ni árabes:
    // al cambiar de idioma hay que recalcular cuál se aplica de verdad.
    aplicarTipografia(get().tipografia, idioma)
    set({ idioma })
    // Los correos de la cuenta salen en el idioma de la app.
    void import('../cuenta/sesionStore').then((m) => m.idiomaACuenta(idioma))
  },

  // Pasa al siguiente del catálogo: con más de dos idiomas ya no es un conmutador.
  toggleIdioma: () => {
    const i = IDIOMAS.findIndex((x) => x.id === get().idioma)
    get().setIdioma(IDIOMAS[(i + 1) % IDIOMAS.length].id)
  },

  setTemaUI: (tema) => {
    localStorage.setItem(LS_TEMA_UI, tema)
    aplicarTemaUI(tema, get().modoUI)
    set({ temaUI: tema })
  },

  setModoUI: (modo) => {
    localStorage.setItem(LS_MODO_UI, modo)
    aplicarTemaUI(get().temaUI, modo)
    set({ modoUI: modo })
  },

  setTipografia: (tipografia) => {
    localStorage.setItem(LS_TIPOGRAFIA, tipografia)
    aplicarTipografia(tipografia, get().idioma)
    set({ tipografia })
  },

  setEstiloIconos: (estilo) => {
    localStorage.setItem(LS_ESTILO_ICONOS, estilo)
    document.documentElement.dataset.estiloIconos = estilo
    set({ estiloIconos: estilo })
  },

  setEstiloUI: (estilo) => {
    localStorage.setItem(LS_ESTILO_UI, estilo)
    aplicarEstiloUI(estilo)
    set({ estiloUI: estilo })
  },

  setTinteUI: (v) => {
    localStorage.setItem(LS_TINTE_UI, String(v))
    aplicarTinteUI(v)
    set({ tinteUI: v })
  },

  aplicarAparienciaDeTema: (tema) => {
    const marcador = leerMarcadorUiDeTema()
    const aplicar = (a: AparienciaUI) => {
      const s = get()
      if (s.tinteUI !== a.tinteUI) s.setTinteUI(a.tinteUI)
      if (s.estiloUI !== a.estiloUI) s.setEstiloUI(a.estiloUI)
      if (s.temaUI !== a.temaUI) s.setTemaUI(a.temaUI)
      if (s.modoUI !== a.modoUI) s.setModoUI(a.modoUI)
    }
    if (tema == null) {
      if (!marcador) return
      aplicar(marcador.previa)
      localStorage.removeItem(LS_UI_DE_TEMA)
      return
    }
    // Ya vestida por este tema (arranque, re-clic o repintado tras un pull): nada que hacer.
    if (marcador?.tema === tema) return
    const { temaUI, modoUI, estiloUI, tinteUI } = get()
    // Lo de antes se guarda una sola vez: cambiar de un tema a otro conserva el original.
    const nuevo: MarcadorUiDeTema = { tema, previa: marcador?.previa ?? { temaUI, modoUI, estiloUI, tinteUI } }
    aplicar(UI_POR_TEMA[tema])
    localStorage.setItem(LS_UI_DE_TEMA, JSON.stringify(nuevo))
  },

  // El espejo en el store es lo que hace que los precios de la UI se
  // refresquen solos al cambiar la calidad (el badge se suscribe aquí).
  setCalidadImagen: (calidad) => {
    guardarCalidadImagen(calidad)
    set({ calidadImagen: calidad })
  },

  setVidrioTransparencia: (v) => {
    localStorage.setItem(LS_VIDRIO_TRANSPARENCIA, String(v))
    aplicarVidrioUI(v, get().vidrioIntensidad)
    set({ vidrioTransparencia: v })
  },

  setVidrioIntensidad: (v) => {
    localStorage.setItem(LS_VIDRIO_INTENSIDAD, String(v))
    aplicarVidrioUI(get().vidrioTransparencia, v)
    set({ vidrioIntensidad: v })
  },

  setNotif: (v) => {
    localStorage.setItem(LS_NOTIF, v ? 'si' : 'no')
    set({ notif: v })
  },

  setNotifRutinas: (v) => {
    localStorage.setItem(LS_NOTIF_RUTINAS, v ? 'si' : 'no')
    set({ notifRutinas: v })
  },

  setNotifMetas: (v) => {
    localStorage.setItem(LS_NOTIF_METAS, v ? 'si' : 'no')
    set({ notifMetas: v })
  },

  setNotifHoraMetas: (hora) => {
    localStorage.setItem(LS_NOTIF_HORA_METAS, hora)
    set({ notifHoraMetas: hora })
  },

  setNotifApp: (plantillaId, v) => {
    const apps = { ...get().notifApps, [plantillaId]: v }
    localStorage.setItem(LS_NOTIF_APPS, JSON.stringify(apps))
    set({ notifApps: apps })
  },

  setChecklistApp: (plantillaId, cambios) => {
    const apps = { ...get().checklistApps, [plantillaId]: { ...get().checklistApps[plantillaId], ...cambios } }
    localStorage.setItem(LS_CHECKLIST_APPS, JSON.stringify(apps))
    set({ checklistApps: apps })
  },

  setNotifWrapped: (v) => {
    localStorage.setItem(LS_NOTIF_WRAPPED, v ? 'si' : 'no')
    set({ notifWrapped: v })
  },

  setMusicaVolumen: (v) => {
    localStorage.setItem(LS_MUSICA_VOLUMEN, String(v))
    set({ musicaVolumen: v })
  },

  setMusicaAmbiental: (v) => {
    localStorage.setItem(LS_MUSICA_AMBIENTAL, v ? 'si' : 'no')
    set({ musicaAmbiental: v })
  },

  setMusicaFuente: (f) => {
    localStorage.setItem(LS_MUSICA_FUENTE, f)
    set({ musicaFuente: f })
  },

  setMusicaMood: (m) => {
    localStorage.setItem(LS_MUSICA_MOOD, m)
    set({ musicaMood: m })
  },

  setMusicaPistaId: (id) => {
    if (id == null) localStorage.removeItem(LS_MUSICA_PISTA)
    else localStorage.setItem(LS_MUSICA_PISTA, String(id))
    set({ musicaPistaId: id })
  },

  setMusicaCarpetaId: (id) => {
    if (id == null) localStorage.removeItem(LS_MUSICA_CARPETA)
    else localStorage.setItem(LS_MUSICA_CARPETA, id)
    // Elegir carpeta suelta la pista fija: si no, seguiría sonando esa sola.
    if (id != null) {
      localStorage.removeItem(LS_MUSICA_PISTA)
      set({ musicaCarpetaId: id, musicaPistaId: null })
    } else set({ musicaCarpetaId: null })
  },

  setSfxVolumen: (v) => {
    localStorage.setItem(LS_SFX_VOLUMEN, String(v))
    set({ sfxVolumen: v })
  },

  setHudMusica: (v) => {
    localStorage.setItem(LS_HUD_MUSICA, v ? 'si' : 'no')
    set({ hudMusica: v })
  },

  setHudTutoriales: (v) => {
    localStorage.setItem(LS_HUD_TUTORIALES, v ? 'si' : 'no')
    set({ hudTutoriales: v })
  },

  setVozTutoriales: (v) => {
    localStorage.setItem(LS_VOZ_TUTORIALES, v ? 'si' : 'no')
    set({ vozTutoriales: v })
  },

  realismo: leerRealismo(),
  setRealismo: (patch) => {
    const realismo = { ...get().realismo, ...patch }
    localStorage.setItem(LS_REALISMO, JSON.stringify(realismo))
    set({ realismo })
  },

  // Vaciarlo devuelve el nombre de fábrica (que además se traduce con el idioma).
  setNombreApp: (v) => {
    const nombre = v.trim().slice(0, 40)
    if (nombre) localStorage.setItem(LS_NOMBRE_APP, nombre)
    else localStorage.removeItem(LS_NOMBRE_APP)
    set({ nombreApp: nombre })
  },

  setMoneda: (v) => {
    localStorage.setItem(LS_MONEDA, v)
    set({ moneda: v })
  },

}))

/** ¿Está encendido el aviso de esta app? (fuera de React: lo usa el reloj de avisos). */
export const avisoActivo = (plantillaId?: string): boolean => {
  const s = useAjustes.getState()
  if (!s.notif) return false
  return plantillaId ? s.notifApps[plantillaId] !== false : true
}

// Aplica tema, tipografía e idioma guardados de inmediato al cargar el módulo.
// En modo transparente la base sale de la hora del sistema (el fondo de la casa
// aún no se ha leído de IndexedDB): así, abriendo de noche, no hay un fogonazo
// de paleta clara antes de que `useVidrioSegunLuz` ajuste con el fondo real.
// El tinte va antes: la primera aplicación del tema ya lo lleva puesto.
aplicarTinteUI(useAjustes.getState().tinteUI)
{
  const { temaUI, modoUI } = useAjustes.getState()
  const ahora = new Date()
  const cielo = estadoCielo(ahora.getHours() * 60 + ahora.getMinutes())
  aplicarTemaUI(temaUI, modoUI, baseSegunLuz(colorFondo(cielo, null), 'claro'))
}
aplicarVidrioUI(useAjustes.getState().vidrioTransparencia, useAjustes.getState().vidrioIntensidad)
aplicarTipografia(useAjustes.getState().tipografia, useAjustes.getState().idioma)
document.documentElement.lang = useAjustes.getState().idioma
document.documentElement.dir = 'ltr'
document.documentElement.dataset.estiloIconos = useAjustes.getState().estiloIconos
aplicarEstiloUI(useAjustes.getState().estiloUI)

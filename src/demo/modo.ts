/**
 * Modo demo: la casa de Pep@ — un año de vida ficticia en una BD paralela
 * (`mind-home-demo`), que sirve de demo gratuita y de escenario de los
 * tutoriales por flujos. Dentro se puede hacer TODO y nada se guarda: al
 * recargar, `demo/sandbox.ts` repone la casa original.
 *
 * Entrar y salir SIEMPRE recargan la página: `esDemo()` está congelado a la
 * carga y la BD ya abrió con un nombre (ver core/edicion.ts y data/db.ts).
 *
 * Claves propias (no pasan por `claveLS`: ya son exclusivas del demo):
 * - `mh.demo.version`: versión e idioma del contenido construido (`33:en`); si
 *   no coincide con `DEMO_VERSION` del bundle o con el idioma activo, el
 *   DemoGate reconstruye.
 * - `mh.demo.intent`: tour pendiente al entrar desde la casa real (un solo uso).
 */
import { claveLS, LS_DEMO, esDemo } from '../core/edicion'
import { idiomaActual } from '../core/i18n/useT'

/** Versión del CONTENIDO demo del bundle; subirla fuerza la reconstrucción. */
// v26: la casa viaja como snapshot commiteado (`public/demo/casa.json`) y los
// catálogos de fábrica se siembran solo con el año de su app. OJO: al cambiar
// el mapa demo (casaPep.ts / mapa/*.ts) hay que RE-EXPORTAR el JSON con
// window.mhExportarCasaDemo() — mientras exista, el snapshot manda y taparía
// los cambios de código.
// v30: el XP por lista cumplida bajó de 50 a 20. En una BD normal lo corrige la
// migración v127, pero la demo se repone desde su foto (`demo/sandbox.ts`) y
// volvería a la tarifa vieja: hay que rehacerla para que `sembrarListasDemo`
// siembre con la vigente.
// v31: mapa nuevo (`casa.json` re-exportado) — circuito con chicane en S, jardín
// de mindfulness de una celda y alberca de 3×3. Sin subirla, quien ya tenga la
// demo construida seguiría viendo el óvalo viejo con su BD cacheada.
// v32: el cuarto Metas entra en `FUENTES`, así que `sembrarListasDemo` le siembra
// por fin su año de listas. Sin subirla, la demo cacheada se repone desde su foto
// y la tarjeta del planificador seguiría diciendo «Nv 1 · 0 XP».
// v33: fuera el archivero de idiomas (`casa.json` retocado a mano): la escalera
// sube por la esquina NE y lo atravesaba. Sin subirla, la demo cacheada se
// repone desde su foto vieja con el mueble adentro.
// v34: ala este del Studio (audio, arte y video abajo, escritura arriba; la
// curva NE se mudó a esa columna), la franja de césped del santuario con el
// corral chico crecido a 2×2 y dos parcelas más, y la carpeta Studio en el
// snapshot. `casa.json` retocado a mano; el spawn y el farol de la parada
// salieron de la columna 4.
// v35: el cuarto Archivo (la nube Pro) arriba del arte, en el ala del Studio.
// Sin subirla, la demo cacheada se repone desde su foto sin ese cuarto.
// v36: los muebles de siembra (estanterías, escritorio, mesas, burós…) son
// recetas del taller con entrepaños donde apoyar cosas; `construir.ts` convierte
// los del snapshot. Sin subirla, la demo cacheada se repone con los viejos.
// v37: la estructura metálica cierra su marco arriba y abajo (piezas nuevas).
// v38: los compuestos sueltan sus partes como objetos propios (`separarCompuestos`)
// y el rack del gimnasio pasa al taller.
// v39: las pantallas (TV y monitores) traen ejemplos de imagen y GIF animado
// (`pantallasDemo.ts`). Sin subirla, la demo cacheada se repone sin ellos.
// v40: Pep@ viste los colores de la app: playera morada y pantalón rojo.
// v41: la casa se restaura traducida (`localizarSnapshot`) y los builders sacan
// sus rótulos de `textosDemo.ts`: sin subirla, la demo cacheada sigue en español.
// v42: la construcción espera al diccionario (el avatar se grababa «Pep@» si el
// chunk del idioma llegaba tarde) y se traducen contactos, obras, talleres,
// Laika y los animales.
// v43: los importes del año (escritos en pesos) se guardan en la moneda de la demo
// (`montoDemo`): la del idioma y la región del dispositivo.
// v44: las cifras del diario y de las gratitudes van como `{monto:N}` y salen en
// esa misma moneda (`conMontos`); antes decían «euros» en todos los idiomas.
// v53: los cuartos de aprender (Laboratorio, Taller y Museo) en las tres celdas libres del
// piso 1; el Taller le quita a Ideas el recorte SE que ahora da hacia dentro.
// v52: el Studio Arte cambia de sitio con el Archivo: arriba en el ala del Studio (col 4, fila 2)
// y el Archivo abajo. En la col 3, fila 3 del piso 1 compartía muro con la esquina triangular
// de Ideas, que se veía traslapado tras su puerta. (La 51 quedó construida a medias en los
// Chrome de grabación, de ahí el salto.)
// v50: la demo trae el cuarto de Arte (piso 1, encima del Garage) con las entradas de su guía:
// el caballete (la app), el cuadro con la pregunta (la guía) y el cuaderno de la mesa (la galería).
// v49: la pregunta de la pizarra de Idiomas pasa a «¿Por qué aprender un idioma?».
// v48: la pizarra de Idiomas pasa a la parte norte del muro oeste (al centro quedaba frente a la puerta).
// v47: el cuarto de Idiomas trae fijas las entradas de su guía (la pizarra blanca con la
// pregunta y los saludos, que abre la guía, y la caja de tarjetas de la mesa, que abre el Repaso).
// v46: el pizarrón pasa al muro oeste (en el norte quedaba en el vano de la cocina).
// v45: el despacho trae fijas las entradas de su guía (el pizarrón con la pregunta, que
// abre la guía web en el idioma activo, y la alcancía del escritorio, que abre el ahorro).
// v54: `ordenarCasa` acomoda los muebles de todos los cuartos contra los muros y fuera
// del paso entre puertas (con celdas de 8 m flotaban lejos del muro y estorbaban).
// v55: en la sala de tele el sofá y la mesa van en medio frente a la TV, y el billar al
// centro, cada uno sobre una alfombra.
// v56/57: también las salas sin tele (sillón o sofá con su mesa y su lámpara al centro) y
// alfombra bajo la cama.
const DEMO_VERSION = 57
const LS_VERSION = 'mh.demo.version'
const LS_INTENT = 'mh.demo.intent'

/**
 * Apps cuyo año ya está en la BD. Al entrar desde un tutorial solo se construye
 * la del tour; las demás se construyen al abrirlas (ver demo/construir.ts). Lleva
 * prefijo `demo:` a propósito: la limpieza del primer paso de `construir.ts` la
 * borra al reconstruir, y así nunca sobrevive a una casa que ya no existe.
 */
const LS_APPS = 'mh.demo.apps'

export function appsConstruidas(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(claveLS(LS_APPS)) ?? 'null') as unknown
    return new Set(Array.isArray(raw) ? (raw as string[]) : [])
  } catch {
    return new Set()
  }
}

export function marcarAppConstruida(app: string): void {
  const apps = appsConstruidas()
  apps.add(app)
  localStorage.setItem(claveLS(LS_APPS), JSON.stringify([...apps]))
}

/**
 * Marca del sandbox: hay cambios en la BD demo que no son de Pep@. La lee
 * `db.ts` en el ARRANQUE (síncrona, antes de abrir) para reponer la casa
 * original. Lleva prefijo `demo:` a propósito: así la limpieza de `demo:*` del
 * primer paso de `construir.ts` la borra al reconstruir.
 */
const LS_SANDBOX_SUCIO = 'mh.sandbox.sucio'

export function haySandboxDemoSucio(): boolean {
  return localStorage.getItem(claveLS(LS_SANDBOX_SUCIO)) === '1'
}

export function marcarSandboxDemoSucio(): void {
  localStorage.setItem(claveLS(LS_SANDBOX_SUCIO), '1')
}

export function limpiarSandboxDemoSucio(): void {
  localStorage.removeItem(claveLS(LS_SANDBOX_SUCIO))
}

/** Tour pendiente al saltar de la casa real al demo. */
export interface IntentDemo {
  app: string
  tour?: string
}

export function entrarDemo(intent?: IntentDemo): void {
  if (intent) localStorage.setItem(LS_INTENT, JSON.stringify(intent))
  localStorage.setItem(LS_DEMO, '1')
  location.reload()
}

/** La BD demo se conserva (caché de reentrada); solo se apaga el modo. */
export function salirDemo(): void {
  localStorage.setItem(LS_DEMO, '0')
  location.reload()
}

/**
 * ¿El contenido construido corresponde al de este bundle Y al idioma activo?
 *
 * La marca guarda también el idioma (`33:en`) porque los builders materializan
 * el año de Pep@ con `idiomaActual()`: un demo construido en español seguiría
 * en español para siempre aunque la app pase a inglés. Con el idioma en la
 * marca, reentrar al demo en otro idioma dispara la reconstrucción normal.
 */
export function demoConstruido(): boolean {
  return localStorage.getItem(LS_VERSION) === `${DEMO_VERSION}:${idiomaActual()}`
}

export function marcarDemoConstruido(): void {
  localStorage.setItem(LS_VERSION, `${DEMO_VERSION}:${idiomaActual()}`)
}

/** Borra la BD demo (jamás la real: exige `esDemo()`), sin recargar. */
export async function borrarDemoDb(): Promise<void> {
  if (!esDemo()) return
  const { db } = await import('../core/data/db')
  db.close()
  await db.delete()
}

/**
 * ¿La BD demo ya tiene contenido? (construcción interrumpida o versión vieja).
 * El DemoGate la borra y recarga ANTES de construir: los builders exigen BD
 * virgen con los stores de la casa recién hidratados de ella.
 */
export async function demoSucia(): Promise<boolean> {
  const { db } = await import('../core/data/db')
  for (const t of ['cuartos', 'layout', 'objetosCuarto', 'recetas', 'rutinasFuerza']) {
    if ((await db.table(t).count()) > 0) return true
  }
  return false
}

/**
 * Borra la BD demo y recarga para reconstruir desde cero. Jamás toca la BD
 * real: exige `esDemo()`.
 */
export async function reiniciarDemo(): Promise<void> {
  if (!esDemo()) return
  localStorage.removeItem(LS_VERSION)
  // La BD se va entera: la foto original se va con ella.
  limpiarSandboxDemoSucio()
  // Un intent sin consumir lanzaría su tour sobre la casa recién construida.
  localStorage.removeItem(LS_INTENT)
  await borrarDemoDb()
  location.reload()
}

/**
 * Lee el intent SIN consumirlo: la construcción necesita saber a qué app viene
 * el visitante, y el tour se lanza mucho después (tras la recarga).
 */
export function leerIntent(): IntentDemo | null {
  const crudo = localStorage.getItem(LS_INTENT)
  if (!crudo) return null
  try {
    return JSON.parse(crudo) as IntentDemo
  } catch {
    return null
  }
}

/** Lee y CONSUME el intent de tour (una sola ejecución). */
export function tomarIntent(): IntentDemo | null {
  const intent = leerIntent()
  localStorage.removeItem(LS_INTENT)
  return intent
}

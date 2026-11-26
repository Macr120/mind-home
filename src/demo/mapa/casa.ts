/**
 * Cuadrante 1 · La casa de Pep@ (cols 0-5, rows 0-5).
 *
 * Los cuartos con app viven en cols 1-3 × rows 1-3 (planta baja 3×3, ya sin
 * hueco: el centro es la sala de cómputo) y
 * cols 1-2 × rows 1-3 (piso 1, 2×3): la columna 3 queda descubierta para que
 * se vean los techos de abajo. La columna 4 es el ala del Studio (3 abajo, 1
 * arriba). El resto del cuadrante es su terreno: andador, cochera y jardín.
 *
 * El jardín (app Mindfulness) es el único de las 16 apps que vive fuera de
 * este cuadrante: normalmente está en su propia zona. Si el visitante no la
 * eligió, `jardinEnPatio` lo planta aquí (1×1 en el patio) — así ninguna app
 * se queda sin cuarto, que la dejaría inalcanzable en silencio.
 *
 * Ojo con las figuras: un recorte fino parte el lado y la mitad recta que
 * queda NO admite ventana (`MurosPerimetroFormaCuarto`), así que un cuarto
 * lleva esquina recortada o ventana, nunca las dos.
 */
import { db } from '../../core/data/db'
import { aplicarPisoExteriorCeldas } from '../../core/data/repository'
import { asignarPlantillaACuarto } from '../../core/gamificacion/plantillaBundle'
import { claveSubceldaOff } from '../../core/house/formasLoseta'
import type { PisoTipoId } from '../../core/house/pisos'
import type { TechoFormaId, TechoParams, TechoTipoId } from '../../core/house/techos'
import { getPlantilla } from '../../core/registry'
import { useCuartos } from '../../core/state/cuartosStore'
import { MAPA_ROOM, useDiseño } from '../../core/state/disenoStore'
import { useLayout } from '../../core/state/layoutStore'
import { celdasRect, mundo } from './cuadrantes'

// Planta baja 3×3: vida social, cuerpo y logística.
const PLANTA_BAJA: { app: string; col: number; row: number }[] = [
  { app: 'cocina', col: 1, row: 1 },
  { app: 'sala', col: 2, row: 1 },
  { app: 'entretenimiento', col: 3, row: 1 },
  { app: 'despacho', col: 1, row: 2 },
  // El centro era el cuarto del Calendario, luego quedó vacío y ahora es la sala
  // de cómputo. Por aquí sube la ESCALERA (esquina NE), así que su estación va
  // al lado oeste — ver el comentario de `SIEMBRA.computo`.
  { app: 'computo', col: 2, row: 2 },
  { app: 'agenda', col: 3, row: 2 },
  { app: 'ejercicio', col: 1, row: 3 },
  { app: 'diario', col: 2, row: 3 },
  { app: 'garage', col: 3, row: 3 },
]

// Piso 1: lo íntimo y lo mental sobre la mitad oeste, más el cuarto de Metas en
// la esquina NE — arriba del todo, que es donde se mira lo que uno se propuso.
const PISO_UNO: { app: string; col: number; row: number }[] = [
  { app: 'descanso', col: 1, row: 1 },
  { app: 'anecdotario', col: 2, row: 1 },
  { app: 'metas', col: 3, row: 1 },
  { app: 'biblioteca', col: 1, row: 2 },
  { app: 'idiomas', col: 2, row: 2 },
  { app: 'hobbies', col: 1, row: 3 },
  { app: 'ideas', col: 2, row: 3 },
]

// Ala este (columna 4): el Studio. Tres abajo; arriba la escritura, sobre el
// audio, y el arte, sobre el Archivo (arriba, la casa de su guía se ve sin
// explotar). Al crecer la casa hacia el este, la esquina NE redondeada se mudó
// de entretenimiento/metas a esta columna, que es ahora la esquina.
const ALA_STUDIO: {
  app: string
  col: number
  row: number
  nivel: number
  piso: PisoTipoId
  pisoColor?: string
}[] = [
  { app: 'audio', col: 4, row: 1, nivel: 0, piso: 'madera' },
  { app: 'archivos', col: 4, row: 2, nivel: 0, piso: 'cemento', pisoColor: '#5b6b7a' },
  { app: 'video', col: 4, row: 3, nivel: 0, piso: 'cemento', pisoColor: '#3f4750' },
  { app: 'escritura', col: 4, row: 1, nivel: 1, piso: 'madera', pisoColor: '#a8763e' },
  { app: 'arte', col: 4, row: 2, nivel: 1, piso: 'parquet' },
]

// Los cuartos de aprender, en las tres celdas que quedaban libres del piso 1:
// el Laboratorio encima de Agenda, el Taller encima del Garage y el Museo en el
// ala del Studio, encima de Video. Con ellos la columna 3 se cubre entera.
const ALA_APRENDER: { app: string; col: number; row: number; piso: PisoTipoId; pisoColor?: string }[] = [
  { app: 'laboratorio', col: 3, row: 2, piso: 'mosaico', pisoColor: '#dfe7ec' },
  { app: 'taller', col: 3, row: 3, piso: 'cemento', pisoColor: '#8b949e' },
  { app: 'museo', col: 4, row: 3, piso: 'parquet' },
]

/**
 * Un cuarto de aprender con su piso. El Taller queda pegado al lado este de
 * Ideas, que llevaba el recorte triangular SE: con vecino ya no es fachada y
 * el chaflán dejaba un muro traslapado tras la puerta (lo que en la v52 mudó
 * al Arte de esa celda), así que se le quita.
 */
async function crearCuartoAprender(c: (typeof ALA_APRENDER)[number], idIdeas?: string) {
  const D = useDiseño.getState()
  const id = await crearCuartoApp(c.app, c.col, c.row, 1)
  await D.setRoomPisoTipo(id, c.piso)
  if (c.pisoColor) await D.setRoomPisoColor(id, c.pisoColor)
  if (c.app === 'taller' && idIdeas) await quitarChaflanIdeas(idIdeas)
  return id
}

/**
 * Se escribe en la BD y no por `pintarSubformaCelda`: sobre el snapshot recién
 * restaurado `useLayout` aún no tiene las formas de Ideas y no habría qué quitar.
 */
async function quitarChaflanIdeas(idIdeas: string) {
  const fila = await db.layout.where('roomId').equals(idIdeas).first()
  if (fila?.id == null || !fila.formasCelda) return
  const formas = { ...fila.formasCelda }
  delete formas[claveSubceldaOff(0, 0, 3)]
  await db.layout.update(fila.id, { formasCelda: formas })
}

/**
 * Un cuarto del Studio con su piso; los de la fila 1 (planta y piso) llevan la
 * curva NE. Todo aquí y no en `construirCasa`: `completarCuartosDeApps` lo
 * añade también sobre el snapshot, que no pasa por allí.
 */
async function crearCuartoStudio(c: (typeof ALA_STUDIO)[number]) {
  const D = useDiseño.getState()
  const id = await crearCuartoApp(c.app, c.col, c.row, c.nivel)
  if (c.row === 1) await useLayout.getState().pintarSubformaCelda(id, 0, 0, 1, 'circular')
  await D.setRoomPisoTipo(id, c.piso)
  if (c.pisoColor) await D.setRoomPisoColor(id, c.pisoColor)
  // El de arriba, con cúpula de pizarra como Metas (con recorte no hay aguas).
  if (c.nivel === 1) {
    await D.setRoomTechoForma(id, 'cupula')
    await D.setRoomTechoParam(id, { altura: 1.15 })
    await D.setRoomTechoTipo(id, 'losa_pizarra')
  }
  return id
}

/** Un cuarto de una celda con su app dentro, en el sitio que le toca del mapa. */
async function crearCuartoApp(app: string, col: number, row: number, nivel: number) {
  const p = getPlantilla(app)
  const id = await useCuartos
    .getState()
    .crearEnCeldas({ color: p?.color, categoria: p?.categoria }, [{ col, row }], nivel)
  await asignarPlantillaACuarto(id, app)
  return id
}

/**
 * Los cuartos de las apps del mapa que la casa cargada NO traiga.
 *
 * `public/demo/casa.json` se exporta a mano y se queda congelado, así que una app
 * añadida después no tendría cuarto en la demo hasta volver a exportarlo — y su
 * tour, que entra con `abrirApp`, se quedaría esperando. Es idempotente: si la
 * app ya está puesta en algún objeto, no toca nada.
 */
export async function completarCuartosDeApps(): Promise<void> {
  // Se lee la BD, NO el store: al restaurar el snapshot las tablas ya están
  // escritas pero `useDiseño` puede ir un tick por detrás, y con su lista vacía
  // esto reconstruiría la casa entera por segunda vez (cuartos duplicados).
  const puestas = new Set(
    (await db.objetosCuarto.toArray()).map((o) => o.plantillaId).filter((id): id is string => !!id),
  )
  for (const c of PLANTA_BAJA) if (!puestas.has(c.app)) await crearCuartoApp(c.app, c.col, c.row, 0)
  for (const c of PISO_UNO) if (!puestas.has(c.app)) await crearCuartoApp(c.app, c.col, c.row, 1)
  for (const c of ALA_STUDIO) if (!puestas.has(c.app)) await crearCuartoStudio(c)
  const idIdeas = (await db.objetosCuarto.toArray()).find((o) => o.plantillaId === 'ideas')?.roomId
  for (const c of ALA_APRENDER) if (!puestas.has(c.app)) await crearCuartoAprender(c, idIdeas)
}

export async function construirCasa({
  jardinEnPatio,
}: {
  jardinEnPatio: boolean
}): Promise<Record<string, string>> {
  const L = useLayout.getState
  const D = useDiseño.getState

  const ids: Record<string, string> = {}
  for (const c of PLANTA_BAJA) ids[c.app] = await crearCuartoApp(c.app, c.col, c.row, 0)
  for (const c of PISO_UNO) ids[c.app] = await crearCuartoApp(c.app, c.col, c.row, 1)
  for (const c of ALA_STUDIO) ids[c.app] = await crearCuartoStudio(c)

  // Escalera al piso 1 por el centro (la sala de cómputo ↔ idiomas).
  L().pedirAccesoNivel(1, 2, 2)
  await L().confirmarAccesoNivel('escalera')
  // La esquina que mira al centro (SE, la que elige confirmarAccesoNivel por defecto)
  // queda pegada a las DOS ventanas de idiomas (E y S); la de al lado (NE) solo roza una.
  const escaleraPisoUno = L().accesos.find((a) => a.nivel === 1)
  if (escaleraPisoUno?.id != null) {
    await L().moveAcceso(escaleraPisoUno.id, { col: 2, row: 2 }, { esquina: 'NE' })
  }
  // La escalera desemboca en la esquina NE de idiomas, justo donde su siembra
  // planta el archivero (recurso 22): quedaba atravesado en la subida — fuera.
  const archivero = D().objetos.find((o) => o.roomId === ids.idiomas && (o.tipoOriginal ?? o.tipo) === 'recurso:22')
  if (archivero?.id != null) await D().removeObjeto(archivero.id)

  // ── Figuras: tres esquinas redondeadas y un chaflán recto (la NE la
  // pone `crearCuartoStudio`: audio abajo y escritura encima con la misma
  // curva — sin ella su losa volaría sobre el vacío) ─────────────────────────
  await L().pintarSubformaCelda(ids.cocina, 0, 0, 0, 'circular') // NO de la casa
  await L().pintarSubformaCelda(ids.ejercicio, 0, 0, 2, 'circular') // SO
  await L().pintarSubformaCelda(ids.hobbies, 0, 0, 2, 'triangular') // SO del piso 1
  // Ideas ya no lleva chaflán SE: desde la v53 el Taller es su vecino del este.
  for (const c of ALA_APRENDER) ids[c.app] = await crearCuartoAprender(c)

  // ── Techos: tejas rojas de base + acentos por cuarto ─────────────────────
  await D().setTechoTipo('tejas_rojas')
  const techo = async (
    id: string,
    forma: TechoFormaId,
    params?: Partial<TechoParams>,
    tipo?: TechoTipoId,
  ) => {
    await D().setRoomTechoForma(id, forma)
    if (params) await D().setRoomTechoParam(id, params)
    if (tipo) await D().setRoomTechoTipo(id, tipo)
  }
  await techo(ids.descanso, 'dos_aguas', { aguas: 2, dir: 0 })
  await techo(ids.anecdotario, 'dos_aguas', { aguas: 1, dir: 1 })
  await techo(ids.biblioteca, 'cupula', { altura: 1.2 }, 'losa_pizarra')
  await techo(ids.idiomas, 'abovedado', { dir: 1 })
  await techo(ids.hobbies, 'dos_aguas', { aguas: 2, dir: 0 })
  // Con recorte fino solo se fabrican plano, faldones y tienda (`cupula`).
  await techo(ids.ideas, 'cupula', { altura: 1.1 })
  // La columna 3 ya tiene piso 1 entero (Metas, Laboratorio, Taller): los
  // techos de Agenda y Garage quedan bajo ellos.
  await techo(ids.metas, 'cupula', { altura: 1.15 }, 'losa_pizarra')
  await techo(ids.agenda, 'dos_aguas', { aguas: 1, dir: 1 })
  await techo(ids.garage, 'plano', { inclinacion: 0.4, dir: 2 }, 'metal')

  // ── Pisos interiores: cada cuarto con su material ────────────────────────
  const piso = async (id: string, tipo: PisoTipoId, color?: string) => {
    await D().setRoomPisoTipo(id, tipo)
    if (color) await D().setRoomPisoColor(id, color)
  }
  await piso(ids.ejercicio, 'cemento', '#3f4750') // gym: cemento oscuro
  await piso(ids.cocina, 'ajedrez')
  await piso(ids.biblioteca, 'parquet')
  await piso(ids.despacho, 'parquet')
  await piso(ids.sala, 'parquet')
  await piso(ids.descanso, 'madera', '#a8763e')
  await piso(ids.anecdotario, 'madera', '#a8763e')
  await piso(ids.entretenimiento, 'grid_neon') // arcade
  await piso(ids.garage, 'cemento', '#8b949e')
  await piso(ids.idiomas, 'mosaico')
  await piso(ids.computo, 'mosaico')
  await piso(ids.hobbies, 'madera')
  await piso(ids.agenda, 'madera')
  await piso(ids.ideas, 'mosaico', '#cdd6e0')
  await piso(ids.diario, 'cemento')

  // ── Ventanas de fachada (solo en cuartos sin esquina recortada) ──────────
  const ventana = (id: string, lado: 'N' | 'S' | 'E' | 'O') =>
    L().setEdgeEstilo(id, { col: 0, row: 0 }, lado, { muro: { ventana: true } })
  await ventana(ids.sala, 'N')
  await ventana(ids.despacho, 'O')
  await ventana(ids.agenda, 'E')
  await ventana(ids.diario, 'S')
  await ventana(ids.garage, 'E')
  await ventana(ids.descanso, 'N')
  await ventana(ids.descanso, 'O')
  await ventana(ids.anecdotario, 'N')
  await ventana(ids.anecdotario, 'E')
  await ventana(ids.biblioteca, 'O')
  await ventana(ids.idiomas, 'E')

  // ── Grafiti del maratón en el muro sur del garage (esquina recta) ────────
  await db.grafitis.add({ superficie: `cuarto:${ids.garage}:0,0,S:S`, imagen: await pngGrafiti() })

  // ── Suelo de la casa: entarimado de parquet en TODO el bloque, bajo los
  // cuartos y el patio. Sin césped a la vista: la casa se apoya en su propia
  // plataforma de madera y se despega del verde del resto del mapa. Llega
  // hasta la columna 5 (encima de la calle): el ala del Studio se comió la
  // franja de la columna 4 que la rodeaba por el este. ──────────────────────
  await aplicarPisoExteriorCeldas(0, celdasRect(1, 1, 5, 4), 'parquet', '#9c6030')
  const enCelda = async (col: number, row: number, tipo: string, color: string) => {
    const { x, z } = mundo(col, row)
    return await D().addObjeto(MAPA_ROOM, tipo, color, undefined, { x, z })
  }
  // La columna 4 es ya el ala del Studio: bici y coche comparten la celda
  // del patio, la bici al sur del coche.
  await enCelda(4, 4.35, 'bicicleta', '#ef4444')
  const coche = await enCelda(4, 4, 'automovil', '#7a6a4f')
  await D().setObjetoRotacion(coche, 90)
  await D().setObjetoNombre(coche, 'Coche viejo')
  const letrero = await enCelda(2, 4, 'espectacular', '#334155')
  await D().setObjetoTexto(letrero, 'CASA DE PEP@')
  await enCelda(3, 4, 'planta', '#3f8f4f')

  // ── El jardín, cuando su zona no se construye: rincón zen en el patio ────
  if (jardinEnPatio) {
    ids.jardin = await crearCuartoApp('jardin', 1, 4, 0)
    // Sin muros (lo marca su plantilla): la curva es de la loseta, no del muro.
    for (let q = 0; q < 4; q++) await L().pintarSubformaCelda(ids.jardin, 0, 0, q, 'circular')
    await D().setRoomPisoTipo(ids.jardin, 'pasto')
  } else {
    await enCelda(1, 4, 'planta', '#3f8f4f')
  }

  return ids
}

/** PNG con alfa dibujado en canvas: el «42K» que Pep@ pintó tras el maratón. */
async function pngGrafiti(): Promise<Blob> {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const g = c.getContext('2d')!
  g.clearRect(0, 0, c.width, c.height)
  g.font = 'bold 120px sans-serif'
  g.textAlign = 'center'
  g.lineWidth = 10
  g.strokeStyle = '#111827'
  g.fillStyle = '#f59e0b'
  g.strokeText('42K ✓', 256, 160)
  g.fillText('42K ✓', 256, 160)
  return await new Promise((r) => c.toBlob((b) => r(b!), 'image/png'))
}

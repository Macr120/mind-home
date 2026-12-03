/**
 * Publica las entradas de fábrica de `contenido/enciclopedia/` (spec §6).
 *
 *   node scripts/enciclopedia/publicar.mjs --salida .enciclopedia-dev     (pruebas en DEV)
 *   node scripts/enciclopedia/publicar.mjs --r2                            (publicación real)
 *
 * Siempre valida antes. Genera, por idioma, `<idioma>/<id>.v<version>.json`
 * (meta + texto fundidos, inmutable) e `indice.<idioma>.json` (ligero, sin
 * ganchos), y copia las imágenes a `img/<id>/<archivo>`. En R2 los inmutables
 * van con caché de un año y los índices con 5 minutos.
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { IDIOMAS } from './esquema.mjs'
import { DIR_CONTENIDO, idsDeContenido, validarTodo } from './validar.mjs'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const CACHE_INMUTABLE = 'Cache-Control: public, max-age=31536000, immutable'
const CACHE_INDICE = 'Cache-Control: public, max-age=300'

const leer = (archivo) => JSON.parse(readFileSync(archivo, 'utf8'))

/**
 * `--salida` borra la carpeta antes de escribir: solo se permite la de DEV
 * (`.enciclopedia-dev`) o una carpeta temporal del sistema, nunca otra del repo.
 */
export function salidaPermitida(destino, raiz = RAIZ) {
  const dentro = (base) => {
    const rel = path.relative(base, destino)
    return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel)
  }
  const dev = path.join(raiz, '.enciclopedia-dev')
  return path.resolve(destino) === path.resolve(dev) || dentro(dev) || dentro(tmpdir())
}

/** Meta y texto de un idioma, fundidos en lo que se publica. */
export function fusionar(meta, texto, idioma) {
  return { ...meta, ...texto, idioma }
}

/** La fila ligera del índice: sin cuerpo, sin fuentes y sin ganchos. */
export function filaIndice(e) {
  return {
    id: e.id,
    temaId: e.temaId,
    plantilla: e.plantilla,
    titulo: e.titulo,
    esencial: e.esencial,
    ...(e.cuartos?.[0] ? { cuarto: e.cuartos[0] } : {}),
    version: e.version,
  }
}

/**
 * El grafo de la enciclopedia (sin idioma): todas las entradas del índice numerado (las
 * planeadas van con `escrita: false`), los temas del árbol, los enlaces `[[id]]` de las
 * escritas (sacados del español) y las posiciones del grafo general, que se calculan aquí
 * porque con ~2.000 nodos el teléfono tardaría. En el acomodo cada entrada se ata a su
 * tema, el tema a su rama y la rama a su pilar, para que se agrupe aunque haya pocos enlaces.
 */
export async function construirGrafo(raiz = DIR_CONTENIDO) {
  const { PILARES } = await import('../../src/rooms/biblioteca/pilares.ts')
  const { layoutFuerzas } = await import('../../src/core/grafo/layout.ts')
  const { enlacesDe } = await import('../../src/core/enciclopedia/enlaces.ts')
  const rutaIndice = path.join(raiz, 'indice.json')
  const indice = existsSync(rutaIndice) ? leer(rutaIndice) : { entradas: [] }
  const escritas = new Set(idsDeContenido(raiz))
  const nodos = indice.entradas.map((e) => ({ id: e.id, codigo: e.codigo, tema: e.tema, titulo: e.titulo, escrita: escritas.has(e.id) }))
  const enIndice = new Set(nodos.map((n) => n.id))
  for (const id of escritas) {
    if (enIndice.has(id)) continue
    const meta = leer(path.join(raiz, id, 'meta.json'))
    nodos.push({ id, codigo: null, tema: meta.temaId, titulo: leer(path.join(raiz, id, 'es.json')).titulo, escrita: true })
  }
  const temas = PILARES.flatMap((p) => p.ramas.flatMap((r) => r.temas.map((t) => ({ id: t.id, rama: r.id, pilar: p.id }))))
  const aristas = []
  for (const id of escritas) for (const destino of enlacesDe(leer(path.join(raiz, id, 'es.json')))) aristas.push([id, destino])
  const ramas = PILARES.flatMap((p) => p.ramas.map((r) => [r.id, p.id]))
  const ids = [...nodos.map((n) => n.id), ...temas.map((t) => `tema:${t.id}`), ...ramas.map(([r]) => `rama:${r}`), ...PILARES.map((p) => `pilar:${p.id}`)]
  const atadas = [
    ...aristas,
    ...nodos.map((n) => [n.id, `tema:${n.tema}`]),
    ...temas.map((t) => [`tema:${t.id}`, `rama:${t.rama}`]),
    ...ramas.map(([r, p]) => [`rama:${r}`, `pilar:${p}`]),
  ]
  const pos = layoutFuerzas(ids, atadas, { iteraciones: 160, distancia: 40 })
  const posiciones = Object.fromEntries([...pos].map(([id, p]) => [id, [Math.round(p.x), Math.round(p.y)]]))
  return { nodos, temas, aristas, posiciones }
}

/** Ruta relativa publicada → contenido JSON. Lanza si alguna entrada no valida. */
export async function construirSalida(raiz = DIR_CONTENIDO) {
  const { errores } = await validarTodo([], raiz)
  if (errores.length) throw new Error(`Entradas con errores:\n${errores.join('\n')}`)
  const salida = new Map()
  for (const idioma of IDIOMAS) {
    const indice = []
    for (const id of idsDeContenido(raiz)) {
      const archivo = path.join(raiz, id, `${idioma}.json`)
      if (!existsSync(archivo)) continue
      const e = fusionar(leer(path.join(raiz, id, 'meta.json')), leer(archivo), idioma)
      salida.set(`${idioma}/${id}.v${e.version}.json`, JSON.stringify(e))
      indice.push(filaIndice(e))
    }
    if (indice.length) salida.set(`indice.${idioma}.json`, JSON.stringify(indice))
  }
  salida.set('grafo.json', JSON.stringify(await construirGrafo(raiz)))
  return salida
}

/** Escribe todo (JSON e imágenes) en una carpeta local. */
async function escribir(destino, raiz = DIR_CONTENIDO) {
  const salida = await construirSalida(raiz)
  for (const [ruta, json] of salida) {
    const archivo = path.join(destino, ruta)
    mkdirSync(path.dirname(archivo), { recursive: true })
    writeFileSync(archivo, json)
  }
  for (const id of idsDeContenido(raiz)) {
    const img = path.join(raiz, id, 'img')
    if (existsSync(img)) cpSync(img, path.join(destino, 'img', id), { recursive: true })
  }
  return salida.size
}

/** Credenciales de `.env.r2`, como `scripts/redes/nube.mjs`. */
function envR2() {
  const env = {}
  const ruta = path.join(RAIZ, '.env.r2')
  if (existsSync(ruta)) {
    for (const linea of readFileSync(ruta, 'utf8').split(/\r?\n/)) {
      const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  for (const k of ['R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_ENDPOINT'])
    if (!env[k]) throw new Error(`Falta ${k} en .env.r2`)
  return env
}

function rclone(env, args) {
  const r = spawnSync(process.env.RCLONE ?? 'rclone', [...args, '--s3-no-check-bucket', '--stats-one-line', '-v'], {
    stdio: 'inherit',
    env: {
      ...process.env,
      RCLONE_CONFIG_R2_TYPE: 's3',
      RCLONE_CONFIG_R2_PROVIDER: 'Cloudflare',
      RCLONE_CONFIG_R2_ACCESS_KEY_ID: env.R2_ACCESS_KEY_ID,
      RCLONE_CONFIG_R2_SECRET_ACCESS_KEY: env.R2_SECRET_ACCESS_KEY,
      RCLONE_CONFIG_R2_ENDPOINT: env.R2_ENDPOINT,
    },
  })
  if (r.status !== 0) throw new Error(`rclone terminó con error (${r.status ?? r.error?.message})`)
}

/** Sube a `mindhaos-media/enciclopedia/`: primero lo inmutable, al final los índices. */
async function subirR2() {
  const env = envR2()
  const tmp = mkdtempSync(path.join(tmpdir(), 'enciclopedia-'))
  try {
    const n = await escribir(tmp)
    const destino = 'r2:mindhaos-media/enciclopedia'
    // Los índices y el grafo cambian con cada entrada nueva: caché corta y al final.
    rclone(env, ['copy', tmp, destino, '--exclude', 'indice.*', '--exclude', 'grafo.json', '--header-upload', CACHE_INMUTABLE])
    rclone(env, ['copy', tmp, destino, '--include', 'indice.*', '--include', 'grafo.json', '--header-upload', CACHE_INDICE])
    console.log(`${n} archivos publicados en media.mindhaos.com/enciclopedia`)
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2)
  try {
    if (args[0] === '--salida' && args[1]) {
      const destino = path.resolve(RAIZ, args[1])
      if (!salidaPermitida(destino)) throw new Error('--salida solo admite .enciclopedia-dev o una carpeta temporal')
      rmSync(destino, { recursive: true, force: true })
      console.log(`${await escribir(destino)} archivos escritos en ${args[1]}`)
    } else if (args[0] === '--r2') {
      await subirR2()
    } else {
      console.error('uso: publicar.mjs --salida <carpeta> | --r2')
      process.exit(1)
    }
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}

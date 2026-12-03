/**
 * Trae una imagen libre de Wikimedia Commons a una entrada (Anexo A):
 *
 *   node scripts/enciclopedia/traer-imagen.mjs <entrada> "File:Nombre en Commons.jpg" <archivo-local.jpg>
 *
 * Lee la licencia, el autor y la página de Commons; se niega si la licencia no
 * es libre (PD, CC0, CC BY, CC BY-SA). Baja la miniatura de 1600 px (no el
 * original, que puede pesar decenas de MB), la recomprime con sharp en
 * `contenido/enciclopedia/<entrada>/img/` y añade el crédito a `meta.imagenes`.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { LICENCIA_LIBRE } from './esquema.mjs'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const AGENTE = 'MindHaOS-enciclopedia/1.0 (consulta de licencias)'
const LADO = 1600

/** «Public domain» → PD, «CC0» → CC0 1.0; lo demás se queda como lo escribe Commons. */
export function normalizarLicencia(corta) {
  const s = String(corta ?? '').trim()
  if (/^public domain$/i.test(s) || /^PD\b/i.test(s)) return 'PD'
  if (/^CC0/i.test(s)) return 'CC0 1.0'
  return s
}

const sinHtml = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

async function main() {
  const [entrada, titulo, local] = process.argv.slice(2)
  if (!entrada || !titulo?.startsWith('File:') || !local) {
    console.error('uso: traer-imagen.mjs <entrada> "File:…" <archivo-local.jpg>')
    process.exit(1)
  }
  const dir = path.join(RAIZ, 'contenido', 'enciclopedia', entrada)
  const rutaMeta = path.join(dir, 'meta.json')
  const meta = JSON.parse(readFileSync(rutaMeta, 'utf8'))

  const api = new URL('https://commons.wikimedia.org/w/api.php')
  for (const [k, v] of Object.entries({
    action: 'query', format: 'json', prop: 'imageinfo', titles: titulo,
    iiprop: 'url|extmetadata', iiurlwidth: String(LADO), iiextmetadatafilter: 'LicenseShortName|Artist',
  })) api.searchParams.set(k, v)
  const datos = await (await fetch(api, { headers: { 'User-Agent': AGENTE } })).json()
  const pagina = Object.values(datos.query.pages)[0]
  const info = pagina.imageinfo?.[0]
  if (!info) throw new Error(`No existe en Commons: ${titulo}`)

  const licencia = normalizarLicencia(info.extmetadata?.LicenseShortName?.value)
  if (!LICENCIA_LIBRE.test(licencia)) throw new Error(`Licencia no admitida: «${licencia}»`)
  const autor = sinHtml(info.extmetadata?.Artist?.value) || 'Autor desconocido'

  const bytes = Buffer.from(await (await fetch(info.thumburl ?? info.url, { headers: { 'User-Agent': AGENTE } })).arrayBuffer())
  mkdirSync(path.join(dir, 'img'), { recursive: true })
  await sharp(bytes)
    .resize({ width: LADO, height: LADO, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(dir, 'img', local))

  meta.imagenes = (meta.imagenes ?? []).filter((i) => i.archivo !== local)
  meta.imagenes.push({ archivo: local, autor, licencia, fuente: info.descriptionurl })
  writeFileSync(rutaMeta, JSON.stringify(meta, null, 2) + '\n')
  console.log(`${local}: ${licencia} · ${autor} · ${info.descriptionurl}`)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((e) => {
    console.error(e.message)
    process.exit(1)
  })
}

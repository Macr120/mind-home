// Junta lo que necesita la composición de los shorts en src/generado/shorts.json:
// guion, voz (rutas y segundos), imágenes con su crédito, poses del personaje y música.
// Copia las imágenes de la entrada a public/shorts/<entrada>/img/.
//   node marketing/promo/shorts/preparar.mjs [--idioma=es]
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { CONTENIDO, revisar } from './validar.mjs'

const ejecutar = promisify(execFile)

/**
 * Boca abierta (1) o cerrada (0) en cada fotograma de una voz: energía de la señal en
 * ventanas de 1/30 s contra un umbral relativo a su máximo. Ninguna posición dura menos
 * de 2 fotogramas (si no, parpadea).
 */
async function pistaBoca(mp3) {
  const { stdout } = await ejecutar('ffmpeg', ['-v', 'error', '-i', mp3, '-ac', '1', '-ar', '6000', '-f', 's16le', '-'], { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 })
  const n = 200 // muestras por fotograma (6000 / 30)
  const energia = []
  for (let i = 0; i + 2 * n <= stdout.length; i += 2 * n) {
    let suma = 0
    for (let j = 0; j < n; j++) suma += stdout.readInt16LE(i + 2 * j) ** 2
    energia.push(Math.sqrt(suma / n))
  }
  const max = Math.max(...energia, 1)
  const pista = energia.map((e) => (e > max * 0.22 ? 1 : 0))
  for (let i = 1; i < pista.length - 1; i++) if (pista[i] !== pista[i - 1] && pista[i] !== pista[i + 1]) pista[i] = pista[i - 1]
  return pista.join('')
}

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC = path.join(AQUI, '..', 'public')
const idioma = process.argv.find((a) => a.startsWith('--idioma='))?.slice(9) ?? 'es'
const MUSICA = path.resolve(AQUI, '../../guias/musica/chispa.mp3')

mkdirSync(path.join(PUBLIC, 'shorts'), { recursive: true })
copyFileSync(MUSICA, path.join(PUBLIC, 'shorts', 'musica.mp3'))
// El logo vigente de la app (versión clara, fondo blanco): public/icon.svg es la única fuente.
copyFileSync(path.resolve(AQUI, '../../../public/icon.svg'), path.join(PUBLIC, 'shorts', 'logo.svg'))

const salida = {}
for (const id of readdirSync(AQUI).filter((d) => existsSync(path.join(AQUI, d, `${idioma}.json`)))) {
  const errores = revisar(id, idioma)
  if (errores.length) throw new Error(`${id}: ${errores.join('; ')}`)
  const guion = JSON.parse(readFileSync(path.join(AQUI, id, `${idioma}.json`), 'utf8'))
  const dirEntrada = path.join(CONTENIDO, guion.entrada)
  const meta = JSON.parse(readFileSync(path.join(dirEntrada, 'meta.json'), 'utf8'))
  const { titulo } = JSON.parse(readFileSync(path.join(dirEntrada, `${idioma}.json`), 'utf8'))
  const tiempos = JSON.parse(readFileSync(path.join(PUBLIC, 'shorts', id, idioma, 'tiempos.json'), 'utf8'))
  const voz = {}
  for (const l of guion.lineas) {
    if (!tiempos[l.id]) throw new Error(`${id}: falta la voz de «${l.id}» (corre shorts/voz.mjs)`)
    const base = path.join(PUBLIC, 'shorts', id, idioma, l.id)
    voz[l.id] = {
      ruta: `shorts/${id}/${idioma}/${l.id}.mp3`,
      seg: tiempos[l.id],
      palabras: existsSync(base + '.palabras.json') ? JSON.parse(readFileSync(base + '.palabras.json', 'utf8')) : [],
      boca: await pistaBoca(base + '.mp3'),
    }
  }
  const imagenes = {}
  for (const l of guion.lineas.filter((x) => x.visual.t === 'imagen')) {
    const { archivo } = l.visual
    mkdirSync(path.join(PUBLIC, 'shorts', id, 'img'), { recursive: true })
    copyFileSync(path.join(dirEntrada, 'img', archivo), path.join(PUBLIC, 'shorts', id, 'img', archivo))
    const im = meta.imagenes.find((i) => i.archivo === archivo)
    imagenes[archivo] = { ruta: `shorts/${id}/img/${archivo}`, credito: `${im.autor} · ${im.licencia}` }
  }
  // Fondo de la casa: el plano iso del cuarto que grabaron las Guías (900×1248).
  let casa = null
  if (guion.casa) {
    mkdirSync(path.join(PUBLIC, 'shorts', 'casa'), { recursive: true })
    copyFileSync(path.resolve(AQUI, '../../../web/public/guias', guion.casa, 'fondo.webp'), path.join(PUBLIC, 'shorts', 'casa', `${guion.casa}.webp`))
    casa = `shorts/casa/${guion.casa}.webp`
  }
  const dirPoses = (pose) => `shorts/personajes/${guion.pilar}/${pose}`
  const poses = Object.fromEntries(guion.lineas.map((l) => [l.pose, { cerrada: `${dirPoses(l.pose)}.png`, abierta: existsSync(path.join(PUBLIC, dirPoses(l.pose) + '-habla.png')) ? `${dirPoses(l.pose)}-habla.png` : `${dirPoses(l.pose)}.png` }]))
  // El código fijo de la entrada en el índice (8.1.11 → «8·1·11»); sin código, el número de serie del guion.
  salida[id] = { idioma, titulo, codigo: meta.codigo ? meta.codigo.replaceAll('.', '·') : String(guion.numero), guion, voz, imagenes, poses, casa, logo: 'shorts/logo.svg', musica: 'shorts/musica.mp3' }
  console.log(`✓ ${id}`)
}
writeFileSync(path.join(AQUI, '..', 'src', 'generado', 'shorts.json'), JSON.stringify(salida, null, 2) + '\n')

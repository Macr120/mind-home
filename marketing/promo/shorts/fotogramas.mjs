// Hoja de contactos de un short: un fotograma a mitad de cada escena (y el final del cierre),
// para revisar el montaje sin renderizar el video.
//   node marketing/promo/shorts/fotogramas.mjs <entrada> [--idioma=es] → out/shorts/<entrada>/hoja-<idioma>.png
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { bundle } from '@remotion/bundler'
import { renderStill, selectComposition } from '@remotion/renderer'
import sharp from 'sharp'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entrada = process.argv[2]
const idioma = process.argv.find((a) => a.startsWith('--idioma='))?.slice(9) ?? 'es'
const id = `Short-${entrada}-${idioma}`
const dir = path.join(RAIZ, 'out', 'shorts', entrada)
mkdirSync(dir, { recursive: true })

const serveUrl = await bundle({ entryPoint: path.join(RAIZ, 'src', 'index.ts') })
const comp = await selectComposition({ serveUrl, id, inputProps: { entrada } })
// El mismo plan que src/shorts/plan.ts, con los tiempos del manifiesto.
const manifiesto = (await import('../src/generado/shorts.json', { with: { type: 'json' } })).default[entrada]
let desde = 0
const frames = manifiesto.guion.lineas.map((l) => {
  const seg = manifiesto.voz[l.id].seg
  const f = Math.ceil(Math.max(seg + 0.25, l.id === 'cierre' ? 4 : 1.2) * 30)
  const medio = desde + Math.floor(f * (l.id === 'cierre' ? 0.8 : 0.6))
  desde += f
  return medio
})
// `--frames=4,14,30`: esos fotogramas en lugar de uno por escena.
const lista = process.argv.find((a) => a.startsWith('--frames='))?.slice(9).split(',').map(Number)
if (lista) frames.splice(0, frames.length, ...lista)
const fotos = []
for (const [i, frame] of frames.entries()) {
  const salida = path.join(dir, `f${i}.png`)
  await renderStill({ composition: comp, serveUrl, output: salida, frame, inputProps: { entrada } })
  fotos.push(salida)
}
const W = 270
const H = 480
const cols = 5
const filas = Math.ceil(fotos.length / cols)
const capas = await Promise.all(fotos.map(async (f, i) => ({ input: await sharp(f).resize(W, H).toBuffer(), left: (i % cols) * W, top: Math.floor(i / cols) * H })))
const hoja = path.join(dir, `hoja-${idioma}.png`)
await sharp({ create: { width: cols * W, height: filas * H, channels: 3, background: '#000' } }).composite(capas).png().toFile(hoja)
console.log(hoja)

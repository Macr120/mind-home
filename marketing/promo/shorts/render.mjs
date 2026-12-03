// Renderiza los shorts: <DESTINO>/<entrada>/<idioma>.mp4 (h264 + aac; DESTINO en destino.mjs).
//   node marketing/promo/shorts/render.mjs <entrada…> [--idioma=es]
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { bundle } from '@remotion/bundler'
import { carpetaDe } from './destino.mjs'
import { renderMedia, selectComposition } from '@remotion/renderer'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const idioma = process.argv.find((a) => a.startsWith('--idioma='))?.slice(9) ?? 'es'
const entradas = process.argv.slice(2).filter((a) => !a.startsWith('--'))

const serveUrl = await bundle({ entryPoint: path.join(RAIZ, 'src', 'index.ts') })
for (const entrada of entradas) {
  const inputProps = { entrada }
  const composition = await selectComposition({ serveUrl, id: `Short-${entrada}-${idioma}`, inputProps })
  const salida = path.join(carpetaDe(entrada), `${idioma}.mp4`)
  mkdirSync(path.dirname(salida), { recursive: true })
  const t0 = Date.now()
  await renderMedia({ composition, serveUrl, codec: 'h264', crf: 18, outputLocation: salida, inputProps, concurrency: 6 })
  console.log(`✓ ${entrada}: ${salida} (${((Date.now() - t0) / 1000).toFixed(0)} s)`)
}

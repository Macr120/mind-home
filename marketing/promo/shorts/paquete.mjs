// El paquete para publicar un short: título, descripción con el enlace, hashtags y portada.
//   node marketing/promo/shorts/paquete.mjs <entrada…> [--idioma=es]
//   → <DESTINO>/<entrada>/paquete-<idioma>.md y portada-<idioma>.png (DESTINO en destino.mjs)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { bundle } from '@remotion/bundler'
import { carpetaDe } from './destino.mjs'
import { renderStill, selectComposition } from '@remotion/renderer'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, '..')
/** A dónde lleva «link en la descripción» mientras no exista la página pública /e/<id> (fase 2). */
const LINK = 'https://app.mindhaos.com'
const idioma = process.argv.find((a) => a.startsWith('--idioma='))?.slice(9) ?? 'es'
const entradas = process.argv.slice(2).filter((a) => !a.startsWith('--'))

const serveUrl = await bundle({ entryPoint: path.join(RAIZ, 'src', 'index.ts') })
for (const entrada of entradas) {
  const guion = JSON.parse(readFileSync(path.join(AQUI, entrada, `${idioma}.json`), 'utf8'))
  const p = guion.paquete
  if (!p) throw new Error(`${entrada}: el guion no trae «paquete»`)
  const dir = carpetaDe(entrada)
  mkdirSync(dir, { recursive: true })
  const md = [
    `# ${p.titulo}`,
    '',
    '## Descripción',
    '',
    p.descripcion.replace('{link}', LINK),
    '',
    p.hashtags.join(' '),
    '',
    `Portada: portada-${idioma}.png · Video: ${idioma}.mp4`,
  ].join('\n')
  writeFileSync(path.join(dir, `paquete-${idioma}.md`), md + '\n')
  const inputProps = { entrada }
  const composition = await selectComposition({ serveUrl, id: `Portada-${entrada}-${idioma}`, inputProps })
  await renderStill({ composition, serveUrl, output: path.join(dir, `portada-${idioma}.png`), frame: 0, inputProps })
  console.log(`✓ ${entrada}: paquete-${idioma}.md + portada-${idioma}.png`)
}

// Los personajes de los shorts, uno por pilar: la página de las Guías en
// `?pose=<pose>&personaje=<pilar>` (web/src/guia.tsx) capturada con fondo transparente.
//   public/shorts/personajes/<pilar>/<pose>.png
//
//   GUIAS_URL=http://localhost:53390 node marketing/promo/shorts/poses.mjs economia tecnologia humanidades
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { arrancarChrome, conWs, dormir, lista } from '../../guias/cdp.mjs'

const RAIZ = path.dirname(fileURLToPath(import.meta.url))
const BASE = (process.env.GUIAS_URL || 'http://localhost:53390').replace(/\/$/, '')
/** Las de `web/src/guias/Memes.tsx` (POSES) que usan los guiones. */
export const POSES_SHORT = ['explica', 'pulgar', 'rechaza', 'aprueba', 'miniatura', 'contento', 'confundido']
const pilares = process.argv.slice(2)
if (!pilares.length) throw new Error('uso: poses.mjs <pilar…>')

/** Fracción de píxeles con alfa > 0: una captura vacía (el personaje no cargó) queda cerca de 0. */
async function opacos(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  let n = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] > 0) n++
  return n / (info.width * info.height)
}

await arrancarChrome()
const pagina = (await lista()).find((t) => t.type === 'page')
await conWs(pagina.webSocketDebuggerUrl, async (c) => {
  await c.enviar('Page.enable')
  await c.enviar('Emulation.setDeviceMetricsOverride', { width: 600, height: 800, deviceScaleFactor: 1.5, mobile: false })
  await c.enviar('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
  for (const pilar of pilares) {
    const destino = path.join(RAIZ, '..', 'public', 'shorts', 'personajes', pilar)
    mkdirSync(destino, { recursive: true })
    // Cada pose dos veces: boca cerrada (<pose>.png) y abierta (<pose>-habla.png), para que hable con la voz.
    for (const [pose, boca] of POSES_SHORT.flatMap((p) => [[p, false], [p, true]])) {
      await c.enviar('Page.navigate', { url: `${BASE}/guias/finanzas?pose=${pose}&personaje=${pilar}${boca ? '&boca=1' : ''}&t=${Date.now()}` })
      await dormir(4500) // personaje cargado y la cámara asentada
      const { data } = await c.enviar('Page.captureScreenshot', { format: 'png' })
      const png = Buffer.from(data, 'base64')
      const f = await opacos(png)
      if (f < 0.02) throw new Error(`${pilar}/${pose}${boca ? ' (boca)' : ''}: captura vacía (${(f * 100).toFixed(1)} % opaco)`)
      const nombre = boca ? `${pose}-habla` : pose
      writeFileSync(path.join(destino, `${nombre}.png`), png)
      console.log(`✓ ${pilar}/${nombre}  ${(f * 100).toFixed(1)} % opaco`)
    }
  }
})
process.exit(0)

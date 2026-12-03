// Voz de los shorts: una pista por línea del guion, sin resintetizar lo que no cambió.
//   public/shorts/<entrada>/<idioma>/<linea>.mp3 + tiempos.json
//
//   node marketing/promo/shorts/voz.mjs <entrada…> [--idioma=es] [--forzar]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { VOCES } from '../../../scripts/video/voces.mjs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { unlinkSync } from 'node:fs'
import { duracion, dormir } from '../edge.mjs'

const ejecutar = promisify(execFile)
const FFMPEG = process.env.FFMPEG || 'ffmpeg'

/** Voz + tiempos de cada palabra (`palabras.py`), normalizada en sonoridad como `edge.mjs`. Devuelve los segundos. */
async function sintetizarConPalabras(voz, rate, texto, ruta, rutaPalabras) {
  const crudo = ruta + '.crudo.mp3'
  for (let intento = 1; ; intento++) {
    try {
      await ejecutar('python', [path.join(AQUI, 'palabras.py'), voz, rate, texto, crudo, rutaPalabras])
      break
    } catch (e) {
      if (intento >= 5) throw e
      await dormir(4000 * intento)
    }
  }
  await ejecutar(FFMPEG, ['-y', '-i', crudo, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '160k', ruta])
  unlinkSync(crudo)
  return Math.round((await duracion(ruta)) * 100) / 100
}

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RATE = '+15%'
const args = process.argv.slice(2)
const idioma = args.find((a) => a.startsWith('--idioma='))?.slice(9) ?? 'es'
const forzar = args.includes('--forzar')
const entradas = args.filter((a) => !a.startsWith('--'))

let problemas = 0
for (const id of entradas) {
  const guion = JSON.parse(readFileSync(path.join(AQUI, id, `${idioma}.json`), 'utf8'))
  const dir = path.join(AQUI, '..', 'public', 'shorts', id, idioma)
  mkdirSync(dir, { recursive: true })
  const leer = (f) => (existsSync(path.join(dir, f)) ? JSON.parse(readFileSync(path.join(dir, f), 'utf8')) : {})
  const tiempos = leer('tiempos.json')
  const firmas = leer('firmas.json')
  const voz = VOCES[idioma].voz
  console.log(`— ${id} (${voz})`)
  let total = 0
  for (const l of guion.lineas) {
    const ruta = path.join(dir, `${l.id}.mp3`)
    const rate = guion.rate ?? RATE
    const firma = ['palabras', voz, rate, l.voz].join('|')
    const rutaPalabras = path.join(dir, `${l.id}.palabras.json`)
    if (forzar || firmas[l.id] !== firma || !existsSync(ruta) || !existsSync(rutaPalabras)) {
      tiempos[l.id] = await sintetizarConPalabras(voz, rate, l.voz, ruta, rutaPalabras)
      firmas[l.id] = firma
      writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify(tiempos, null, 2) + '\n')
      writeFileSync(path.join(dir, 'firmas.json'), JSON.stringify(firmas, null, 2) + '\n')
    }
    // edge-tts a veces devuelve audios vacíos (~0,36 s): se avisa para resintetizar.
    const roto = tiempos[l.id] < 0.6
    if (roto) problemas++
    total += tiempos[l.id] + 0.25
    console.log(`  ${l.id.padEnd(11)} ${tiempos[l.id].toFixed(2)} s${roto ? '  ¡audio roto: repite con --forzar!' : ''}`)
  }
  const fuera = total < 33 || total > 58
  if (fuera) problemas++
  console.log(`  total ≈ ${total.toFixed(1)} s${fuera ? '  ¡fuera de 35–58 s!' : ''}`)
}
process.exit(problemas ? 1 : 0)

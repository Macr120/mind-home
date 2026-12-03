// Síntesis edge-tts por línea, normalizada en sonoridad (la usan voz.mjs y shorts/voz.mjs).
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { unlinkSync } from 'node:fs'

const ejecutar = promisify(execFile)
const FFMPEG = process.env.FFMPEG || 'ffmpeg'
const FFPROBE = process.env.FFPROBE || 'ffprobe'
const EDGE_TTS = process.env.EDGE_TTS || 'edge-tts'

export async function duracion(ruta) {
  const { stdout } = await ejecutar(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ruta])
  return Number(stdout.trim())
}

export const dormir = (ms) => new Promise((r) => setTimeout(r, ms))

export async function sintetizar(voz, rate, texto, ruta) {
  const crudo = ruta + '.crudo.mp3'
  const extra = rate === '+0%' ? [] : [`--rate=${rate}`]
  // El servicio de edge-tts devuelve 503 a ráfagas de peticiones: reintentar con espera.
  for (let intento = 1; ; intento++) {
    try {
      await ejecutar(EDGE_TTS, ['--voice', voz, ...extra, '--text', texto, '--write-media', crudo])
      break
    } catch (e) {
      if (intento >= 5) throw e
      await dormir(4000 * intento)
    }
  }
  await dormir(300)
  // Mismo volumen en los 16 idiomas: normalización de sonoridad (como doblar.mjs).
  await ejecutar(FFMPEG, ['-y', '-i', crudo, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '160k', ruta])
  unlinkSync(crudo)
  return Math.round((await duracion(ruta)) * 100) / 100
}

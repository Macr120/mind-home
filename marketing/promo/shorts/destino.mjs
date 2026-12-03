// Dónde van los shorts terminados (video, portada y paquete): un disco local FUERA de
// OneDrive (pedido del usuario, 2 dic 2026; la serie completa pesa cientos de GB).
//   D:/MindHaOS/Shorts/<entrada>/<idioma>.mp4 · portada-<idioma>.png · paquete-<idioma>.md
// Se cambia con la variable SHORTS_DESTINO.
import path from 'node:path'

export const DESTINO = process.env.SHORTS_DESTINO || 'D:/MindHaOS/Shorts'
export const carpetaDe = (entrada) => path.join(DESTINO, entrada)

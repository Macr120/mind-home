import type { CapaDibujo, Dibujo } from '../../../core/data/db'
import { dibujosRepo } from '../../../core/data/repository'
import { miniaturaFoto } from '../../_shared/fotos'
import { ALTO, ANCHO, lienzo } from '../ejemplos'

/**
 * Las guías para dibujar: cada lección de dibujo trae unos pasos, y cada paso
 * son SOLO los trazos nuevos de ese paso, sobre el lienzo de Arte (1280×720).
 * Se pintan por código para que no pesen ni haya que traducir imágenes; los
 * textos de cada paso van en el contenido de la lección (`dibujo.pasos`).
 */
export type PasoGuia = (ctx: CanvasRenderingContext2D) => void

const linea = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

const elipse = (ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, giro = 0, desde = 0, hasta = Math.PI * 2) => {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, giro, desde, hasta)
  ctx.stroke()
}

const punto = (ctx: CanvasRenderingContext2D, x: number, y: number, r = 9) => {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

/** Un foco de luz visto en planta: un círculo con rayos. */
const foco = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  elipse(ctx, x, y, r, r)
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4
    linea(ctx, x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), x + Math.cos(a) * (r + 22), y + Math.sin(a) * (r + 22))
  }
}

/** Un punto en una circunferencia: ángulo en grados, 0 = arriba, en sentido horario. */
const enCirculo = (cx: number, cy: number, r: number, grados: number): [number, number] => {
  const a = ((grados - 90) * Math.PI) / 180
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
}

/** Líneas de construcción: discontinuas, se borran o se repasan después. */
const discontinua = (ctx: CanvasRenderingContext2D, pintar: () => void) => {
  ctx.save()
  ctx.setLineDash([14, 12])
  pintar()
  ctx.restore()
}

// ─── Línea y trazo: calentamiento ────────────────────────────────────────
const LINEA: PasoGuia[] = [
  (ctx) => {
    for (let y = 120; y <= 320; y += 40) linea(ctx, 110, y, 520, y)
  },
  (ctx) => {
    for (let i = 0; i < 3; i++) {
      const x = 600 + i * 90
      ctx.beginPath()
      ctx.moveTo(x, 110)
      ctx.bezierCurveTo(x + 90, 170, x - 90, 270, x, 330)
      ctx.stroke()
    }
  },
  (ctx) => {
    elipse(ctx, 1010, 210, 100, 100)
    elipse(ctx, 930, 500, 150, 60)
    elipse(ctx, 1150, 500, 55, 120)
  },
  (ctx) => {
    ctx.strokeRect(110, 400, 300, 260)
    ctx.save()
    ctx.beginPath()
    ctx.rect(110, 400, 300, 260)
    ctx.clip()
    for (let k = -260; k < 300; k += 22) linea(ctx, 110 + k, 660, 110 + k + 260, 400)
    ctx.restore()
    // La mitad derecha, con tramado cruzado: más oscura.
    ctx.save()
    ctx.beginPath()
    ctx.rect(260, 400, 150, 260)
    ctx.clip()
    for (let k = -260; k < 420; k += 22) linea(ctx, 110 + k, 400, 110 + k + 260, 660)
    ctx.restore()
  },
]

// ─── Formas básicas: un gato ─────────────────────────────────────────────
const FORMAS: PasoGuia[] = [
  (ctx) => elipse(ctx, 640, 250, 110, 105),
  (ctx) => elipse(ctx, 640, 500, 170, 140),
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(555, 190)
    ctx.lineTo(565, 95)
    ctx.lineTo(625, 150)
    ctx.moveTo(725, 190)
    ctx.lineTo(715, 95)
    ctx.lineTo(655, 150)
    ctx.stroke()
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(795, 560)
    ctx.bezierCurveTo(900, 560, 960, 470, 920, 380)
    ctx.stroke()
  },
  (ctx) => {
    elipse(ctx, 600, 240, 14, 20)
    elipse(ctx, 680, 240, 14, 20)
    ctx.beginPath()
    ctx.moveTo(628, 272)
    ctx.lineTo(652, 272)
    ctx.lineTo(640, 286)
    ctx.closePath()
    ctx.moveTo(640, 286)
    ctx.quadraticCurveTo(620, 310, 605, 296)
    ctx.moveTo(640, 286)
    ctx.quadraticCurveTo(660, 310, 675, 296)
    ctx.stroke()
    for (const s of [-1, 1]) {
      linea(ctx, 640 + s * 40, 280, 640 + s * 150, 262)
      linea(ctx, 640 + s * 40, 290, 640 + s * 150, 300)
    }
  },
]

// ─── Perspectiva: un cubo con dos puntos de fuga ─────────────────────────
// Puntos de fuga (80, 250) y (1200, 250); arista delantera en x = 640.
const PERSPECTIVA: PasoGuia[] = [
  (ctx) => {
    linea(ctx, 40, 250, 1240, 250)
    punto(ctx, 80, 250)
    punto(ctx, 1200, 250)
  },
  (ctx) => linea(ctx, 640, 330, 640, 560),
  (ctx) =>
    discontinua(ctx, () => {
      for (const [x, y] of [
        [640, 330],
        [640, 560],
      ]) {
        linea(ctx, x, y, 80, 250)
        linea(ctx, x, y, 1200, 250)
      }
    }),
  (ctx) => {
    linea(ctx, 430, 300, 430, 444)
    linea(ctx, 850, 300, 850, 444)
    ctx.beginPath()
    ctx.moveTo(430, 300)
    ctx.lineTo(640, 330)
    ctx.lineTo(850, 300)
    ctx.moveTo(430, 444)
    ctx.lineTo(640, 560)
    ctx.lineTo(850, 444)
    ctx.stroke()
  },
  (ctx) => {
    discontinua(ctx, () => {
      linea(ctx, 430, 300, 1200, 250)
      linea(ctx, 850, 300, 80, 250)
    })
    ctx.beginPath()
    ctx.moveTo(430, 300)
    ctx.lineTo(640, 286)
    ctx.lineTo(850, 300)
    ctx.stroke()
  },
]

// ─── Luz y sombra: una esfera ────────────────────────────────────────────
// Luz desde arriba a la izquierda, en dirección (1, 0.65): el terminador va
// perpendicular a ella (123°).
const GIRO_TERMINADOR = (123 * Math.PI) / 180
const SOMBRA: PasoGuia[] = [
  (ctx) => elipse(ctx, 640, 330, 170, 170),
  (ctx) => {
    elipse(ctx, 270, 80, 28, 28)
    linea(ctx, 310, 105, 470, 210)
    linea(ctx, 470, 210, 440, 210)
    linea(ctx, 470, 210, 455, 184)
  },
  // El terminador es media elipse con el mismo centro y radio que la esfera:
  // sus extremos caen justo en el borde y se curva hacia el lado de la sombra.
  (ctx) => elipse(ctx, 640, 330, 170, 55, GIRO_TERMINADOR, Math.PI, Math.PI * 2),
  (ctx) => {
    ctx.save()
    // La media luna de sombra: el terminador y, de vuelta, el borde del lado oscuro.
    ctx.beginPath()
    ctx.ellipse(640, 330, 170, 55, GIRO_TERMINADOR, Math.PI, Math.PI * 2)
    ctx.arc(640, 330, 170, GIRO_TERMINADOR, GIRO_TERMINADOR + Math.PI, true)
    ctx.closePath()
    ctx.clip()
    for (let k = -400; k < 400; k += 18) linea(ctx, 640 + k - 200, 560, 640 + k + 200, 100)
    ctx.restore()
  },
  (ctx) => {
    // Nace donde la esfera toca el suelo y se aleja de la luz.
    elipse(ctx, 790, 512, 200, 30)
    elipse(ctx, 585, 265, 26, 20, -0.6)
  },
]

// ─── El rostro: proporciones ─────────────────────────────────────────────
// Óvalo de 130 a 590 en vertical: los ojos van justo a la mitad (y = 360).
const ROSTRO: PasoGuia[] = [
  (ctx) => elipse(ctx, 640, 360, 170, 230),
  (ctx) =>
    discontinua(ctx, () => {
      linea(ctx, 640, 115, 640, 605)
      linea(ctx, 455, 360, 825, 360)
      linea(ctx, 500, 475, 780, 475)
    }),
  (ctx) => {
    for (const x of [560, 720]) {
      ctx.beginPath()
      ctx.moveTo(x - 45, 360)
      ctx.quadraticCurveTo(x, 330, x + 45, 360)
      ctx.quadraticCurveTo(x, 385, x - 45, 360)
      ctx.stroke()
      elipse(ctx, x, 359, 11, 11)
    }
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(632, 380)
    ctx.lineTo(620, 465)
    ctx.quadraticCurveTo(640, 485, 660, 465)
    ctx.stroke()
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(590, 530)
    ctx.quadraticCurveTo(640, 548, 690, 530)
    ctx.stroke()
  },
  (ctx) => {
    elipse(ctx, 470, 418, 22, 55)
    elipse(ctx, 810, 418, 22, 55)
    ctx.beginPath()
    ctx.moveTo(512, 322)
    ctx.quadraticCurveTo(560, 300, 605, 318)
    ctx.moveTo(675, 318)
    ctx.quadraticCurveTo(720, 300, 768, 322)
    ctx.moveTo(480, 250)
    ctx.quadraticCurveTo(640, 150, 800, 250)
    ctx.stroke()
  },
]

// ─── Color: el círculo cromático ─────────────────────────────────────────
const CIRCULO: PasoGuia[] = [
  (ctx) => {
    elipse(ctx, 640, 360, 250, 250)
    elipse(ctx, 640, 360, 110, 110)
  },
  (ctx) => {
    for (let g = 0; g < 360; g += 30) {
      const [x1, y1] = enCirculo(640, 360, 110, g + 15)
      const [x2, y2] = enCirculo(640, 360, 250, g + 15)
      linea(ctx, x1, y1, x2, y2)
    }
  },
  // Primarios arriba y a 120°; secundarios entre ellos; terciarios en el resto.
  (ctx) => [0, 120, 240].forEach((g) => punto(ctx, ...enCirculo(640, 360, 290, g), 18)),
  (ctx) => [60, 180, 300].forEach((g) => punto(ctx, ...enCirculo(640, 360, 290, g), 12)),
  (ctx) => [30, 90, 150, 210, 270, 330].forEach((g) => punto(ctx, ...enCirculo(640, 360, 290, g), 7)),
]

// ─── Color: un paisaje para pintar con una armonía ───────────────────────
const ARMONIAS: PasoGuia[] = [
  (ctx) => linea(ctx, 60, 430, 1220, 430),
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(60, 430)
    ctx.lineTo(260, 250)
    ctx.lineTo(400, 340)
    ctx.lineTo(560, 180)
    ctx.lineTo(760, 360)
    ctx.lineTo(900, 280)
    ctx.lineTo(1220, 430)
    ctx.stroke()
  },
  (ctx) => elipse(ctx, 980, 150, 60, 60),
  (ctx) => {
    for (const [x, y, w] of [
      [380, 480, 260],
      [700, 500, 320],
      [480, 540, 220],
      [820, 570, 260],
    ]) {
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + w / 4, y - 10, x + w / 2, y)
      ctx.quadraticCurveTo(x + (3 * w) / 4, y + 10, x + w, y)
      ctx.stroke()
    }
  },
  (ctx) => {
    for (const [x, h] of [
      [150, 230],
      [250, 170],
    ]) {
      ctx.beginPath()
      ctx.moveTo(x, 640 - h)
      ctx.lineTo(x - 55, 600)
      ctx.lineTo(x + 55, 600)
      ctx.closePath()
      ctx.stroke()
      linea(ctx, x, 600, x, 660)
    }
  },
]

// ─── Color: escalas de valor y de temperatura ────────────────────────────
const fila = (ctx: CanvasRenderingContext2D, y: number) => {
  for (let i = 0; i < 5; i++) ctx.strokeRect(190 + i * 185, y, 160, 120)
}
const VALOR: PasoGuia[] = [
  (ctx) => fila(ctx, 130),
  (ctx) => {
    // Cada cuadro, más denso que el anterior: de blanco a casi negro.
    for (let i = 1; i < 5; i++) {
      const x = 190 + i * 185
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, 130, 160, 120)
      ctx.clip()
      const paso = [0, 28, 18, 11, 6][i]
      for (let k = -120; k < 160; k += paso) linea(ctx, x + k, 250, x + k + 120, 130)
      ctx.restore()
    }
  },
  (ctx) => fila(ctx, 420),
  (ctx) => {
    foco(ctx, 270, 600, 22)
    // El copo frío: tres líneas cruzadas.
    for (const a of [0, Math.PI / 3, (2 * Math.PI) / 3]) {
      linea(ctx, 1010 - Math.cos(a) * 36, 600 - Math.sin(a) * 36, 1010 + Math.cos(a) * 36, 600 + Math.sin(a) * 36)
    }
  },
]

// ─── Técnicas: una manzana por capas ─────────────────────────────────────
const TECNICAS: PasoGuia[] = [
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(640, 250)
    ctx.bezierCurveTo(560, 190, 420, 260, 450, 400)
    ctx.bezierCurveTo(470, 520, 580, 560, 640, 530)
    ctx.bezierCurveTo(700, 560, 810, 520, 830, 400)
    ctx.bezierCurveTo(860, 260, 720, 190, 640, 250)
    ctx.stroke()
  },
  (ctx) => {
    linea(ctx, 640, 250, 652, 180)
    elipse(ctx, 700, 196, 42, 16, -0.5)
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(765, 265)
    ctx.quadraticCurveTo(805, 420, 700, 538)
    ctx.stroke()
  },
  (ctx) => elipse(ctx, 545, 320, 30, 17, -0.7),
  (ctx) => {
    linea(ctx, 260, 580, 1020, 580)
    elipse(ctx, 740, 566, 190, 20)
  },
]

// ─── Composición: la regla de los tercios ────────────────────────────────
const COMPOSICION: PasoGuia[] = [
  (ctx) => ctx.strokeRect(140, 60, 1000, 600),
  (ctx) =>
    discontinua(ctx, () => {
      linea(ctx, 473, 60, 473, 660)
      linea(ctx, 807, 60, 807, 660)
      linea(ctx, 140, 260, 1140, 260)
      linea(ctx, 140, 460, 1140, 460)
    }),
  (ctx) => linea(ctx, 140, 460, 1140, 460),
  (ctx) => {
    linea(ctx, 807, 460, 807, 330)
    elipse(ctx, 807, 280, 62, 58)
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(230, 660)
    ctx.bezierCurveTo(420, 560, 620, 520, 790, 466)
    ctx.moveTo(470, 660)
    ctx.bezierCurveTo(620, 580, 740, 520, 824, 466)
    ctx.stroke()
  },
]

// ─── Fotografía: luz de tres puntos, vista desde arriba ──────────────────
const LUZ: PasoGuia[] = [
  (ctx) => {
    elipse(ctx, 640, 330, 50, 50)
    ctx.beginPath()
    ctx.moveTo(628, 378)
    ctx.lineTo(640, 400)
    ctx.lineTo(652, 378)
    ctx.stroke()
  },
  (ctx) => {
    ctx.strokeRect(595, 570, 90, 60)
    ctx.strokeRect(620, 548, 40, 22)
  },
  (ctx) => {
    foco(ctx, 360, 520, 30)
    linea(ctx, 400, 495, 592, 360)
  },
  (ctx) => {
    foco(ctx, 960, 540, 20)
    discontinua(ctx, () => linea(ctx, 930, 520, 688, 352))
  },
  (ctx) => {
    foco(ctx, 860, 110, 20)
    discontinua(ctx, () => linea(ctx, 836, 132, 680, 296))
  },
]

// ─── Fotografía: los planos del encuadre ─────────────────────────────────
const ENCUADRE: PasoGuia[] = [
  (ctx) => {
    elipse(ctx, 640, 170, 40, 46)
    ctx.beginPath()
    ctx.moveTo(640, 216)
    ctx.lineTo(640, 430)
    ctx.moveTo(640, 260)
    ctx.lineTo(560, 380)
    ctx.moveTo(640, 260)
    ctx.lineTo(720, 380)
    ctx.moveTo(640, 430)
    ctx.lineTo(590, 620)
    ctx.moveTo(640, 430)
    ctx.lineTo(690, 620)
    ctx.stroke()
    linea(ctx, 380, 630, 900, 630)
  },
  (ctx) => ctx.strokeRect(420, 95, 440, 590),
  (ctx) => ctx.strokeRect(495, 108, 290, 300),
  (ctx) => ctx.strokeRect(560, 116, 160, 150),
  (ctx) => ctx.strokeRect(606, 146, 68, 44),
]

// ─── Fotografía: el triángulo de la exposición ───────────────────────────
const EXPOSICION: PasoGuia[] = [
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(640, 110)
    ctx.lineTo(330, 600)
    ctx.lineTo(950, 600)
    ctx.closePath()
    ctx.stroke()
  },
  // Apertura arriba: el diafragma, un círculo con un hexágono dentro.
  (ctx) => {
    elipse(ctx, 640, 110, 48, 48)
    ctx.beginPath()
    for (let k = 0; k <= 6; k++) {
      const [x, y] = enCirculo(640, 110, 26, k * 60)
      if (k) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    }
    ctx.stroke()
  },
  // Velocidad a la derecha: un cronómetro.
  (ctx) => {
    elipse(ctx, 950, 600, 44, 44)
    linea(ctx, 950, 600, 950, 572)
    linea(ctx, 950, 600, 972, 610)
    ctx.strokeRect(940, 540, 20, 12)
  },
  // ISO a la izquierda: el grano, una rejilla de puntos.
  (ctx) => {
    elipse(ctx, 330, 600, 44, 44)
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) punto(ctx, 330 + i * 18, 600 + j * 18, 5)
  },
  (ctx) => foco(ctx, 640, 440, 34),
]

// ─── Fotografía: enderezar y recortar ────────────────────────────────────
const EDICION: PasoGuia[] = [
  (ctx) => {
    ctx.strokeRect(160, 80, 960, 560)
    // El horizonte torcido de la foto, con una montaña encima.
    linea(ctx, 160, 440, 1120, 370)
    ctx.beginPath()
    ctx.moveTo(420, 421)
    ctx.lineTo(560, 260)
    ctx.lineTo(700, 400)
    ctx.stroke()
  },
  (ctx) => {
    discontinua(ctx, () => linea(ctx, 160, 405, 1120, 405))
    ctx.beginPath()
    ctx.arc(1040, 405, 50, -0.6, 0.1)
    ctx.stroke()
  },
  (ctx) => ctx.strokeRect(300, 150, 680, 440),
  (ctx) =>
    discontinua(ctx, () => {
      linea(ctx, 527, 150, 527, 590)
      linea(ctx, 753, 150, 753, 590)
      linea(ctx, 300, 297, 980, 297)
      linea(ctx, 300, 443, 980, 443)
    }),
  (ctx) => {
    linea(ctx, 753, 443, 753, 360)
    elipse(ctx, 753, 320, 40, 42)
  },
]

/** Un polígono cerrado (o abierto) por sus vértices. */
const poligono = (ctx: CanvasRenderingContext2D, puntos: [number, number][], cerrar = true) => {
  ctx.beginPath()
  puntos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  if (cerrar) ctx.closePath()
  ctx.stroke()
}

/** Un ojo de almendra visto de frente. */
const almendra = (ctx: CanvasRenderingContext2D, x: number, y: number, ancho: number) => {
  ctx.beginPath()
  ctx.moveTo(x - ancho, y)
  ctx.quadraticCurveTo(x, y - ancho * 0.7, x + ancho, y)
  ctx.quadraticCurveTo(x, y + ancho * 0.6, x - ancho, y)
  ctx.stroke()
}

// ─── Historia: la figura egipcia (ley de frontalidad) ────────────────────
const EGIPCIA: PasoGuia[] = [
  (ctx) =>
    discontinua(ctx, () => {
      for (let y = 90; y <= 650; y += 80) linea(ctx, 420, y, 900, y)
    }),
  (ctx) => {
    elipse(ctx, 640, 150, 45, 55)
    poligono(ctx, [[683, 140], [705, 168], [682, 175]], false)
    almendra(ctx, 655, 142, 14)
    linea(ctx, 622, 203, 622, 235)
    linea(ctx, 662, 203, 662, 235)
  },
  (ctx) => poligono(ctx, [[520, 240], [780, 240], [705, 420], [580, 420]]),
  (ctx) => {
    poligono(ctx, [[580, 420], [705, 420], [725, 500], [560, 500]])
    linea(ctx, 600, 500, 595, 640)
    linea(ctx, 690, 500, 760, 640)
    linea(ctx, 580, 645, 655, 645)
    linea(ctx, 745, 645, 830, 645)
  },
  (ctx) => {
    poligono(ctx, [[528, 248], [512, 420]], false)
    poligono(ctx, [[772, 248], [815, 340], [900, 328]], false)
    poligono(ctx, [[600, 110], [585, 235]], false)
    poligono(ctx, [[600, 110], [640, 92], [690, 118]], false)
  },
]

// ─── Historia: el templo griego ──────────────────────────────────────────
const COLUMNAS = [390, 490, 590, 690, 790, 890]
const TEMPLO: PasoGuia[] = [
  (ctx) => {
    ctx.strokeRect(300, 600, 680, 30)
    ctx.strokeRect(320, 570, 640, 30)
    ctx.strokeRect(340, 540, 600, 30)
  },
  (ctx) => {
    for (const x of COLUMNAS) {
      ctx.strokeRect(x - 20, 310, 40, 230)
      ctx.strokeRect(x - 28, 295, 56, 15)
    }
  },
  (ctx) => {
    ctx.strokeRect(340, 240, 600, 55)
    linea(ctx, 340, 265, 940, 265)
  },
  (ctx) => poligono(ctx, [[330, 240], [640, 130], [950, 240]]),
  (ctx) => {
    for (const x of COLUMNAS) {
      linea(ctx, x - 7, 314, x - 7, 536)
      linea(ctx, x + 7, 314, x + 7, 536)
    }
    elipse(ctx, 1060, 545, 13, 13)
    linea(ctx, 1060, 558, 1060, 600)
    poligono(ctx, [[1048, 630], [1060, 600], [1072, 630]], false)
    linea(ctx, 1045, 572, 1075, 572)
  },
]

// ─── Historia: el retrato piramidal del Renacimiento ─────────────────────
const PIRAMIDAL: PasoGuia[] = [
  (ctx) => ctx.strokeRect(380, 60, 520, 620),
  (ctx) => discontinua(ctx, () => poligono(ctx, [[420, 660], [640, 110], [860, 660]])),
  (ctx) => {
    elipse(ctx, 640, 205, 58, 76)
    linea(ctx, 615, 278, 612, 315)
    linea(ctx, 665, 278, 668, 315)
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(612, 315)
    ctx.quadraticCurveTo(520, 320, 500, 380)
    ctx.lineTo(450, 660)
    ctx.moveTo(668, 315)
    ctx.quadraticCurveTo(760, 320, 780, 380)
    ctx.lineTo(830, 660)
    ctx.stroke()
    elipse(ctx, 640, 560, 75, 28)
  },
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(385, 290)
    ctx.bezierCurveTo(430, 250, 480, 300, 540, 255)
    ctx.moveTo(740, 255)
    ctx.bezierCurveTo(800, 300, 850, 240, 895, 280)
    ctx.moveTo(420, 400)
    ctx.quadraticCurveTo(470, 340, 520, 330)
    ctx.stroke()
  },
]

// ─── Historia: un paisaje impresionista ──────────────────────────────────
const SOL_X = 860
const IMPRESIONISTA: PasoGuia[] = [
  (ctx) => linea(ctx, 80, 330, 1200, 330),
  (ctx) => elipse(ctx, SOL_X, 200, 45, 45),
  (ctx) => {
    ctx.beginPath()
    ctx.moveTo(330, 460)
    ctx.quadraticCurveTo(420, 515, 510, 460)
    ctx.closePath()
    ctx.stroke()
    linea(ctx, 430, 460, 430, 402)
    elipse(ctx, 430, 388, 11, 11)
  },
  (ctx) => {
    for (let k = 0; k < 9; k++) {
      const y = 352 + k * 28
      const medio = 44 - k * 4
      const corrido = k % 2 ? 10 : -10
      linea(ctx, SOL_X - medio + corrido, y, SOL_X + medio + corrido, y)
    }
  },
  (ctx) => {
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 12; c++) {
        const x = 110 + c * 95 + (r % 2) * 45
        const y = 380 + r * 48
        const enBarca = x > 290 && x < 540 && y > 370 && y < 520
        const enReflejo = x > SOL_X - 110 && x < SOL_X + 70
        if (!enBarca && !enReflejo && x < 1170) linea(ctx, x, y, x + 40, y)
      }
    }
  },
]

// ─── Historia: un rostro cubista ─────────────────────────────────────────
const CUBISTA: PasoGuia[] = [
  (ctx) => elipse(ctx, 640, 360, 170, 230),
  (ctx) => poligono(ctx, [[640, 125], [610, 300], [670, 420], [640, 595]], false),
  (ctx) => {
    almendra(ctx, 555, 330, 38)
    elipse(ctx, 555, 330, 10, 10)
    linea(ctx, 560, 500, 645, 500)
  },
  (ctx) => {
    poligono(ctx, [[670, 290], [770, 425], [680, 445]], false)
    almendra(ctx, 718, 318, 26)
  },
  (ctx) => {
    poligono(ctx, [[470, 210], [560, 140], [545, 260]])
    poligono(ctx, [[700, 460], [790, 515], [690, 560]])
    ctx.strokeRect(590, 585, 90, 110)
  },
]

export const GUIAS_DIBUJO: Record<string, PasoGuia[]> = {
  'dib-linea': LINEA,
  'dib-formas': FORMAS,
  'dib-perspectiva': PERSPECTIVA,
  'dib-sombra': SOMBRA,
  'dib-rostro': ROSTRO,
  'col-circulo': CIRCULO,
  'col-armonias': ARMONIAS,
  'col-valor': VALOR,
  'col-tecnicas': TECNICAS,
  'col-composicion': COMPOSICION,
  'fot-luz': LUZ,
  'fot-encuadre': ENCUADRE,
  'fot-exposicion': EXPOSICION,
  'fot-edicion': EDICION,
  'his-antiguo': EGIPCIA,
  'his-clasico': TEMPLO,
  'his-renacimiento': PIRAMIDAL,
  'his-sigloxix': IMPRESIONISTA,
  'his-vanguardias': CUBISTA,
}

/** Pasos ya hechos, en gris claro. */
const GRIS = '#b8bec6'

/**
 * Pinta la guía hasta el paso `hasta` (incluido): lo anterior en gris y el paso
 * actual con `tinta`, más grueso, para que se vea qué se añade.
 */
export function pintarGuia(ctx: CanvasRenderingContext2D, pasos: PasoGuia[], hasta: number, tinta: string) {
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  pasos.slice(0, hasta + 1).forEach((p, i) => {
    const actual = i === hasta
    ctx.strokeStyle = ctx.fillStyle = actual ? tinta : GRIS
    ctx.lineWidth = actual ? 7 : 5
    p(ctx)
  })
}

/** Toda la guía de un color, para la capa de referencia del lienzo. */
const pintarCompleta = (pasos: PasoGuia[]) => (ctx: CanvasRenderingContext2D) => {
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = ctx.fillStyle = '#3b6fd8'
  ctx.lineWidth = 5
  for (const p of pasos) p(ctx)
}

/**
 * Crea un dibujo nuevo para seguir la guía: abajo la capa «Guía» (la guía
 * entera, semitransparente) y arriba «Tu dibujo», vacía y activa al abrir.
 * Devuelve su id para abrirlo en el editor.
 */
export async function crearDibujoGuia(leccionId: string, nombre: string, nombresCapas: { guia: string; tuyo: string }): Promise<number> {
  const pasos = GUIAS_DIBUJO[leccionId] ?? []
  const ahora = new Date().toISOString()
  const capas: CapaDibujo[] = [
    { capaId: `guia-${Date.now()}`, nombre: nombresCapas.guia, visible: true, opacidad: 0.35, imagen: await lienzo(pintarCompleta(pasos)) },
    { capaId: `tuyo-${Date.now()}`, nombre: nombresCapas.tuyo, visible: true, opacidad: 1, imagen: await lienzo(() => {}) },
  ]
  // La composición aplanada (la que leen galería y export): la guía tenue sobre blanco.
  const imagen = await lienzo((ctx) => {
    ctx.globalAlpha = 0.35
    pintarCompleta(pasos)(ctx)
  }, '#ffffff')
  const dibujo: Omit<Dibujo, 'id'> = {
    nombre,
    imagen,
    miniatura: await miniaturaFoto(imagen),
    ancho: ANCHO,
    alto: ALTO,
    capas,
    capasEn: ahora,
    creadoEn: ahora,
    actualizadoEn: ahora,
  }
  return dibujosRepo.add(dibujo)
}

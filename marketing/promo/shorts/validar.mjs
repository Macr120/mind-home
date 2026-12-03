// Revisa los guiones de los shorts contra su entrada de la enciclopedia: ninguna cifra
// que se vea en pantalla puede faltar en la entrada, y toda imagen lleva su crédito.
//   node marketing/promo/shorts/validar.mjs [entrada…]
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
export const CONTENIDO = path.resolve(AQUI, '../../../contenido/enciclopedia')

/** Cifras de un texto, sin separadores de miles ni decimales («19 671,51» → «19671»). */
function cifras(texto) {
  const limpio = String(texto)
    .replace(/\{,\}/g, ',')
    .replace(/\\[,;: ]/g, '')
    .replace(/(\d)[   ](?=\d{3}\b)/g, '$1')
  return [...limpio.matchAll(/\d+(?:[.,]\d+)?/g)].map((m) => m[0].split(/[.,]/)[0])
}

/** Todas las cadenas de un objeto JSON. */
function textos(v, fuera = []) {
  if (typeof v === 'string' || typeof v === 'number') fuera.push(String(v))
  else if (Array.isArray(v)) v.forEach((x) => textos(x, fuera))
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => textos(x, fuera))
  return fuera
}

/** Lo que se ve en pantalla en una línea: titular, textos y cifras del visual. */
function visibles(linea) {
  const v = linea.visual ?? {}
  const fuera = [linea.titular ?? '', v.texto ?? '', v.sub ?? '', v.etiqueta ?? '']
  if (v.t === 'contador') fuera.push(String(v.hasta), v.desde ? String(v.desde) : '')
  if (v.t === 'linea') for (const h of v.hitos) fuera.push(String(h.a), h.texto ?? '')
  if (v.partes) for (const p of v.partes) fuera.push(p.t)
  return fuera.filter(Boolean)
}

/** Cifras visibles del guion que no aparecen en la entrada (como se escribieron en el guion). */
export function cifrasFuera(guion, entrada) {
  const validas = new Set(textos(entrada).flatMap(cifras))
  const fuera = []
  for (const l of guion.lineas)
    for (const t of visibles(l)) if (cifras(t).some((c) => !validas.has(c))) fuera.push(t)
  return fuera
}

/** Imágenes del guion sin autor y licencia en `meta.imagenes`. */
export function creditoFaltante(guion, meta) {
  const conCredito = new Set((meta.imagenes ?? []).filter((i) => i.autor && i.licencia).map((i) => i.archivo))
  return guion.lineas.filter((l) => l.visual?.t === 'imagen' && !conCredito.has(l.visual.archivo)).map((l) => l.visual.archivo)
}

/** Errores de un short (vacío = listo). */
export function revisar(id, idioma = 'es') {
  const guion = JSON.parse(readFileSync(path.join(AQUI, id, `${idioma}.json`), 'utf8'))
  const dir = path.join(CONTENIDO, guion.entrada)
  const entrada = JSON.parse(readFileSync(path.join(dir, `${idioma}.json`), 'utf8'))
  const meta = JSON.parse(readFileSync(path.join(dir, 'meta.json'), 'utf8'))
  const errores = [
    ...cifrasFuera(guion, entrada).map((t) => `cifra que no está en la entrada: «${t}»`),
    ...creditoFaltante(guion, meta).map((a) => `imagen sin crédito en meta.json: ${a}`),
  ]
  for (const l of guion.lineas) {
    if (l.visual?.t === 'imagen' && !existsSync(path.join(dir, 'img', l.visual.archivo))) errores.push(`no existe la imagen ${l.visual.archivo}`)
    const pose = path.join(AQUI, '..', 'public', 'shorts', 'personajes', guion.pilar, `${l.pose}.png`)
    if (!existsSync(pose)) errores.push(`falta la pose ${guion.pilar}/${l.pose} (corre poses.mjs)`)
  }
  if (guion.lineas.at(-1)?.visual?.t !== 'cierre') errores.push('la última línea debe ser el cierre')
  // La llamada a suscribirse va a la mitad (entre el 30 % y el 70 % de las líneas), no al final.
  const sus = guion.lineas.findIndex((l) => l.visual?.t === 'suscribete') / guion.lineas.length
  if (sus < 0.3 || sus > 0.7) errores.push('la línea de suscribirse debe ir a la mitad')
  if (guion.casa && !existsSync(path.join(AQUI, '../../../web/public/guias', guion.casa, 'fondo.webp'))) errores.push(`no hay fondo de la casa para «${guion.casa}»`)
  return errores
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(AQUI).filter((d) => existsSync(path.join(AQUI, d, 'es.json')))
  let total = 0
  for (const id of ids) {
    const errores = revisar(id)
    total += errores.length
    console.log(errores.length ? `✗ ${id}\n  ${errores.join('\n  ')}` : `✓ ${id}`)
  }
  process.exit(total ? 1 : 0)
}

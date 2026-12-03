// El índice completo de la enciclopedia (contenido/enciclopedia/indice.json): cada entrada
// planeada con su código fijo por posición «pilar.rama.entrada» (se muestra 8·1·11).
// Los números de pilar y rama se CONGELAN en el índice (orden de pilares.ts el día en que se
// congelaron); una entrada nueva toma el siguiente número libre de su rama y nada se renumera.
// Spec: docs/superpowers/specs/2026-12-02-indice-enciclopedia-design.md
//
//   node scripts/enciclopedia/indice.mjs --congelar            pilares y ramas nuevos (sin tocar los ya congelados)
//   node scripts/enciclopedia/indice.mjs --agregar <lista.json> entradas nuevas: { "<temaId>": [["id", "Título"], …] }
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const FORMATO = /^(\d{1,2})\.(\d)\.(\d{2})$/
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** De PILARES: a qué rama y pilar pertenece cada tema, y a qué pilar cada rama. */
export function arbolDe(PILARES) {
  const temas = new Map()
  const ramas = new Map()
  for (const p of PILARES)
    for (const r of p.ramas) {
      ramas.set(r.id, p.id)
      for (const t of r.temas) temas.set(t.id, { rama: r.id, pilar: p.id })
    }
  return { temas, ramas, pilares: PILARES.map((p) => p.id) }
}

/** Número de cada pilar y de cada rama dentro de su pilar, por su posición (1, 2, 3…). */
export function congelar(PILARES) {
  const pilares = {}
  const ramas = {}
  PILARES.forEach((p, i) => {
    pilares[p.id] = i + 1
    p.ramas.forEach((r, j) => (ramas[r.id] = { pilar: p.id, n: j + 1 }))
  })
  return { pilares, ramas }
}

/** Errores (bloquean) y avisos del índice contra el árbol y las entradas ya escritas. */
export function revisarIndice(indice, arbol, metas) {
  const errores = []
  const avisos = []
  for (const id of arbol.pilares) if (!indice.pilares[id]) errores.push(`pilar «${id}» sin número congelado (corre --congelar)`)
  for (const id of arbol.ramas.keys()) if (!indice.ramas[id]) errores.push(`rama «${id}» sin número congelado (corre --congelar)`)
  const codigos = new Set()
  const ids = new Set()
  for (const e of indice.entradas) {
    const m = FORMATO.exec(e.codigo ?? '')
    if (!m) {
      errores.push(`código mal formado «${e.codigo}» (${e.id})`)
      continue
    }
    if (codigos.has(e.codigo)) errores.push(`código repetido ${e.codigo}`)
    codigos.add(e.codigo)
    if (ids.has(e.id)) errores.push(`id repetido «${e.id}»`)
    ids.add(e.id)
    if (!ID.test(e.id ?? '')) errores.push(`id inválido «${e.id}»`)
    if (!e.titulo?.trim()) errores.push(`${e.codigo} sin título`)
    const t = arbol.temas.get(e.tema)
    if (!t) {
      errores.push(`${e.codigo}: el tema «${e.tema}» no existe en pilares.ts`)
      continue
    }
    const rama = indice.ramas[t.rama]
    if (!rama || Number(m[1]) !== indice.pilares[t.pilar] || Number(m[2]) !== rama.n)
      errores.push(`${e.codigo}: el tema «${e.tema}» es de la rama ${indice.pilares[t.pilar]}.${rama?.n} (${t.rama})`)
  }
  const porId = new Map(indice.entradas.map((e) => [e.id, e]))
  const pilaresConLista = new Set(indice.entradas.map((e) => arbol.temas.get(e.tema)?.pilar))
  for (const m of metas) {
    const e = porId.get(m.id)
    if (e) {
      if (m.codigo !== e.codigo) errores.push(`«${m.id}»: meta.codigo ${m.codigo ?? '(vacío)'} y el índice dice ${e.codigo}`)
      if (m.temaId !== e.tema) errores.push(`«${m.id}»: meta.temaId ${m.temaId} y el índice dice ${e.tema}`)
    } else if (pilaresConLista.has(arbol.temas.get(m.temaId)?.pilar)) errores.push(`«${m.id}» está escrita pero no en el índice`)
    else avisos.push(`«${m.id}» aún sin código: su pilar no tiene lista en el índice`)
  }
  return { errores, avisos }
}

/** El siguiente código libre de una rama («8.1.12»). */
export function siguienteCodigo(indice, ramaId) {
  const r = indice.ramas[ramaId]
  if (!r) throw new Error(`rama «${ramaId}» sin número congelado`)
  const prefijo = `${indice.pilares[r.pilar]}.${r.n}.`
  const usados = indice.entradas.filter((e) => e.codigo.startsWith(prefijo)).map((e) => Number(e.codigo.slice(prefijo.length)))
  const n = Math.max(0, ...usados) + 1
  if (n > 99) throw new Error(`la rama ${ramaId} ya tiene 99 entradas`)
  return prefijo + String(n).padStart(2, '0')
}

/** Agrega entradas nuevas con su código; dentro de cada rama, en el orden de sus temas en el árbol. */
export function agregar(indice, arbol, lista) {
  const resultado = { ...indice, entradas: [...indice.entradas] }
  const orden = [...arbol.temas.keys()]
  for (const tema of Object.keys(lista).sort((a, b) => orden.indexOf(a) - orden.indexOf(b))) {
    const t = arbol.temas.get(tema)
    if (!t) throw new Error(`el tema «${tema}» no existe en pilares.ts`)
    for (const [id, titulo] of lista[tema]) resultado.entradas.push({ codigo: siguienteCodigo(resultado, t.rama), id, tema, titulo })
  }
  return resultado
}

// ── CLI ──────────────────────────────────────────────────────────────────────
const AQUI = path.dirname(fileURLToPath(import.meta.url))
export const RUTA_INDICE = path.resolve(AQUI, '../../contenido/enciclopedia/indice.json')

export async function cargarArbol() {
  const { PILARES } = await import('../../src/rooms/biblioteca/pilares.ts')
  return { PILARES, arbol: arbolDe(PILARES) }
}

export function leerIndice() {
  return existsSync(RUTA_INDICE) ? JSON.parse(readFileSync(RUTA_INDICE, 'utf8')) : { version: 1, pilares: {}, ramas: {}, entradas: [] }
}

const guardar = (indice) => writeFileSync(RUTA_INDICE, JSON.stringify(indice, null, 2) + '\n')

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { PILARES, arbol } = await cargarArbol()
  let indice = leerIndice()
  const args = process.argv.slice(2)
  if (args[0] === '--congelar') {
    // Solo agrega lo que falte: un número ya congelado no se toca aunque pilares.ts cambie de orden.
    const c = congelar(PILARES)
    for (const [id, n] of Object.entries(c.pilares)) indice.pilares[id] ??= n
    for (const [id, r] of Object.entries(c.ramas)) {
      if (indice.ramas[id]) continue
      // Rama nueva: el siguiente número libre de su pilar.
      const usados = Object.values(indice.ramas).filter((x) => x.pilar === r.pilar).map((x) => x.n)
      indice.ramas[id] = { pilar: r.pilar, n: usados.length ? Math.max(...usados) + 1 : r.n }
    }
    guardar(indice)
    console.log(`✓ ${Object.keys(indice.pilares).length} pilares y ${Object.keys(indice.ramas).length} ramas congelados`)
  } else if (args[0] === '--agregar' && args[1]) {
    indice = agregar(indice, arbol, JSON.parse(readFileSync(args[1], 'utf8')))
    const { errores } = revisarIndice(indice, arbol, [])
    if (errores.length) throw new Error(errores.join('\n'))
    guardar(indice)
    console.log(`✓ ${indice.entradas.length} entradas en el índice`)
  } else console.log('uso: indice.mjs --congelar | --agregar <lista.json>')
}

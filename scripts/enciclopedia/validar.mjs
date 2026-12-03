/**
 * Valida las entradas de fábrica de `contenido/enciclopedia/` (spec §5.4).
 *
 *   node scripts/enciclopedia/validar.mjs [ids…]
 *
 * Sale con código 1 si alguna entrada tiene errores. `publicar.mjs` lo llama
 * antes de escribir nada.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { compile } from 'mathjs'
import { enlacesDe } from '../../src/core/enciclopedia/enlaces.ts'
import { AVISOS, BLOQUES, GANCHOS, IDIOMAS, LICENCIA_LIBRE, PARTES_OBLIGATORIAS, PARTES_OPCIONALES, citasDe } from './esquema.mjs'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
export const DIR_CONTENIDO = path.join(RAIZ, 'contenido', 'enciclopedia')

function leerJson(archivo, errores, etiqueta) {
  try {
    return JSON.parse(readFileSync(archivo, 'utf8'))
  } catch (e) {
    errores.push(`${etiqueta}: no se pudo leer (${e.message})`)
    return null
  }
}

/** Todos los textos visibles de una parte, para buscar citas. */
function textosDeParte(parte) {
  const salida = [parte.enunciado ?? '', ...(parte.pasos ?? []).map((x) => x.texto ?? '')]
  for (const b of parte.bloques ?? []) {
    if (b.t === 'p' || b.t === 'nota') salida.push(b.texto)
    else if (b.t === 'lista') salida.push(...b.items)
    else if (b.t === 'pasos') salida.push(...b.items.map((x) => x.texto))
    else if (b.t === 'tabla') salida.push(...b.cabecera, ...b.filas.flat())
    else if (b.t === 'linea') salida.push(...b.fechas.map((x) => x.t))
    else if (b.t === 'imagen') salida.push(b.pie ?? '')
    else if (b.t === 'grafica') salida.push(b.pie ?? '')
  }
  return salida
}

const MUESTRAS_GRAFICA = 60

/**
 * Valida una gráfica (Anexo A) y devuelve su «firma»: lo que no se traduce
 * (fórmulas, rangos, parámetros, puntos) y debe ser igual en todos los idiomas.
 */
function validarGrafica(g, err) {
  const num = (v) => typeof v === 'number' && Number.isFinite(v)
  if (g.tipo === 'funcion') {
    const params = g.parametros ?? []
    if (!g.x?.var || !num(g.x.desde) || !num(g.x.hasta) || g.x.desde >= g.x.hasta) err('gráfica: el eje x necesita var y desde < hasta')
    if (!Array.isArray(g.series) || g.series.length < 1 || g.series.length > 3) err('gráfica: de 1 a 3 series')
    for (const p of params) {
      if (!p.var || !num(p.min) || !num(p.max) || !num(p.paso) || p.paso <= 0 || p.min >= p.max)
        err(`gráfica: el parámetro «${p.var}» necesita min < max y paso > 0`)
      else if (!num(p.valor) || p.valor < p.min || p.valor > p.max) err(`gráfica: el valor de «${p.var}» está fuera de su rango`)
    }
    // Cada fórmula se evalúa en todo el rango con los parámetros en sus extremos y en su valor.
    const escenarios = ['min', 'valor', 'max'].map((k) => Object.fromEntries(params.map((p) => [p.var, p[k]])))
    for (const serie of g.series ?? []) {
      let f
      try {
        f = compile(serie.expr)
      } catch {
        err(`gráfica: la fórmula «${serie.expr}» no se puede leer`)
        continue
      }
      let bien = true
      for (const scope of escenarios)
        for (let i = 0; i <= MUESTRAS_GRAFICA && bien; i++) {
          const x = g.x.desde + ((g.x.hasta - g.x.desde) * i) / MUESTRAS_GRAFICA
          try {
            const y = f.evaluate({ ...scope, [g.x.var]: x })
            if (typeof y !== 'number' || !Number.isFinite(y)) bien = false
          } catch {
            bien = false
          }
        }
      if (!bien) err(`gráfica: la fórmula «${serie.expr}» no da valores finitos en todo el rango`)
    }
    return JSON.stringify(['funcion', g.x?.var, g.x?.desde, g.x?.hasta, (g.series ?? []).map((x) => x.expr),
      params.map((p) => [p.var, p.min, p.max, p.paso, p.valor, p.formato ?? ''])])
  }
  if (g.tipo === 'datos') {
    if (!['barras', 'lineas'].includes(g.forma)) err('gráfica: forma debe ser barras o lineas')
    const series = Array.isArray(g.series) ? g.series : []
    if (!series.length) err('gráfica: necesita al menos una serie')
    for (const s of series)
      if (!Array.isArray(s.puntos) || !s.puntos.length || !s.puntos.every((p) => Array.isArray(p) && p.length === 2 && p.every(num)))
        err(`gráfica: la serie «${s.nombre}» necesita puntos [x, y] numéricos`)
    return JSON.stringify(['datos', g.forma, series.map((s) => s.puntos)])
  }
  err(`gráfica: tipo «${g.tipo}» desconocido`)
  return ''
}

/** Valida un `<idioma>.json` y devuelve su «forma» para compararla con el español. */
function validarTexto(texto, meta, etiqueta, errores) {
  const err = (m) => errores.push(`${etiqueta}: ${m}`)
  if (!texto.titulo?.trim()) err('falta titulo')
  if (!texto.esencial?.trim()) err('falta esencial')

  const permitidas = new Set([...(PARTES_OBLIGATORIAS[meta.plantilla] ?? []), ...(PARTES_OPCIONALES[meta.plantilla] ?? [])])
  const tipos = (texto.partes ?? []).map((p) => p.tipo)
  for (const t of tipos) if (!permitidas.has(t)) err(`parte «${t}» no existe en la plantilla ${meta.plantilla}`)
  for (const t of PARTES_OBLIGATORIAS[meta.plantilla] ?? []) if (!tipos.includes(t)) err(`falta la parte obligatoria «${t}»`)
  if (meta.plantilla === 'procedimiento' && meta.aviso && !tipos.includes('seguridad'))
    err('un procedimiento con aviso necesita la parte «seguridad»')

  const fuentes = new Set((meta.fuentes ?? []).map((f) => f.id))
  const imagenes = new Set((meta.imagenes ?? []).map((i) => i.archivo))
  const citas = new Set()
  const graficas = []
  for (const parte of texto.partes ?? []) {
    for (const b of parte.bloques ?? []) {
      if (!BLOQUES.includes(b.t)) err(`bloque desconocido «${b.t}» en «${parte.tipo}»`)
      if (b.t === 'imagen' && !imagenes.has(b.archivo)) err(`imagen «${b.archivo}» no declarada en meta.imagenes`)
      if (b.t === 'imagen' && !b.alt?.trim()) err(`imagen «${b.archivo}» sin texto alternativo (alt)`)
      if (b.t === 'grafica') graficas.push(validarGrafica(b, err))
    }
    for (const c of textosDeParte(parte).flatMap(citasDe)) citas.add(c)
  }
  for (const c of citasDe(texto.esencial ?? '')) citas.add(c)
  for (const c of citas) if (!fuentes.has(c)) err(`cita [${c}] sin fuente en meta.fuentes`)

  const preguntas = texto.comprueba ?? []
  if (preguntas.length < 3 || preguntas.length > 5) err(`comprueba debe tener de 3 a 5 preguntas (tiene ${preguntas.length})`)
  preguntas.forEach((q, i) => {
    if (!q.p?.trim() || !Array.isArray(q.o) || q.o.length < 2) err(`comprueba[${i}] incompleta`)
    else if (!Number.isInteger(q.c) || q.c < 0 || q.c >= q.o.length) err(`comprueba[${i}]: la correcta (c) está fuera de rango`)
  })
  for (const g of texto.ganchos ?? []) if (!GANCHOS.includes(g.tipo)) err(`gancho de tipo desconocido «${g.tipo}»`)

  return { tipos: tipos.join(','), preguntas: preguntas.length, citas: [...citas].sort().join(','), graficas: graficas.join('|') }
}

/**
 * Valida la carpeta de una entrada. `ids` son todas las entradas existentes
 * (para `relacionadas`) y `temas` los ids válidos de `pilares.ts`.
 * Devuelve los errores en español; vacío = válida.
 */
/** Enlaces `[[id]]` de un texto: cada destino existe en el índice numerado y no es la propia entrada. */
export function erroresDeEnlaces(id, texto, idsIndice) {
  const errores = []
  for (const destino of enlacesDe(texto)) {
    if (destino === id) errores.push('se enlaza a sí misma')
    else if (!idsIndice.has(destino)) errores.push(`enlace a «${destino}», que no está en el índice`)
  }
  return errores
}

export function validarEntrada(dir, ids, temas, idsIndice) {
  const errores = []
  const id = path.basename(dir)
  const meta = leerJson(path.join(dir, 'meta.json'), errores, `${id}/meta.json`)
  if (!meta) return errores
  const err = (m) => errores.push(`${id}/meta.json: ${m}`)

  if (meta.id !== id) err(`id «${meta.id}» distinto del nombre de la carpeta`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) err('el id debe ir en minúsculas con guiones')
  if (!temas.has(meta.temaId)) err(`temaId «${meta.temaId}» no existe en pilares.ts`)
  if (!PARTES_OBLIGATORIAS[meta.plantilla]) err(`plantilla «${meta.plantilla}» desconocida`)
  if (meta.aviso !== undefined && !AVISOS.includes(meta.aviso)) err(`aviso «${meta.aviso}» desconocido`)
  if (!Number.isInteger(meta.version) || meta.version < 1) err('version debe ser un entero ≥ 1')
  for (const r of meta.relacionadas ?? []) if (!ids.has(r)) err(`relacionada «${r}» no existe`)
  for (const c of meta.cuartos ?? []) if (!c.plantillaId) err('cada cuarto necesita plantillaId')
  const idsFuente = (meta.fuentes ?? []).map((f) => f.id)
  if (new Set(idsFuente).size !== idsFuente.length) err('fuentes con id repetido')
  for (const img of meta.imagenes ?? []) {
    if (!existsSync(path.join(dir, 'img', img.archivo))) err(`falta el archivo img/${img.archivo}`)
    if (!LICENCIA_LIBRE.test(img.licencia ?? '')) err(`imagen ${img.archivo}: licencia «${img.licencia}» no admitida (PD, CC0 1.0, CC BY x.y, CC BY-SA x.y)`)
    if (!img.autor?.trim()) err(`imagen ${img.archivo}: falta autor`)
    if (!/^https:\/\//.test(img.fuente ?? '')) err(`imagen ${img.archivo}: falta la fuente (URL de la página original)`)
  }
  if (!PARTES_OBLIGATORIAS[meta.plantilla]) return errores

  if (!existsSync(path.join(dir, 'es.json'))) {
    errores.push(`${id}: falta es.json (el español es obligatorio)`)
    return errores
  }
  const formas = {}
  for (const idioma of IDIOMAS) {
    const archivo = path.join(dir, `${idioma}.json`)
    if (!existsSync(archivo)) continue
    const etiqueta = `${id}/${idioma}.json`
    const texto = leerJson(archivo, errores, etiqueta)
    if (texto) formas[idioma] = validarTexto(texto, meta, etiqueta, errores)
    if (texto && idsIndice) for (const e of erroresDeEnlaces(id, texto, idsIndice)) errores.push(`${etiqueta}: ${e}`)
  }
  const es = formas.es
  for (const [idioma, forma] of Object.entries(formas)) {
    if (!es || idioma === 'es') continue
    const etiqueta = `${id}/${idioma}.json`
    if (forma.tipos !== es.tipos) errores.push(`${etiqueta}: sus partes no coinciden con es.json`)
    if (forma.preguntas !== es.preguntas) errores.push(`${etiqueta}: distinto número de preguntas que es.json`)
    if (forma.citas !== es.citas) errores.push(`${etiqueta}: sus citas no coinciden con es.json`)
    if (forma.graficas !== es.graficas) errores.push(`${etiqueta}: sus gráficas (fórmulas, rangos o datos) no coinciden con es.json`)
  }
  return errores
}

/** Ids válidos del índice (pilares, ramas y temas), leídos de `pilares.ts`. */
export async function temasDelIndice() {
  const { PILARES } = await import(pathToFileURL(path.join(RAIZ, 'src', 'rooms', 'biblioteca', 'pilares.ts')).href)
  const ids = new Set()
  for (const p of PILARES) {
    ids.add(p.id)
    for (const r of p.ramas) {
      ids.add(r.id)
      for (const t of r.temas) ids.add(t.id)
    }
  }
  return ids
}

/** Las carpetas de entrada que hay en `contenido/enciclopedia/`. */
export function idsDeContenido(raiz = DIR_CONTENIDO) {
  if (!existsSync(raiz)) return []
  return readdirSync(raiz, { withFileTypes: true })
    // Solo las carpetas de entrada (las que traen meta.json): `listas/` guarda las listas del índice.
    .filter((d) => d.isDirectory() && existsSync(path.join(raiz, d.name, 'meta.json')))
    .map((d) => d.name)
}

/** Valida las entradas pedidas (o todas) y devuelve todos los errores. */
export async function validarTodo(pedidas = [], raiz = DIR_CONTENIDO) {
  const ids = new Set(idsDeContenido(raiz))
  const temas = await temasDelIndice()
  // Ids del índice numerado: destinos válidos de los enlaces `[[id]]` (sin índice, no se revisan).
  const rutaIndice = path.join(raiz, 'indice.json')
  // También valen las entradas ya escritas cuyo pilar aún no tiene lista en el índice.
  const idsIndice = existsSync(rutaIndice) ? new Set([...JSON.parse(readFileSync(rutaIndice, 'utf8')).entradas.map((e) => e.id), ...ids]) : null
  const lista = pedidas.length ? pedidas : [...ids]
  const errores = []
  for (const id of lista) {
    if (!ids.has(id)) errores.push(`${id}: no existe en contenido/enciclopedia`)
    else errores.push(...validarEntrada(path.join(raiz, id), ids, temas, idsIndice))
  }
  return { errores, revisadas: lista.length }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { errores, revisadas } = await validarTodo(process.argv.slice(2))
  // El índice numerado (indice.json) contra pilares.ts y los códigos de las entradas escritas.
  const { cargarArbol, leerIndice, revisarIndice } = await import('./indice.mjs')
  const { arbol } = await cargarArbol()
  const metas = idsDeContenido().map((id) => JSON.parse(readFileSync(path.join(DIR_CONTENIDO, id, 'meta.json'), 'utf8')))
  const indice = leerIndice()
  const r = revisarIndice(indice, arbol, metas)
  errores.push(...r.errores.map((e) => `índice: ${e}`))
  for (const e of errores) console.error(`✖ ${e}`)
  for (const a of r.avisos) console.warn(`· índice: ${a}`)
  console.log(`${revisadas} entradas revisadas, ${indice.entradas.length} en el índice, ${errores.length} errores`)
  process.exit(errores.length ? 1 : 0)
}

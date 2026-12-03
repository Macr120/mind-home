// Pruebas del validador de entradas de fábrica (`npm run enciclopedia:test`).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { validarEntrada } from '../validar.mjs'

const TEMAS = new Set(['eco-inversion', 'tec-vehiculos'])

const metaBase = () => ({
  id: 'prueba',
  temaId: 'eco-inversion',
  plantilla: 'concepto',
  cuartos: [{ plantillaId: 'despacho' }],
  relacionadas: [],
  fuentes: [{ id: 'f1', titulo: 'Fuente', url: 'https://ejemplo.org' }],
  imagenes: [],
  revisada: '2026-12-01',
  version: 1,
})

const preguntas = (n) =>
  Array.from({ length: n }, (_, i) => ({ p: `P${i}`, o: ['a', 'b', 'c'], c: 1, x: 'porque' }))

const textoBase = () => ({
  titulo: 'Prueba',
  esencial: 'Lo esencial.',
  partes: [
    { tipo: 'queEs', bloques: [{ t: 'p', texto: 'Definición con dato [f1].' }] },
    { tipo: 'comoFunciona', bloques: [{ t: 'lista', items: ['uno', 'dos'] }] },
    { tipo: 'porQueImporta', bloques: [{ t: 'p', texto: 'Importa.' }] },
  ],
  hazloAqui: { boton: 'Hazlo', texto: 'Texto' },
  comprueba: preguntas(3),
  ganchos: [{ tipo: 'dato', texto: 'gancho' }],
})

/** Escribe una entrada en una carpeta temporal y la valida. */
function validar({ meta = metaBase(), es = textoBase(), en, sinEs = false, ids = ['prueba'] } = {}) {
  const raiz = mkdtempSync(path.join(tmpdir(), 'enc-'))
  const dir = path.join(raiz, meta.id)
  mkdirSync(dir)
  writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta))
  if (!sinEs) writeFileSync(path.join(dir, 'es.json'), JSON.stringify(es))
  if (en) writeFileSync(path.join(dir, 'en.json'), JSON.stringify(en))
  return validarEntrada(dir, new Set(ids), TEMAS)
}

const contiene = (errores, trozo) =>
  assert.ok(errores.some((e) => e.includes(trozo)), `se esperaba un error con «${trozo}»: ${JSON.stringify(errores)}`)

test('aceptaEntradaValida', () => {
  assert.deepEqual(validar({ en: textoBase() }), [])
})

test('rechazaTemaInexistente', () => {
  contiene(validar({ meta: { ...metaBase(), temaId: 'zz-nada' } }), 'temaId')
})

test('rechazaParteObligatoriaFaltante', () => {
  const es = textoBase()
  es.partes = es.partes.filter((p) => p.tipo !== 'comoFunciona')
  contiene(validar({ es }), 'comoFunciona')
})

test('exigeSeguridadSiHayAviso', () => {
  const meta = { ...metaBase(), temaId: 'tec-vehiculos', plantilla: 'procedimiento', aviso: 'electricidad' }
  const es = textoBase()
  es.partes = ['queLogras', 'queNecesitas', 'pasos', 'errores'].map((tipo) => ({ tipo, bloques: [{ t: 'p', texto: 'x' }] }))
  contiene(validar({ meta, es }), 'seguridad')
})

test('rechazaCitaSinFuente', () => {
  const es = textoBase()
  es.partes[0].bloques[0].texto = 'Dato sin respaldo [f9].'
  contiene(validar({ es }), 'f9')
})

test('rechazaCompruebaCorta', () => {
  contiene(validar({ es: { ...textoBase(), comprueba: preguntas(2) } }), 'comprueba')
})

test('rechazaCorrectaFueraDeRango', () => {
  const es = textoBase()
  es.comprueba[0].c = 3
  contiene(validar({ es }), 'comprueba')
})

test('rechazaRelacionadaInexistente', () => {
  contiene(validar({ meta: { ...metaBase(), relacionadas: ['no-existe'] } }), 'no-existe')
})

test('rechazaBloqueDesconocido', () => {
  const es = textoBase()
  es.partes[0].bloques.push({ t: 'video', url: 'x' })
  contiene(validar({ es }), 'video')
})

test('rechazaIdiomaConFormaDistinta', () => {
  const en = textoBase()
  en.comprueba = preguntas(4)
  contiene(validar({ en }), 'en.json')
})

test('rechazaImagenNoDeclarada', () => {
  const es = textoBase()
  es.partes[0].bloques.push({ t: 'imagen', archivo: 'nada.png' })
  contiene(validar({ es }), 'nada.png')
})

test('exigeEspanol', () => {
  contiene(validar({ sinEs: true }), 'es.json')
})

// ----- Anexo A: imágenes libres y gráficas -----

/** Entrada válida con una imagen declarada (archivo real en img/). */
function validarConImagen({ meta, alt = 'Texto alternativo' } = {}) {
  const raiz = mkdtempSync(path.join(tmpdir(), 'enc-'))
  const dir = path.join(raiz, 'prueba')
  mkdirSync(path.join(dir, 'img'), { recursive: true })
  writeFileSync(path.join(dir, 'img', 'foto.jpg'), 'x')
  const m = meta ?? { ...metaBase(), imagenes: [{ archivo: 'foto.jpg', autor: 'Ana', licencia: 'CC BY-SA 4.0', fuente: 'https://commons.wikimedia.org/wiki/File:Foto.jpg' }] }
  const es = textoBase()
  es.partes[0].bloques.push({ t: 'imagen', archivo: 'foto.jpg', alt })
  writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(m))
  writeFileSync(path.join(dir, 'es.json'), JSON.stringify(es))
  return validarEntrada(dir, new Set(['prueba']), TEMAS)
}

test('aceptaImagenLibreConCredito', () => {
  assert.deepEqual(validarConImagen(), [])
})

test('rechazaLicenciaNoLibre', () => {
  const meta = { ...metaBase(), imagenes: [{ archivo: 'foto.jpg', autor: 'Ana', licencia: 'Todos los derechos reservados', fuente: 'https://x.org' }] }
  contiene(validarConImagen({ meta }), 'licencia')
})

test('exigeAltYFuente', () => {
  contiene(validarConImagen({ alt: '' }), 'alt')
  const meta = { ...metaBase(), imagenes: [{ archivo: 'foto.jpg', autor: 'Ana', licencia: 'PD' }] }
  contiene(validarConImagen({ meta }), 'fuente')
})

const grafica = () => ({
  t: 'grafica',
  tipo: 'funcion',
  x: { var: 'n', nombre: 'Años', desde: 0, hasta: 40 },
  y: { nombre: 'Capital' },
  series: [{ expr: 'C*(1+r)^n', nombre: 'Compuesto' }],
  parametros: [
    { var: 'r', nombre: 'Tasa', min: 0, max: 0.15, paso: 0.005, valor: 0.07, formato: '%' },
    { var: 'C', nombre: 'Capital inicial', min: 1000, max: 100000, paso: 1000, valor: 10000 },
  ],
})

const conGrafica = (g, gEn) => {
  const es = textoBase()
  es.partes[1].bloques.push(g)
  if (!gEn) return validar({ es })
  const en = textoBase()
  en.partes[1].bloques.push(gEn)
  return validar({ es, en })
}

test('aceptaGraficaValida', () => {
  assert.deepEqual(conGrafica(grafica()), [])
})

test('rechazaFormulaInvalida', () => {
  contiene(conGrafica({ ...grafica(), series: [{ expr: 'C*(1+', nombre: 'Rota' }] }), 'fórmula')
  contiene(conGrafica({ ...grafica(), series: [{ expr: 'C/(r-r)', nombre: 'Infinita' }] }), 'fórmula')
})

test('rechazaValorFueraDeRango', () => {
  const g = grafica()
  g.parametros[0].valor = 0.5
  contiene(conGrafica(g), 'valor')
})

test('rechazaGraficaDistintaEntreIdiomas', () => {
  const en = grafica()
  en.series = [{ expr: 'C*(1+r*n)', nombre: 'Compound' }]
  contiene(conGrafica(grafica(), en), 'en.json')
})

test('aceptaGraficaDeDatos', () => {
  const g = { t: 'grafica', tipo: 'datos', forma: 'barras', x: { nombre: 'Año' }, y: { nombre: 'Valor' }, series: [{ nombre: 'Serie', puntos: [[2020, 1], [2021, 2]] }], pie: 'Fuente [f1]' }
  assert.deepEqual(conGrafica(g), [])
})

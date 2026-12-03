// Pruebas de la lógica pura del cliente (`src/core/enciclopedia/puro.ts`; Node quita los tipos).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  colgarFabrica,
  indiceCaducado,
  debeGuardarProgreso,
  estadoEntrada,
  fusionarIndices,
  idiomasDeCaida,
  porcentajeComprobadas,
  urlEntrada,
  urlIndice,
} from '../../../src/core/enciclopedia/puro.ts'

const fila = (id, titulo = id) => ({ id, temaId: 'eco-inversion', plantilla: 'concepto', titulo, esencial: '', version: 1 })

test('idiomasDeCaida', () => {
  assert.deepEqual(idiomasDeCaida('ja'), ['ja', 'en', 'es'])
  assert.deepEqual(idiomasDeCaida('en'), ['en', 'es'])
  assert.deepEqual(idiomasDeCaida('es'), ['es'])
})

test('urlEntrada', () => {
  assert.equal(urlEntrada('https://m/enc', 'es', 'a', 1), 'https://m/enc/es/a.v1.json')
  assert.notEqual(urlEntrada('https://m/enc', 'es', 'a', 1), urlEntrada('https://m/enc', 'es', 'a', 2))
  assert.equal(urlIndice('https://m/enc', 'fr'), 'https://m/enc/indice.fr.json')
})

test('fusionarIndices', () => {
  const r = fusionarIndices({ es: [fila('a', 'A-es'), fila('b')], en: [fila('a', 'A-en')] }, 'ja')
  assert.deepEqual(
    r.map((x) => [x.id, x.idiomaReal, x.titulo]),
    [
      ['a', 'en', 'A-en'],
      ['b', 'es', 'b'],
    ],
  )
})

test('colgarFabrica', () => {
  const porId = new Map([
    ['economia', { pilarId: 'economia' }],
    ['eco-inversion', { pilarId: 'economia' }],
  ])
  const pilarDeTema = (t) => ({ 'eco-inversion': 'economia', 'eco-credito': 'economia', 'hum-moderna': 'humanidades' })[t]
  const filas = [
    { ...fila('vivo'), temaId: 'eco-inversion' },
    { ...fila('temaBorrado'), temaId: 'eco-credito' },
    { ...fila('campoBorrado'), temaId: 'hum-moderna' },
  ]
  const r = colgarFabrica(porId, filas, pilarDeTema)
  assert.deepEqual(r.get('eco-inversion')?.map((f) => f.id), ['vivo'])
  assert.deepEqual(r.get('economia')?.map((f) => f.id), ['temaBorrado'])
  assert.deepEqual(r.get('general')?.map((f) => f.id), ['campoBorrado'])
})

test('indiceVacioSinRed', () => {
  assert.deepEqual(fusionarIndices({}, 'es'), [])
})

test('debeGuardarProgreso', () => {
  assert.equal(debeGuardarProgreso(false, false), false)
  assert.equal(debeGuardarProgreso(true, false), true)
  assert.equal(debeGuardarProgreso(false, true), true)
})

test('estadoEntrada', () => {
  const dominada = (caja) => caja >= 5
  assert.equal(estadoEntrada(undefined, dominada), 'nueva')
  assert.equal(estadoEntrada({ caja: 0, vistaEn: '2026-12-01' }, dominada), 'vista')
  assert.equal(estadoEntrada({ caja: 1, completadaEn: '2026-12-01' }, dominada), 'comprobada')
  assert.equal(estadoEntrada({ caja: 5, completadaEn: '2026-12-01' }, dominada), 'dominada')
  assert.equal(estadoEntrada({ caja: 0, practicadaEn: '2026-12-01' }, dominada), 'vista', 'practicar también cuenta como haberla visto')
})

test('porcentajeComprobadas', () => {
  const estados = new Map([['a', 'comprobada'], ['b', 'dominada'], ['c', 'vista']])
  assert.equal(porcentajeComprobadas(['a', 'b', 'c', 'd'], estados), 50)
  assert.equal(porcentajeComprobadas([], estados), 0)
})

test('indiceCaducado', () => {
  const t = 1_000_000
  assert.equal(indiceCaducado({ t, vacio: false }, t + 60_000), false, 'reciente y con filas: se reutiliza')
  assert.equal(indiceCaducado({ t, vacio: false }, t + 5 * 60_000 + 1), true, 'más de 5 minutos: se vuelve a pedir')
  assert.equal(indiceCaducado({ t, vacio: true }, t + 1), true, 'vacío (sin red al pedirlo): se vuelve a pedir')
})

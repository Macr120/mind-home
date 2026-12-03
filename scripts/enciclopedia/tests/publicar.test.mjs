// Pruebas del publicador (`npm run enciclopedia:test`): qué archivos genera y qué llevan.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { construirSalida } from '../publicar.mjs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const salida = await construirSalida()

test('generaEntradasVersionadasPorIdioma', () => {
  assert.ok(salida.has('es/interes-compuesto.v1.json'))
  assert.ok(salida.has('en/interes-compuesto.v1.json'))
  assert.ok(!salida.has('pt/cambiar-llanta.v1.json'), 'no publica idiomas sin traducir')
})

test('indiceLigeroSinGanchos', () => {
  const indice = JSON.parse(salida.get('indice.es.json'))
  assert.ok(['cambiar-llanta', 'interes-compuesto', 'revolucion-francesa'].every((id) => indice.some((f) => f.id === id)))
  const fila = indice.find((f) => f.id === 'interes-compuesto')
  assert.deepEqual(Object.keys(fila).sort(), ['cuarto', 'esencial', 'id', 'plantilla', 'temaId', 'titulo', 'version'])
  assert.equal(fila.cuarto.plantillaId, 'despacho')
  assert.ok(!('ganchos' in fila))
})

test('entradaFusionadaConservaGanchosYMeta', () => {
  const e = JSON.parse(salida.get('es/interes-compuesto.v1.json'))
  assert.equal(e.idioma, 'es')
  assert.equal(e.temaId, 'eco-inversion')
  assert.ok(e.ganchos.length > 0)
  assert.ok(e.fuentes.length > 0)
})

test('sinCuartoNoLlevaCuartoEnElIndice', () => {
  const fila = JSON.parse(salida.get('indice.es.json')).find((f) => f.id === 'revolucion-francesa')
  assert.ok(!('cuarto' in fila))
})

test('salidaPermitida', async () => {
  const { salidaPermitida } = await import('../publicar.mjs')
  const raiz = path.resolve('C:/repo')
  assert.equal(salidaPermitida(path.join(raiz, '.enciclopedia-dev'), raiz), true)
  assert.equal(salidaPermitida(path.join(raiz, 'public'), raiz), false)
  assert.equal(salidaPermitida(path.join(raiz, 'src'), raiz), false)
  assert.equal(salidaPermitida(raiz, raiz), false)
  assert.equal(salidaPermitida(path.join(tmpdir(), 'enc-prueba'), raiz), true)
})

test('grafoConTodoElIndiceYPosiciones', () => {
  const g = JSON.parse(salida.get('grafo.json'))
  assert.ok(g.nodos.length >= 159, 'todas las entradas del índice')
  const escritas = g.nodos.filter((n) => n.escrita).map((n) => n.id)
  assert.equal(escritas.length, JSON.parse(salida.get('indice.es.json')).length, 'escrita = publicada en español')
  for (const id of ['cambiar-llanta', 'interes-compuesto', 'revolucion-francesa']) assert.ok(escritas.includes(id), id)
  assert.equal(g.nodos.find((n) => n.id === 'interes-compuesto').codigo, '8.1.11')
  assert.ok(g.temas.length >= 196)
  for (const n of g.nodos) assert.ok(g.posiciones[n.id], `posición de ${n.id}`)
  for (const t of g.temas) assert.ok(g.posiciones[`tema:${t.id}`], `posición del tema ${t.id}`)
})

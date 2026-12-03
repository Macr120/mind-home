// Entradas del usuario unidas a la enciclopedia de fábrica (src/core/enciclopedia/mias.ts).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  anclaFabrica,
  candidatasDestilado,
  coincideBusqueda,
  colocarMias,
  destinoBiblioteca,
  fusionarUnidas,
  sinEnlaces,
  unidasDe,
} from '../../../src/core/enciclopedia/mias.ts'

const V = new Set(['interes-compuesto', 'inflacion', 'tarjeta-de-credito'])

test('unidasDe junta deFabrica, enlazaA y [[id]] sin repetir y filtra inválidos', () => {
  assert.deepEqual(
    unidasDe(
      {
        deFabrica: 'inflacion',
        enlazaA: ['interes-compuesto', 'inventado'],
        resumen: 'Ver [[tarjeta-de-credito|la tarjeta]] y [[falso]].',
        puntosClave: ['[[inflacion]]'],
      },
      V,
    ),
    ['inflacion', 'interes-compuesto', 'tarjeta-de-credito'],
  )
})

test('fusionarUnidas: lo quitado a mano no vuelve, tampoco deEntrada', () => {
  assert.deepEqual(
    fusionarUnidas(
      ['inflacion', 'interes-compuesto', 'x'],
      { enlazaA: ['tarjeta-de-credito'], enlazaQuitadas: ['inflacion', 'interes-compuesto'] },
      'interes-compuesto',
      V,
    ),
    ['tarjeta-de-credito'],
  )
})

test('fusionarUnidas: deEntrada va si el usuario no la quitó', () => {
  assert.deepEqual(fusionarUnidas([], undefined, 'interes-compuesto', V), ['interes-compuesto'])
})

test('fusionarUnidas con el índice vacío conserva lo manual y deEntrada', () => {
  assert.deepEqual(fusionarUnidas(['inflacion'], { enlazaA: ['tarjeta-de-credito'] }, 'interes-compuesto', new Set()), [
    'tarjeta-de-credito',
    'interes-compuesto',
  ])
})

test('unidasDe no cuenta un [[id]] del texto que el usuario quitó a mano', () => {
  assert.deepEqual(
    unidasDe({ enlazaQuitadas: ['inflacion'], resumen: 'Ver [[inflacion]] y [[tarjeta-de-credito]].', puntosClave: [] }, V),
    ['tarjeta-de-credito'],
  )
})

test('fusionarUnidas sin previa ni propuestas válidas da []', () => {
  assert.deepEqual(fusionarUnidas(['nada'], undefined, undefined, V), [])
})

test('fusionarUnidas toma como mucho 5 propuestas nuevas', () => {
  const muchas = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
  assert.equal(fusionarUnidas(muchas, undefined, undefined, new Set(muchas)).length, 5)
})

test('anclaFabrica sube por padreId hasta el primer nodo de fábrica', () => {
  const nodos = new Map([
    ['propio-2', { padreId: 'propio-1', fabrica: false, nivel: 'tema' }],
    ['propio-1', { padreId: 'eco-finanzas', fabrica: false, nivel: 'tema' }],
    ['eco-finanzas', { padreId: 'economia', fabrica: true, nivel: 'rama' }],
    ['economia', { padreId: null, fabrica: true, nivel: 'campo' }],
  ])
  assert.deepEqual(anclaFabrica('propio-2', nodos), { id: 'eco-finanzas', nivel: 'rama' })
  assert.equal(anclaFabrica(undefined, nodos), null)
  assert.equal(anclaFabrica('no-existe', nodos), null)
})

test('candidatasDestilado: tema primero, luego su rama; campo = []; tope', () => {
  const filas = [
    { id: 'a', temaId: 't2', titulo: 'A' },
    { id: 'b', temaId: 't1', titulo: 'B' },
    { id: 'c', temaId: 'otro', titulo: 'C' },
  ]
  const rama = new Map([
    ['t1', 'r'],
    ['t2', 'r'],
    ['otro', 'r2'],
  ])
  assert.deepEqual(candidatasDestilado({ id: 't1', nivel: 'tema' }, filas, rama).map((x) => x.id), ['b', 'a'])
  assert.deepEqual(candidatasDestilado({ id: 'r', nivel: 'rama' }, filas, rama).map((x) => x.id), ['a', 'b'])
  assert.deepEqual(candidatasDestilado({ id: 'economia', nivel: 'campo' }, filas, rama), [])
  assert.deepEqual(candidatasDestilado(null, filas, rama), [])
  assert.equal(candidatasDestilado({ id: 'r', nivel: 'rama' }, filas, rama, 1).length, 1)
})

test('destinoBiblioteca traduce las pestañas viejas', () => {
  assert.deepEqual(destinoBiblioteca('aprender'), { tab: 'enciclopedia', modo: 'practicar' })
  assert.deepEqual(destinoBiblioteca('resumen'), { tab: 'estudio' })
  assert.deepEqual(destinoBiblioteca('enciclopedia'), { tab: 'enciclopedia', modo: 'leer' })
  assert.deepEqual(destinoBiblioteca('estudio'), { tab: 'estudio' })
  assert.deepEqual(destinoBiblioteca('charlas'), { tab: 'charlas' })
  assert.deepEqual(destinoBiblioteca(undefined), { tab: 'charlas' })
  assert.deepEqual(destinoBiblioteca('raro'), { tab: 'charlas' })
})

test('colocarMias: promedio de vecinos, sin encimarse, sin tocar fábrica', () => {
  const pos = new Map([
    ['a', { x: 0, y: 0 }],
    ['b', { x: 100, y: 0 }],
  ])
  const r = colocarMias(
    [
      { id: 'm1', vecinos: ['a'] },
      { id: 'm2', vecinos: ['a'] },
      { id: 'm3', vecinos: ['a', 'b'] },
      { id: 'm4', vecinos: ['z'] },
    ],
    pos,
  )
  assert.equal(r.has('m4'), false)
  assert.equal(r.has('a'), false)
  assert.notDeepEqual(r.get('m1'), r.get('m2'))
  assert.ok(Math.abs(Math.hypot(r.get('m1').x, r.get('m1').y) - 18) < 0.01)
  assert.ok(Math.abs(r.get('m3').x - 50) <= 18)
  assert.deepEqual(pos.get('a'), { x: 0, y: 0 })
})

test('sinEnlaces deja solo el texto visible de los [[id|texto]]', () => {
  assert.equal(sinEnlaces('Ver [[inflacion|la inflación]] y [[tarjeta-de-credito]].'), 'Ver la inflación y tarjeta-de-credito.')
})

test('coincideBusqueda ignora acentos y mayúsculas', () => {
  assert.equal(coincideBusqueda('Inflación y precios', 'inflacion'), true)
  assert.equal(coincideBusqueda('Inflación', 'INFLA'), true)
  assert.equal(coincideBusqueda('Inflación', 'tarjeta'), false)
  assert.equal(coincideBusqueda('复利', '复'), true)
})

test('colocarMias: mismos vecinos en otro orden no se enciman', () => {
  const pos = new Map([
    ['a', { x: 0, y: 0 }],
    ['b', { x: 100, y: 0 }],
  ])
  const r = colocarMias([{ id: 'm1', vecinos: ['a', 'b'] }, { id: 'm2', vecinos: ['b', 'a'] }], pos)
  assert.notDeepEqual(r.get('m1'), r.get('m2'))
})

test('colocarMias: un grupo grande abre el anillo para que no se toquen', () => {
  const pos = new Map([['a', { x: 0, y: 0 }]])
  const mias = Array.from({ length: 30 }, (_, i) => ({ id: `m${i}`, vecinos: ['a'] }))
  const r = colocarMias(mias, pos)
  const p0 = r.get('m0')
  const p1 = r.get('m1')
  assert.ok(Math.hypot(p0.x - p1.x, p0.y - p1.y) >= 10)
})

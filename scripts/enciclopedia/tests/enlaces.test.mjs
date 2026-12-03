// Enlaces entre entradas `[[id|texto]]` (src/core/enciclopedia/enlaces.ts) y su validación.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enlacesDe, quienEnlaza, trozosConEnlaces } from '../../../src/core/enciclopedia/enlaces.ts'
import { erroresDeEnlaces } from '../validar.mjs'

test('texto sin enlaces queda igual', () => {
  assert.deepEqual(trozosConEnlaces('Hola **mundo**'), ['Hola **mundo**'])
})

test('enlace simple y con texto visible', () => {
  assert.deepEqual(trozosConEnlaces('Ver [[inflacion]] y [[oferta-y-demanda|la demanda]].'), [
    'Ver ',
    { id: 'inflacion', texto: 'inflacion' },
    ' y ',
    { id: 'oferta-y-demanda', texto: 'la demanda' },
    '.',
  ])
})

test('corchetes sin cerrar o con id raro se quedan como texto', () => {
  assert.deepEqual(trozosConEnlaces('a [[sin cerrar'), ['a [[sin cerrar'])
  assert.deepEqual(trozosConEnlaces('a [[Con Mayúsculas]]'), ['a [[Con Mayúsculas]]'])
})

test('enlacesDe recorre objetos anidados y no repite', () => {
  const texto = { esencial: 'x [[a]]', partes: [{ bloques: [{ items: ['[[b|B]]', 'y [[a]]'] }] }] }
  assert.deepEqual(enlacesDe(texto), ['a', 'b'])
})

test('quienEnlaza da las entradas que apuntan a una', () => {
  assert.deepEqual(quienEnlaza([['a', 'c'], ['b', 'c'], ['c', 'a']], 'c'), ['a', 'b'])
})

test('validador: destino fuera del índice o a sí misma', () => {
  const indice = new Set(['a', 'b'])
  assert.deepEqual(erroresDeEnlaces('a', { esencial: '[[b]]' }, indice), [])
  assert.match(erroresDeEnlaces('a', { esencial: '[[zzz]]' }, indice).join(), /zzz/)
  assert.match(erroresDeEnlaces('a', { esencial: '[[a]]' }, indice).join(), /sí misma/)
})

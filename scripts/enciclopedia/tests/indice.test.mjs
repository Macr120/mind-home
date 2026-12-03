import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agregar, arbolDe, congelar, revisarIndice, siguienteCodigo } from '../indice.mjs'

// Un árbol mínimo con la forma de PILARES: dos pilares, la economía con dos ramas.
const PILARES = [
  { id: 'filosofia', ramas: [{ id: 'fil-a', temas: [{ id: 'fil-t1' }] }] },
  { id: 'economia', ramas: [{ id: 'eco-1', temas: [{ id: 'eco-ta' }, { id: 'eco-tb' }] }, { id: 'eco-2', temas: [{ id: 'eco-tc' }] }] },
]
const arbol = arbolDe(PILARES)
const base = () => ({ version: 1, ...congelar(PILARES), entradas: [] })
const con = (...entradas) => ({ ...base(), entradas })
const e = (codigo, id, tema, titulo = 'Título') => ({ codigo, id, tema, titulo })

test('congelar numera pilares y ramas por su posición', () => {
  const c = congelar(PILARES)
  assert.deepEqual(c.pilares, { filosofia: 1, economia: 2 })
  assert.deepEqual(c.ramas['eco-2'], { pilar: 'economia', n: 2 })
})

test('un índice correcto no da errores', () => {
  assert.deepEqual(revisarIndice(con(e('2.1.01', 'a', 'eco-ta'), e('2.2.01', 'b', 'eco-tc')), arbol, []).errores, [])
})

test('código mal formado', () => {
  assert.equal(revisarIndice(con(e('2.1.1', 'a', 'eco-ta')), arbol, []).errores.length, 1)
})

test('código o id repetidos', () => {
  assert.match(revisarIndice(con(e('2.1.01', 'a', 'eco-ta'), e('2.1.01', 'b', 'eco-tb')), arbol, []).errores.join(), /código repetido/)
  assert.match(revisarIndice(con(e('2.1.01', 'a', 'eco-ta'), e('2.1.02', 'a', 'eco-tb')), arbol, []).errores.join(), /id repetido/)
})

test('tema inexistente o de otra rama que la del código', () => {
  assert.match(revisarIndice(con(e('2.1.01', 'a', 'nada')), arbol, []).errores.join(), /tema/)
  assert.match(revisarIndice(con(e('2.2.01', 'a', 'eco-ta')), arbol, []).errores.join(), /rama/)
})

test('rama de pilares.ts sin número congelado', () => {
  const i = base()
  delete i.ramas['eco-2']
  assert.match(revisarIndice(i, arbol, []).errores.join(), /eco-2/)
})

test('entrada escrita: código distinto es error; pilar sin lista es aviso', () => {
  const i = con(e('2.1.01', 'a', 'eco-ta'))
  assert.match(revisarIndice(i, arbol, [{ id: 'a', codigo: '2.1.02', temaId: 'eco-ta' }]).errores.join(), /meta\.codigo/)
  assert.deepEqual(revisarIndice(i, arbol, [{ id: 'a', codigo: '2.1.01', temaId: 'eco-ta' }]).errores, [])
  const r = revisarIndice(i, arbol, [{ id: 'z', temaId: 'fil-t1' }])
  assert.deepEqual(r.errores, [])
  assert.equal(r.avisos.length, 1)
})

test('siguienteCodigo da el primer libre y no pasa de 99', () => {
  assert.equal(siguienteCodigo(base(), 'eco-2'), '2.2.01')
  assert.equal(siguienteCodigo(con(e('2.1.01', 'a', 'eco-ta'), e('2.1.02', 'b', 'eco-ta')), 'eco-1'), '2.1.03')
  const llena = con(...Array.from({ length: 99 }, (_, k) => e(`2.1.${String(k + 1).padStart(2, '0')}`, `x${k}`, 'eco-ta')))
  assert.throws(() => siguienteCodigo(llena, 'eco-1'), /99/)
})

test('agregar numera en el orden de los temas de la rama', () => {
  const i = agregar(base(), arbol, { 'eco-tb': [['b1', 'B1']], 'eco-ta': [['a1', 'A1'], ['a2', 'A2']] })
  assert.deepEqual(i.entradas.map((x) => [x.codigo, x.id]), [['2.1.01', 'a1'], ['2.1.02', 'a2'], ['2.1.03', 'b1']])
})

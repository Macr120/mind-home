import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cifrasFuera, creditoFaltante } from '../validar.mjs'

const entrada = { titulo: 'X', partes: [{ bloques: [{ t: 'p', texto: 'C_{10} = 10\\,000 \\cdot 1{,}07^{10} \\approx 19\\,671{,}51 y 17\\,000; la diferencia, 2 671,51.' }] }] }
const guion = (visual, titular) => ({ lineas: [{ id: 'a', voz: '…', pose: 'explica', visual, titular }] })

test('cifrasFuera rechaza una cifra que no está en la entrada', () => {
  assert.deepEqual(cifrasFuera(guion({ t: 'titular', texto: '1 000 000' }), entrada), ['1 000 000'])
})

test('cifrasFuera acepta cifras de la entrada escritas con espacios o en TeX', () => {
  assert.deepEqual(cifrasFuera(guion({ t: 'contador', desde: 0, hasta: 19671 }, 'Compuesto: 19 671'), entrada), [])
  assert.deepEqual(cifrasFuera(guion({ t: 'titular', texto: '+2 671' }), entrada), [])
})

test('cifrasFuera revisa los años de una línea de tiempo', () => {
  assert.deepEqual(cifrasFuera(guion({ t: 'linea', hitos: [{ a: 1066, texto: 'x' }] }), entrada), ['1066'])
})

test('creditoFaltante señala la imagen sin crédito en meta', () => {
  const meta = { imagenes: [{ archivo: 'a.jpg', autor: 'A', licencia: 'PD', fuente: 'u' }] }
  assert.deepEqual(creditoFaltante(guion({ t: 'imagen', archivo: 'x.jpg' }), meta), ['x.jpg'])
  assert.deepEqual(creditoFaltante(guion({ t: 'imagen', archivo: 'a.jpg' }), meta), [])
})

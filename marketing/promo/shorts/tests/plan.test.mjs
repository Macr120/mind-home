import { test } from 'node:test'
import assert from 'node:assert/strict'
import { planShort } from '../../src/shorts/plan.ts'

test('cada escena dura su voz más un respiro', () => {
  const { escenas } = planShort([{ id: 'a', seg: 3.0 }, { id: 'cierre', seg: 4.5 }])
  assert.equal(escenas[0].frames, 98)
  assert.equal(escenas[1].desde, 98)
})

test('una línea muy corta dura al menos 1,2 s', () => {
  assert.equal(planShort([{ id: 'a', seg: 0.5 }, { id: 'cierre', seg: 4.5 }]).escenas[0].frames, 36)
})

test('el cierre dura al menos 4 s y el total es la suma', () => {
  const p = planShort([{ id: 'a', seg: 3.0 }, { id: 'cierre', seg: 2 }])
  assert.equal(p.escenas[1].frames, 120)
  assert.equal(p.total, 218)
})

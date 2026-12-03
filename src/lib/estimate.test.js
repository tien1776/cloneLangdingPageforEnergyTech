import test from 'node:test'
import assert from 'node:assert/strict'
import { estimateCae } from './estimate.js'

test('matches the published benchmark: 10 tractors, 120,000 km, 40% national', () => {
  assert.equal(estimateCae({ vehicles: 10, kmPerYear: 120000, nationalShare: 40 }), 6728)
})

test('scales with fleet size and national share', () => {
  assert.equal(estimateCae({ vehicles: 25, kmPerYear: 120000, nationalShare: 100 }), 42050)
  assert.equal(estimateCae({ vehicles: 10, kmPerYear: 60000, nationalShare: 50 }), 4205)
})

test('clamps empty, negative and oversized inputs', () => {
  assert.equal(estimateCae({ vehicles: 0, kmPerYear: 120000, nationalShare: 40 }), 0)
  assert.equal(estimateCae({ vehicles: -5, kmPerYear: -100, nationalShare: -1 }), 0)
  assert.equal(estimateCae({ vehicles: 99999, kmPerYear: 9999999, nationalShare: 200 }), 70083333)
})

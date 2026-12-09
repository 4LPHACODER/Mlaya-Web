import assert from 'node:assert/strict'
import test from 'node:test'
import { actuals, costResults, devResults, testResults, ablations } from '../src/shared/data/research/forecastPaper.ts'
import { arrivalSummary, demandLevel, monthlyArrivals } from '../src/shared/data/research/tandagArrivals.ts'

test('monthly series preserves the research window and distinguishes unavailable counts', () => {
  assert.equal(monthlyArrivals.length, 18)
  assert.equal(new Set(monthlyArrivals.map(({ month }) => month)).size, 18)
  assert.equal(monthlyArrivals[0].month, '2025-01')
  assert.equal(monthlyArrivals.at(-1).month, '2026-06')
  for (const { exact, total } of monthlyArrivals) assert.equal(exact, total !== null)
  assert.deepEqual(monthlyArrivals.slice(-3).map(({ total }) => total), actuals)
  assert.equal(arrivalSummary.total2025 + arrivalSummary.totalJanJun2026, arrivalSummary.totalRecorded)
  assert.equal(arrivalSummary.domestic + arrivalSummary.foreign, arrivalSummary.totalRecorded)
  assert.equal(demandLevel(null), 'Unavailable')
  assert.equal(demandLevel(arrivalSummary.peak.total), 'Busier')
  assert.equal(demandLevel(arrivalSummary.mean), 'Typical')
  assert.equal(demandLevel(arrivalSummary.low.total), 'Quieter')
})

test('benchmark tables describe the same twelve models and preserve baseline comparisons', () => {
  assert.equal(testResults.length, 12)
  const models = new Set(testResults.map(({ model }) => model))
  assert.equal(models.size, 12)
  assert.deepEqual(new Set(devResults.map(({ model }) => model)), models)
  assert.deepEqual(new Set(costResults.map(({ model }) => model)), models)
  const [ridge, naive] = testResults
  assert.equal(ridge.model, 'Ridge')
  assert.equal(naive.model, 'Naïve')
  assert.equal(ridge.mae, Math.min(...testResults.map(({ mae }) => mae)))
  assert.equal(Math.round(100 * (1 - ridge.mae / naive.mae)), ridge.delta)
  assert.equal(ablations.length, 13)
})

import assert from 'node:assert/strict'
import test from 'node:test'
import {
  benchmark,
  calendar2025,
  features,
  forecastViews,
  getEvidence,
  getForecastDetail,
  getPlanningContext,
  initialState,
  observations,
  projections,
  seasonRows,
  summary,
  thresholds,
} from '../src/mEGAy9iVHeaQqg6f48jaNo.frame/components/tourism-planning/tourismPlanningModel.ts'
import { demandLevel } from '../src/shared/data/research/tandagArrivals.ts'

test('observations: 18 consecutive months, nine exact and nine unavailable', () => {
  assert.equal(observations.length, 18)
  const expected = Array.from({ length: 18 }, (_, i) => `${2025 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`)
  assert.deepEqual(observations.map((o) => o.month), expected)
  assert.equal(observations.filter((o) => o.total !== null).length, 9)
  assert.equal(observations.filter((o) => o.total === null).length, 9)
  for (const o of observations) assert.equal(o.level === 'Unavailable', o.total === null)
  assert.equal(summary.exactCount, 9)
})

test('summary values agree with manuscript Table I', () => {
  assert.equal(summary.totalRecorded, 126349)
  assert.equal(summary.total2025 + summary.totalJanJun2026, summary.totalRecorded)
  assert.equal(summary.domestic + summary.foreign, summary.totalRecorded)
  assert.equal(summary.domesticShare, 99.7)
  assert.equal(summary.foreignShare, 0.3)
  assert.equal(summary.mean, 7019.4)
  assert.deepEqual([summary.peak.total, summary.peak.label], [8665, 'Sep 2025'])
  assert.deepEqual([summary.low.total, summary.low.label], [5422, 'Apr 2025'])
  assert.equal(summary.familyCount, 12)
  assert.equal(summary.observationCount, 18)
  assert.equal(summary.h1Change, -1.6)
})

test('demand thresholds: boundaries are Typical, beyond is Busier/Quieter, null is Unavailable', () => {
  assert.equal(demandLevel(thresholds.busierAbove), 'Typical')
  assert.equal(demandLevel(thresholds.busierAbove + 1), 'Busier')
  assert.equal(demandLevel(thresholds.quieterBelow), 'Typical')
  assert.equal(demandLevel(thresholds.quieterBelow - 1), 'Quieter')
  assert.equal(demandLevel(null), 'Unavailable')
  assert.equal(demandLevel(0), 'Quieter', 'a verified zero is a count, not a missing value')
})

test('benchmark identifies models by name and preserves reported metrics', () => {
  assert.deepEqual([...benchmark.ridge.values], [6584, 7085, 7610])
  assert.deepEqual([...benchmark.naive.values], [6208, 6415, 7641])
  assert.equal(benchmark.ridge.mae, 275.2)
  assert.equal(benchmark.ridge.mape, 3.74)
  assert.equal(benchmark.naive.mae, 500.7)
  assert.equal(benchmark.improvement, 45)
  assert.equal(benchmark.familyCount, 12)
  assert.equal(benchmark.ridgeTrainMs, 3.6)
  assert.equal(benchmark.cnnGruTrainMs, 3689)
})

test('test view: Mar context, Apr–Jun targets, Jun default shows ridge 7,610 vs recorded 7,710', () => {
  const view = forecastViews.test
  assert.deepEqual(view.rows.map((r) => r.month), ['2026-03', '2026-04', '2026-05', '2026-06'])
  assert.deepEqual([...view.months], ['2026-04', '2026-05', '2026-06'])
  assert.equal(view.rows[0].values.recorded, 6208)
  assert.equal(view.rows[0].values.ridge, null)
  assert.equal(view.boundaryBefore, '2026-04')
  for (const row of view.rows) for (const s of view.series) assert.ok(s.id in row.values, `${row.month} defines ${s.id}`)
  const jun = getForecastDetail('test', initialState.forecastMonthByPeriod.test)
  assert.deepEqual([jun.estimate, jun.recorded, jun.baseline], [7610, 7710, 7641])
  assert.equal(jun.level, 'Busier')
  assert.equal(getForecastDetail('test', '2026-04').level, 'Typical')
})

test('projection view: Jul–Dec only, flat published series, no recorded values after Jun', () => {
  const view = forecastViews.projection
  assert.deepEqual([...view.months], ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'])
  assert.equal(view.boundaryBefore, '2026-07')
  for (const row of view.rows.filter((r) => r.month >= '2026-07')) {
    assert.equal(row.values.recorded, null)
    assert.equal(row.values.ets, projections.directEts)
    assert.equal(row.values.bottomUp, projections.bottomUpNaive)
  }
  for (const row of view.rows.filter((r) => r.month < '2026-07')) {
    assert.equal(row.values.ets, null)
    assert.equal(row.values.bottomUp, null)
  }
  const jul = getForecastDetail('projection', initialState.forecastMonthByPeriod.projection)
  assert.deepEqual([jul.month, jul.estimate, jul.recorded], ['2026-07', 7618, null])
  assert.equal(getForecastDetail('projection', '2026-04').month, '2026-12', 'out-of-range months fall back inside the target range')
})

test('no forecast view carries an interval or error band', () => {
  for (const view of Object.values(forecastViews)) {
    for (const s of view.series) assert.doesNotMatch(s.id + s.label, /band|interval|±/i)
    assert.ok(view.rows.every((r) => Object.keys(r.values).every((k) => !/band|lower|upper/i.test(k))))
  }
  assert.ok(forecastViews.projection.notes.some((n) => /prediction intervals unavailable/i.test(n)))
})

test('season rows keep signed YoY order and never invent missing totals', () => {
  assert.deepEqual(seasonRows.map((r) => r.change), [-7, -4, -18, 18, 9, -3])
  assert.deepEqual(seasonRows.map((r) => r.total2025), [null, null, null, 5422, 7011, 7957])
  assert.deepEqual(seasonRows.map((r) => r.total2026), [null, null, 6208, 6415, 7641, 7710])
  assert.equal(calendar2025.length, 12)
  assert.equal(calendar2025.filter((c) => c.level === 'Unavailable').length, 7)
})

test('planning context: six prompts for known months, neutral advice for missing months', () => {
  const sep = getPlanningContext('2025-09')
  assert.equal(sep.level, 'Busier')
  assert.equal(sep.total, 8665)
  assert.equal(sep.prompts.length, 6)
  assert.equal(sep.primary.length, 3)
  assert.equal(sep.neutral, null)
  assert.equal(getPlanningContext('2025-04').level, 'Quieter')
  assert.equal(getPlanningContext('2025-05').level, 'Typical')
  assert.equal(getPlanningContext('2026-05').level, 'Busier')
  const jan = getPlanningContext('2025-01')
  assert.equal(jan.level, 'Unavailable')
  assert.equal(jan.total, null)
  assert.equal(jan.prompts.length, 0)
  assert.match(jan.neutral, /bookings and facility constraints/)
})

test('features and evidence tables cover all four views', () => {
  assert.deepEqual(features.map((f) => f.id), ['demand', 'estimate', 'season', 'plan'])
  for (const feature of ['demand', 'estimate', 'season', 'plan']) {
    for (const forecastPeriod of ['test', 'projection']) {
      const table = getEvidence({ ...initialState, feature, forecastPeriod })
      assert.ok(table.rows.length > 0)
      for (const row of table.rows) assert.equal(row.length, table.columns.length)
    }
  }
  const demand = getEvidence(initialState)
  assert.equal(demand.rows.length, 18)
  assert.equal(demand.rows[0][1], 'Exact count unavailable in this showcase')
})

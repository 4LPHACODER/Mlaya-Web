/**
 * Data, types and selectors for the homepage Intelligent Tourism Planning showcase.
 *
 * Pure module: no React, no icons, no network. Shared research adapters are read-only.
 * Every figure traces to Rebosura et al. (2026), the accepted manuscript in the repository root.
 * Explicit `.ts` import paths keep this file loadable by Node's test runner.
 */
import {
  ARRIVALS_SOURCE,
  arrivalSummary,
  demandLevel,
  formatCount,
  monthLabel,
  monthlyArrivals,
  yoyChange,
} from '../../../shared/data/research/tandagArrivals.ts'
import { actuals, costResults, testResults } from '../../../shared/data/research/forecastPaper.ts'

/* ── Types ─────────────────────────────────────────────────────────────── */

export type FeatureId = 'demand' | 'estimate' | 'season' | 'plan'
export type ForecastPeriod = 'test' | 'projection'
export type SeasonMode = 'yoy' | 'calendar'
export type DemandLevel = 'Busier' | 'Typical' | 'Quieter' | 'Unavailable'
export type SeriesStyle = 'recorded' | 'estimate' | 'baseline' | 'reference'

export type TourismState = {
  feature: FeatureId
  /** null = not yet chosen by the visitor: Demand shows Jun 2026, Planning shows Sep 2025. */
  observedMonth: string | null
  forecastPeriod: ForecastPeriod
  forecastMonthByPeriod: Record<ForecastPeriod, string>
  seasonMode: SeasonMode
}

export type ChartRow = { month: string; values: Readonly<Record<string, number | null>> }
export type SeriesSpec = { id: string; label: string; style: SeriesStyle }

export type Observation = { month: string; label: string; total: number | null; level: DemandLevel }

export type ForecastView = {
  id: ForecastPeriod
  label: string
  caption: string
  /** Target months that can be selected. Context rows sit outside this range. */
  months: readonly string[]
  rows: readonly ChartRow[]
  series: readonly SeriesSpec[]
  boundaryBefore: string
  boundaryLabel: string
  estimateId: string
  notes: readonly string[]
}

export type ForecastDetail = {
  month: string
  label: string
  estimate: number
  estimateLabel: string
  recorded: number | null
  baseline: number | null
  baselineLabel: string
  level: DemandLevel
}

export type PlanningDecision = 'staffing' | 'accommodation' | 'supplies' | 'facilities' | 'capacity' | 'seasonal'
export type PlanningPrompt = { decision: PlanningDecision; label: string; text: string }
export type PlanningContext = {
  month: string
  label: string
  total: number | null
  level: DemandLevel
  prompts: readonly PlanningPrompt[]
  primary: readonly PlanningPrompt[]
  neutral: string | null
}

export type SeasonRow = { month: string; key2025: string; key2026: string; total2025: number | null; total2026: number | null; change: number }

/* ── Constants and defaults ───────────────────────────────────────────── */

export const DEFAULT_DEMAND_MONTH = '2026-06'
export const DEFAULT_PLAN_MONTH = '2025-09'
export const SOURCE_LINE = ARRIVALS_SOURCE
export const UNAVAILABLE_COUNT = 'Exact count unavailable in this showcase'
export const SCOPE_SENTENCE = 'Use city-wide arrival patterns alongside your own bookings and capacity records.'

export const initialState: TourismState = {
  feature: 'demand',
  observedMonth: null,
  forecastPeriod: 'test',
  forecastMonthByPeriod: { test: '2026-06', projection: '2026-07' },
  seasonMode: 'yoy',
}

export const features: readonly { id: FeatureId; label: string; title: string; summary: string; takeaway: string }[] = [
  {
    id: 'demand',
    label: 'Visitor Demand',
    title: 'Visitor Demand Overview',
    summary: 'See how recorded arrivals in Tandag City rose and fell across the study window, and where any month sits against the 18-month average.',
    takeaway: 'When a month is busier than the average, check staffing and supply plans against your confirmed bookings.',
  },
  {
    id: 'estimate',
    label: 'Arrival Forecasting',
    title: 'Tourist Arrival Forecasting',
    summary: 'Compare the research forecasts with what was later recorded, and read the study’s projections for the second half of 2026.',
    takeaway: 'Treat an estimate as one planning input. The test covers three months, so check it against your own bookings.',
  },
  {
    id: 'season',
    label: 'Seasonal Intelligence',
    title: 'Seasonal Tourism Intelligence',
    summary: 'Compare January–June 2026 with the same months of 2025, and see which months of 2025 were busier or quieter.',
    takeaway: 'Use the shifts to pick months worth investigating against local events and your booking trends.',
  },
  {
    id: 'plan',
    label: 'Operational Planning',
    title: 'Operational Planning',
    summary: 'Choose a month to turn its recorded demand level into prompts for staffing, accommodation, supplies, facilities, capacity and seasonal preparation.',
    takeaway: SCOPE_SENTENCE,
  },
] as const

/* ── Observations ─────────────────────────────────────────────────────── */

export const observations: readonly Observation[] = monthlyArrivals.map(({ month, total }) => ({
  month,
  label: monthLabel(month),
  total,
  level: demandLevel(total) as DemandLevel,
}))

const observationByMonth = new Map(observations.map((o) => [o.month, o]))
export const getObservation = (month: string): Observation | undefined => observationByMonth.get(month)

export const summary = {
  coverage: 'Jan 2025–Jun 2026',
  observationCount: monthlyArrivals.length,
  exactCount: monthlyArrivals.filter((m) => m.total !== null).length,
  familyCount: testResults.length,
  totalRecorded: arrivalSummary.totalRecorded,
  total2025: arrivalSummary.total2025,
  totalJanJun2026: arrivalSummary.totalJanJun2026,
  mean: arrivalSummary.mean,
  sd: arrivalSummary.sd,
  peak: { ...arrivalSummary.peak, label: monthLabel(arrivalSummary.peak.month) },
  low: { ...arrivalSummary.low, label: monthLabel(arrivalSummary.low.month) },
  domestic: arrivalSummary.domestic,
  foreign: arrivalSummary.foreign,
  domesticShare: arrivalSummary.domesticShare,
  foreignShare: Math.round((1000 * arrivalSummary.foreign) / arrivalSummary.totalRecorded) / 10,
  /** Manuscript § III-B: January–June 2026 arrivals were 1.6% below January–June 2025. */
  h1Change: -1.6,
} as const

/** Showcase thresholds: Busier above mean + 0.5 SD, Quieter below mean − 0.5 SD. */
export const thresholds = {
  busierAbove: arrivalSummary.mean + 0.5 * arrivalSummary.sd,
  quieterBelow: arrivalSummary.mean - 0.5 * arrivalSummary.sd,
}

/* ── Benchmark ────────────────────────────────────────────────────────── */

const byModel = (name: string) => {
  const row = testResults.find((r) => r.model === name)
  if (!row) throw new Error(`Missing benchmark row: ${name}`)
  return row
}
const costByModel = (name: string) => {
  const row = costResults.find((r) => r.model === name)
  if (!row) throw new Error(`Missing cost row: ${name}`)
  return row
}

const ridge = byModel('Ridge')
const naive = byModel('Naïve')

export const benchmark = {
  familyCount: testResults.length,
  testMonths: 3,
  ridge: { model: 'Calendar ridge', mae: ridge.mae, mape: ridge.mape, values: [ridge.apr, ridge.may, ridge.jun] as const },
  naive: { model: 'Naïve', mae: naive.mae, values: [naive.apr, naive.may, naive.jun] as const },
  improvement: ridge.delta,
  selectedOnDevelopment: 'ETS',
  ridgeTrainMs: costByModel('Ridge').train,
  cnnGruTrainMs: costByModel('CNN-GRU').train,
}

/* ── Forecast views ───────────────────────────────────────────────────── */

/** Manuscript § IV-H and Fig. 10: unobserved Jul–Dec 2026 projections, refit on all 18 months, no intervals. */
export const projections = {
  source: 'Rebosura et al. (2026), § IV-H and Fig. 10',
  months: ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'],
  directEts: 7618,
  bottomUpNaive: 7710,
} as const

const testMonths = ['2026-04', '2026-05', '2026-06'] as const
const recordedOf = (month: string) => getObservation(month)?.total ?? null

export const forecastViews: Record<ForecastPeriod, ForecastView> = {
  test: {
    id: 'test',
    label: 'Apr–Jun 2026 research test',
    caption: 'One-step research test · Apr–Jun 2026 · arrivals per month',
    months: testMonths,
    rows: [
      { month: '2026-03', values: { recorded: recordedOf('2026-03'), ridge: null, naive: null } },
      ...testMonths.map((month, i) => ({
        month,
        values: { recorded: actuals[i], ridge: benchmark.ridge.values[i], naive: benchmark.naive.values[i] },
      })),
    ],
    series: [
      { id: 'recorded', label: 'Recorded arrivals', style: 'recorded' },
      { id: 'ridge', label: 'Calendar ridge estimate', style: 'estimate' },
      { id: 'naive', label: 'Naïve baseline', style: 'baseline' },
    ],
    boundaryBefore: '2026-04',
    boundaryLabel: 'Test starts',
    estimateId: 'ridge',
    notes: [
      'Each month was forecast one step ahead from the data available before it, then compared with the recorded count.',
      'Mar 2026 is shown as pre-test context only.',
    ],
  },
  projection: {
    id: 'projection',
    label: 'Jul–Dec 2026 study projections',
    caption: 'Study projections issued after Jun 2026 · arrivals per month',
    months: projections.months,
    rows: [
      ...testMonths.map((month) => ({ month, values: { recorded: recordedOf(month), ets: null, bottomUp: null } })),
      ...projections.months.map((month) => ({
        month,
        values: { recorded: null, ets: projections.directEts, bottomUp: projections.bottomUpNaive },
      })),
    ],
    series: [
      { id: 'recorded', label: 'Recorded arrivals', style: 'recorded' },
      { id: 'ets', label: 'Direct ETS projection', style: 'estimate' },
      { id: 'bottomUp', label: 'Bottom-up naïve projection', style: 'baseline' },
    ],
    boundaryBefore: '2026-07',
    boundaryLabel: 'Projections start',
    estimateId: 'ets',
    notes: [
      'Study projections issued after Jun 2026.',
      'Recorded counts and prediction intervals unavailable here.',
      'The projections are flat and cannot reproduce the Aug–Sep peak recorded in 2025.',
    ],
  },
}

export function getForecastDetail(period: ForecastPeriod, month: string): ForecastDetail {
  const view = forecastViews[period]
  const target = view.months.includes(month) ? month : view.months[view.months.length - 1]
  const row = view.rows.find((r) => r.month === target)!
  const [, estimateSpec, baselineSpec] = view.series
  const estimate = row.values[estimateSpec.id] as number
  return {
    month: target,
    label: monthLabel(target),
    estimate,
    estimateLabel: estimateSpec.label,
    recorded: row.values.recorded ?? null,
    baseline: row.values[baselineSpec.id] ?? null,
    baselineLabel: baselineSpec.label,
    level: demandLevel(estimate) as DemandLevel,
  }
}

/* ── Season ───────────────────────────────────────────────────────────── */

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] as const
export const seasonRows: readonly SeasonRow[] = shortMonths.map((month, i) => {
  const key2025 = `2025-0${i + 1}`
  const key2026 = `2026-0${i + 1}`
  return { month, key2025, key2026, total2025: recordedOf(key2025), total2026: recordedOf(key2026), change: yoyChange[i] }
})

export const calendar2025: readonly Observation[] = observations.slice(0, 12)

/* ── Planning ─────────────────────────────────────────────────────────── */

export const decisionLabels: Record<PlanningDecision, string> = {
  staffing: 'Staffing',
  accommodation: 'Accommodation',
  supplies: 'Supplies',
  facilities: 'Facilities',
  capacity: 'Capacity',
  seasonal: 'Seasonal preparation',
}

const promptMatrix: Record<Exclude<DemandLevel, 'Unavailable'>, Record<PlanningDecision, string>> = {
  Busier: {
    staffing: 'Review peak-shift coverage',
    accommodation: 'Confirm room turnaround and availability against bookings',
    supplies: 'Review replenishment against confirmed bookings',
    facilities: 'Check readiness of high-use facilities',
    capacity: 'Review approved venue and staffing limits',
    seasonal: 'Coordinate preparations for busy dates',
  },
  Typical: {
    staffing: 'Confirm regular shift coverage',
    accommodation: 'Check housekeeping and occupancy plans',
    supplies: 'Check stock against routine usage',
    facilities: 'Continue routine inspections',
    capacity: 'Confirm booking allocations against approved limits',
    seasonal: 'Review the next month’s calendar',
  },
  Quieter: {
    staffing: 'Review quieter-period staffing',
    accommodation: 'Schedule room inspections around bookings',
    supplies: 'Adjust replenishment to observed usage',
    facilities: 'Schedule suitable maintenance work',
    capacity: 'Review which facilities need to stay open',
    seasonal: 'Plan preparation for the next busy period',
  },
}

const primaryDecisions: Record<Exclude<DemandLevel, 'Unavailable'>, readonly PlanningDecision[]> = {
  Busier: ['staffing', 'accommodation', 'supplies'],
  Typical: ['staffing', 'supplies', 'facilities'],
  Quieter: ['staffing', 'facilities', 'seasonal'],
}

const decisionOrder: readonly PlanningDecision[] = ['staffing', 'accommodation', 'supplies', 'facilities', 'capacity', 'seasonal']

export function getPlanningContext(month: string): PlanningContext {
  const obs = getObservation(month)
  const total = obs?.total ?? null
  const level = (obs?.level ?? 'Unavailable') as DemandLevel
  if (level === 'Unavailable') {
    return {
      month,
      label: monthLabel(month),
      total: null,
      level,
      prompts: [],
      primary: [],
      neutral: 'No exact count is available for this month here, so no demand-based prompts are shown. Review your bookings and facility constraints directly.',
    }
  }
  const row = promptMatrix[level]
  const prompts = decisionOrder.map((decision) => ({ decision, label: decisionLabels[decision], text: row[decision] }))
  return {
    month,
    label: monthLabel(month),
    total,
    level,
    prompts,
    primary: primaryDecisions[level].map((d) => prompts.find((p) => p.decision === d)!),
    neutral: null,
  }
}

/* ── Evidence rows for the disclosure ─────────────────────────────────── */

export type EvidenceTable = { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[] }

const countOrUnavailable = (v: number | null | undefined) => (v === null || v === undefined ? UNAVAILABLE_COUNT : formatCount(v))

export function getEvidence(state: TourismState): EvidenceTable {
  switch (state.feature) {
    case 'demand':
      return {
        caption: 'Recorded monthly arrivals, Tandag City, Jan 2025–Jun 2026',
        columns: ['Month', 'Recorded arrivals', 'Showcase status'],
        rows: observations.map((o) => [o.label, countOrUnavailable(o.total), o.level]),
      }
    case 'estimate': {
      const view = forecastViews[state.forecastPeriod]
      return {
        caption: view.caption,
        columns: ['Month', ...view.series.map((s) => s.label)],
        rows: view.rows.map((r) => [
          monthLabel(r.month),
          ...view.series.map((s) => {
            const v = r.values[s.id]
            if (v !== null && v !== undefined) return formatCount(v)
            return s.style === 'recorded' ? (view.months.includes(r.month) ? 'Unavailable here' : UNAVAILABLE_COUNT) : 'Not applicable'
          }),
        ]),
      }
    }
    case 'season':
      return {
        caption: 'January–June arrivals, 2025 and 2026, with reported year-over-year change',
        columns: ['Month', '2025', '2026', 'Change'],
        rows: seasonRows.map((r) => [r.month, countOrUnavailable(r.total2025), countOrUnavailable(r.total2026), formatSigned(r.change)]),
      }
    case 'plan': {
      const ctx = getPlanningContext(state.observedMonth ?? DEFAULT_PLAN_MONTH)
      return {
        caption: `Planning guidance for ${ctx.label}`,
        columns: ['Decision', 'Prompt'],
        rows: ctx.prompts.length
          ? ctx.prompts.map((p) => [p.label, p.text])
          : [['All decisions', ctx.neutral ?? '']],
      }
    }
  }
}

/* ── Formatting ───────────────────────────────────────────────────────── */

export const formatSigned = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`
export { formatCount, monthLabel }

/* ── Model bundle consumed by both device views ───────────────────────── */

export const tourismModel = {
  summary,
  observations,
  benchmark,
  forecastViews,
  seasonRows,
  calendar2025,
  thresholds,
  features,
  getObservation,
  getForecastDetail,
  getPlanningContext,
  getEvidence,
}
export type TourismModel = typeof tourismModel

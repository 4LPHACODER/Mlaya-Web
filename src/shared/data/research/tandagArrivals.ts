export const ARRIVALS_SOURCE = 'Source: Rebosura et al. (2026), Tandag City monthly tourist-arrival record, Jan 2025 – Jun 2026.'

export type MonthPoint = { month: string; total: number | null; exact: boolean }

const totals = [null, null, null, 5422, 7011, 7957, null, 8268, 8665, null, null, null, null, null, 6208, 6415, 7641, 7710]
export const monthlyArrivals: MonthPoint[] = totals.map((total, index) => ({
  month: `${2025 + Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')}`,
  total,
  exact: total !== null,
}))

export const arrivalSummary = {
  totalRecorded: 126349, domestic: 125972, foreign: 377, domesticShare: 99.7,
  total2025: 86684, totalJanJun2026: 39665, mean: 7019.4, sd: 957.5, cv: 13.6,
  peak: { month: '2025-09', total: 8665 }, low: { month: '2025-04', total: 5422 },
  foreignPerMonth: { mean: 20.9, min: 7, max: 32 },
}

export const yoyChange = [-7, -4, -18, 18, 9, -3]
export const formatCount = (value: number) => value.toLocaleString('en-US')
export const monthLabel = (month: string) => new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export function demandLevel(total: number | null) {
  if (total === null) return 'Unavailable'
  const deviation = (total - arrivalSummary.mean) / arrivalSummary.sd
  return deviation > 0.5 ? 'Busier' : deviation < -0.5 ? 'Quieter' : 'Typical'
}

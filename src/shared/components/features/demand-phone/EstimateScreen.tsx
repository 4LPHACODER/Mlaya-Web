import React from 'react'
import { actuals, testResults } from '../../../data/research/forecastPaper'
import { monthLabel, monthlyArrivals } from '../../../data/research/tandagArrivals'
import { muted, sunset } from '../../charts/Chart'
import { LineWithBand } from '../../charts/LineWithBand'

const [ridge, naive] = testResults
const ridgeValues = [ridge.apr, ridge.may, ridge.jun]
const estimates = [null, null, null, ...ridgeValues]

export function EstimateScreen() {
  return (
    <>
      <h3 className="text-base font-semibold text-forest-dark">Arrival estimate</h3>
      <p className="mb-3 text-muted">Research test · Apr–Jun 2026</p>
      <LineWithBand title="Actual arrivals and one-step estimates" labels={monthlyArrivals.slice(12).map(({ month }) => monthLabel(month))}
        series={[
          { name: 'Actual', values: [...monthlyArrivals.slice(12, 15).map(({ total }) => total), ...actuals] },
          { name: 'Ridge estimate', values: estimates, color: sunset, dashed: true },
          { name: 'Naïve estimate', values: [null, null, null, naive.apr, naive.may, naive.jun], color: muted, dashed: true },
        ]} boundary={3} band={{ values: estimates, error: ridge.mae }} compact />
      <p className="mt-2 text-muted">Solid: actual · Dashed: estimates · Shading: ±{ridge.mae} mean absolute error</p>
      <div className="mt-3 rounded-lg border border-stone bg-surface p-2">
        <strong className="block text-base text-forest-dark">{ridge.mape}% MAPE</strong>
        {ridge.delta}% lower mean absolute error than naïve
      </div>
      <ul className="mt-2 flex flex-wrap gap-1">
        {ridgeValues.map((value, i) => {
          const error = Math.round(100 * (value - actuals[i]) / actuals[i])
          return <li className="rounded bg-stone px-1.5 py-1" key={i}>{['Apr', 'May', 'Jun'][i]} {error > 0 ? '+' : ''}{error}%</li>
        })}
      </ul>
      <p className="mt-3 text-muted">Research test of the lowest-error model. The model used in the app may differ.</p>
    </>
  )
}

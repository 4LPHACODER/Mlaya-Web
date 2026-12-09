import React from 'react'
import { arrivalSummary, formatCount, monthLabel, monthlyArrivals } from '../../../data/research/tandagArrivals'
import { Chart, ChartPoint, forest, sunset } from '../../charts/Chart'
import { ChartDataTable } from '../../charts/ChartDataTable'
import { DemandStrip } from '../../charts/DemandStrip'
import { LineWithBand } from '../../charts/LineWithBand'

export function DemandScreen() {
  const latest = monthlyArrivals.at(-1)!
  const { total2025, low, peak, domesticShare, domestic, foreign, foreignPerMonth } = arrivalSummary
  return (
    <>
      <h3 className="text-base font-semibold text-forest-dark">Visitor demand</h3>
      <dl className="my-2 grid grid-cols-2 gap-1.5">
        {[
          ['Latest recorded', latest.total!, monthLabel(latest.month)],
          ['2025', total2025, 'Total arrivals'],
          ['Peak', peak.total, monthLabel(peak.month)],
          ['Low', low.total, monthLabel(low.month)],
        ].map(([label, value, detail]) => (
          <div key={label} className="rounded-lg border border-stone bg-surface p-1.5 leading-tight">
            <dt className="text-muted">{label}</dt>
            <dd><strong className="block text-base text-forest-dark">{formatCount(Number(value))}</strong>{detail}</dd>
          </div>
        ))}
      </dl>
      <LineWithBand title="Arrivals, Jan 2025–Jun 2026" labels={monthlyArrivals.map(({ month }) => monthLabel(month))}
        series={[{ name: 'Arrivals', values: monthlyArrivals.map(({ total }) => total) }]} mean={arrivalSummary.mean} highlights={[3, 8]} compact />
      <div className="mt-2"><DemandStrip months={monthlyArrivals} /></div>
      <div className="mt-2 grid grid-cols-[36px_1fr] items-start gap-2">
        <Chart title="Domestic and foreign shares" description="Domestic arrivals were 99.7 percent." width={40} height={40}>
          <ChartPoint label={`Domestic ${domesticShare}%, foreign 0.3%`}>
            <circle cx="20" cy="20" r="15" fill="none" stroke={sunset} strokeWidth="5" />
            <circle cx="20" cy="20" r="15" fill="none" stroke={forest} strokeWidth="5" pathLength="100" strokeDasharray="99.7 0.3" />
          </ChartPoint>
        </Chart>
        <div><p>Domestic {domesticShare}% · Foreign {foreignPerMonth.min}–{foreignPerMonth.max} per month</p>
          <ChartDataTable title="Arrival composition" columns={['Group', 'Arrivals']} rows={[[ 'Domestic', formatCount(domestic)], ['Foreign', formatCount(foreign)]]} />
        </div>
      </div>
    </>
  )
}

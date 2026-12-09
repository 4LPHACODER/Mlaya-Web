import React from 'react'
import { Chart, ChartPoint, forest, sand, stone, sunset } from './Chart'
import { ChartDataTable } from './ChartDataTable'
import { formatCount, monthlyArrivals, yoyChange } from '../../data/research/tandagArrivals'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

export function GroupedBars({ change }: { change: boolean }) {
  const title = change ? 'Year-over-year change in arrivals' : 'Monthly arrivals by year'
  const rows = months.map((month, i) => ({
    month, previous: monthlyArrivals[i].total, current: monthlyArrivals[12 + i].total, change: yoyChange[i],
  }))
  const baseline = change ? 58 : 100
  return (
    <>
      <Chart title={title} description={change ? 'Percentage changes from the same month in 2025.' : 'Jan–Jun 2025 and 2026, with unavailable monthly totals omitted.'} height={104}>
        <line x1="4" x2="296" y1={baseline} y2={baseline} stroke={stone} />
        {rows.map((row, i) => {
          const x = i * 49 + 25
          const label = `${row.change > 0 ? '+' : ''}${row.change}%`
          return (
            <g key={row.month}>
              {change ? (
                <ChartPoint label={`${row.month}: ${label}`}>
                  <rect x={x - 10} y={baseline - Math.max(row.change, 0) * 2} width="20" height={Math.abs(row.change) * 2} fill={row.change > 0 ? forest : sunset} />
                </ChartPoint>
              ) : [row.previous, row.current].map((total, year) => total === null ? null :
                <ChartPoint key={year} label={`${row.month} ${2025 + year}: ${formatCount(total)}`}>
                  <rect x={x - 15 + year * 16} y={baseline - total / 100} width="14" height={total / 100} fill={year ? forest : sand} />
                </ChartPoint>
              )}
            </g>
          )
        })}
      </Chart>
      <div className="grid grid-cols-6 gap-0.5 text-center text-[11px] text-muted" aria-hidden="true">
        {rows.map(({ month, change }) => <span key={month}>{month}<span className="block">{change > 0 ? '+' : ''}{change}%</span></span>)}
      </div>
      <ChartDataTable title={title} columns={['Month', '2025', '2026', 'Change']}
        rows={rows.map((row) => [row.month, row.previous === null ? 'Unavailable' : formatCount(row.previous), row.current === null ? 'Unavailable' : formatCount(row.current), `${row.change}%`])} />
    </>
  )
}

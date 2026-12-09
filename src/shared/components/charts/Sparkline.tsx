import React from 'react'
import { Chart, ChartPoint, forest, muted, sunset } from './Chart'
import { ChartDataTable } from './ChartDataTable'
import { formatCount, monthLabel, type MonthPoint } from '../../data/research/tandagArrivals'

export function Sparkline({ title, months, bars = false }: { title: string; months: MonthPoint[]; bars?: boolean }) {
  const x = (index: number) => 10 + index * 160 / (months.length - 1)
  const y = (total: number) => 42 - (total - 5000) / 4000 * 38
  return (
    <>
      <Chart title={title} description="Reported monthly counts. Gaps indicate unavailable values." width={180} height={45}>
        {!bars && <path d={months.map(({ total }, index) => total === null ? '' : `${index && months[index - 1].total !== null ? 'L' : 'M'}${x(index)},${y(total)}`).join(' ')} fill="none" stroke={forest} strokeWidth="2" />}
        {months.map(({ month, total }, index) => (
          <ChartPoint key={month} label={`${monthLabel(month)}: ${total === null ? 'Unavailable' : formatCount(total)}`}>
            {total === null ? <line x1={x(index) - 3} x2={x(index) + 3} y1="42" y2="42" stroke={muted} />
              : bars ? <rect x={x(index) - 4} y={y(total)} height={44 - y(total)} width="8" fill={month === '2025-09' ? sunset : forest} />
              : <circle cx={x(index)} cy={y(total)} r="3" fill={forest} />}
          </ChartPoint>
        ))}
      </Chart>
      <ChartDataTable title={title} columns={['Month', 'Arrivals']} rows={months.map(({ month, total }) => [monthLabel(month), total === null ? 'Unavailable' : formatCount(total)])} />
    </>
  )
}

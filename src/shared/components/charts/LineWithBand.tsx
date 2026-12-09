import React from 'react'
import { Chart, ChartPoint, forest, muted, sand, stone, sunset } from './Chart'
import { ChartDataTable } from './ChartDataTable'
import { formatCount } from '../../data/research/tandagArrivals'

type Series = { name: string; values: (number | null)[]; color?: string; dashed?: boolean }
type Props = {
  title: string; labels: string[]; series: Series[]; mean?: number; boundary?: number;
  band?: { values: (number | null)[]; error: number }; windows?: { from: number; to: number; label: string }[];
  highlights?: number[]; compact?: boolean;
}

export function LineWithBand({ title, labels, series, mean, boundary, band, windows = [], highlights = [], compact }: Props) {
  const values = series.flatMap((item) => item.values).filter((value): value is number => value !== null)
  const min = Math.floor((Math.min(...values) - (band?.error ?? 0)) / 1000) * 1000
  const max = Math.ceil((Math.max(...values) + (band?.error ?? 0)) / 1000) * 1000
  const x = (i: number) => 28 + 250 * i / (labels.length - 1)
  const y = (value: number) => 104 - (value - min) * 82 / (max - min || 1)
  const bandPoints = band?.values.flatMap((value, i) => value === null ? [] : [{ value, i }]) ?? []
  const bandPath = band && [...bandPoints.map(({ value, i }) => `${x(i)},${y(value + band.error)}`),
    ...bandPoints.slice().reverse().map(({ value, i }) => `${x(i)},${y(value - band.error)}`)].join(' ')
  return (
    <>
      {compact && <p className="mb-1 text-[11px] text-muted">{labels[0]}–{labels.at(-1)} · {min / 1000}–{max / 1000}k arrivals</p>}
      {compact && boundary !== undefined && <p className="text-[11px] text-muted">Forecast boundary · {labels[boundary]}</p>}
      {compact && mean !== undefined && <p className="text-[11px] text-muted">18-mo average · {formatCount(mean)}</p>}
      <Chart title={title} description="Monthly counts. Missing observations leave gaps. Exact values are available in the data table." height={125}>
        {windows.map(({ from, to, label }, i) => (
          <g key={label}>
            <rect x={x(from - .5)} y="18" width={x(to + .5) - x(from - .5)} height="86" fill={i ? forest : sand} opacity=".16" />
            <text x={x((from + to) / 2)} y="14" textAnchor="middle" fontSize="10" fill={muted}>{label}</text>
          </g>
        ))}
        {[min, max].map((value) => <g key={value}><line x1="27" x2="284" y1={y(value)} y2={y(value)} stroke={stone} />{!compact && <text x="2" y={y(value) + 3} fontSize="10" fill={muted}>{value / 1000}k</text>}</g>)}
        {mean !== undefined && <g><line x1="27" x2="284" y1={y(mean)} y2={y(mean)} stroke={muted} strokeDasharray="3 3" />
          {!compact && <text x="283" y={y(mean) - 4} textAnchor="end" fontSize="10" fill={muted}>18-mo average</text>}</g>}
        {band && <ChartPoint label={`±${band.error} arrivals, mean absolute error. The study reports point forecasts only.`}>
          <polygon points={bandPath} fill={sand} opacity=".65" />
        </ChartPoint>}
        {boundary !== undefined && <g><line x1={x(boundary - .5)} x2={x(boundary - .5)} y1="19" y2="105" stroke={sunset} strokeDasharray="4 3" />
          {!compact && <text x={x(boundary - .5) + 4} y="14" fontSize="10" fill={muted}>Forecast boundary</text>}</g>}
        {series.map(({ name, values: points, color = forest, dashed }) => (
          <g key={name}>
            <path d={points.map((value, i) => value === null ? '' : `${i && points[i - 1] !== null ? 'L' : 'M'}${x(i)},${y(value)}`).join(' ')} fill="none" stroke={color} strokeWidth="2" strokeDasharray={dashed ? '5 3' : undefined} />
            {points.map((value, i) => value === null ? null : (
              <ChartPoint key={i} label={`${name}, ${labels[i]}, ${formatCount(value)} arrivals`}>
                <circle cx={x(i)} cy={y(value)} r="3" fill={dashed ? 'var(--color-surface)' : color} stroke={color} />
                {!compact && highlights.includes(i) && <text x={x(i)} y={y(value) - 6} textAnchor="middle" fontSize="10" fill={muted}>{formatCount(value)}</text>}
              </ChartPoint>
            ))}
          </g>
        ))}
        {!compact && labels.map((label, i) => (labels.length <= 6 || i % 4 === 0 || i === labels.length - 1) &&
          <text key={label} x={x(i)} y="120" fontSize="10" fill={muted} textAnchor="middle">{i === 0 || i === labels.length - 1 ? label.replace(' 20', ' ’') : label.split(' ')[0]}</text>)}
      </Chart>
      <ChartDataTable title={title} columns={['Month', ...series.map((item) => item.name)]}
        rows={labels.map((label, i) => [label, ...series.map((item) => item.values[i] === null ? 'Unavailable' : formatCount(item.values[i]!))])} />
    </>
  )
}

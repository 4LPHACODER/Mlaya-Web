import React from 'react'
import { Chart, ChartPoint, forest, muted, stone, sunset } from './Chart'

export function HBarChart({ title, rows, reference }: {
  title: string; rows: { label: string; value: number; color?: string; outline?: boolean }[]; reference?: number
}) {
  const width = 370
  const start = 105
  const available = 205
  const max = Math.max(...rows.map(({ value }) => value), reference ?? 0)
  const x = (value: number) => start + value / max * available
  return (
    <Chart title={title} description="Horizontal bars. Shorter bars indicate lower mean absolute error." width={width} height={rows.length * 24 + 18}>
      {rows.map(({ label, value, color = forest, outline }, i) => (
        <ChartPoint key={label} label={`${label}: ${value} MAE`}>
          <text x="2" y={i * 24 + 26} fontSize="11" fill={muted}>{label}</text>
          <rect x={start} y={i * 24 + 15} width={x(value) - start} height="14" rx="2" fill={outline ? 'none' : color} stroke={outline ? forest : undefined} />
          <text x={x(value) + 5} y={i * 24 + 26} fontSize="11" fill={muted}>{value.toFixed(1)}</text>
        </ChartPoint>
      ))}
      {reference !== undefined && <line x1={x(reference)} x2={x(reference)} y1="7" y2={rows.length * 24 + 8} stroke={stone} strokeDasharray="4 3" />}
    </Chart>
  )
}

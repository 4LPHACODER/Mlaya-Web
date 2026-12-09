import React from 'react'
import { Chart, ChartPoint, forest, muted, stone, sunset } from './Chart'

export function DivergingBars({ rows }: { rows: { label: string; value: number }[] }) {
  const center = 265
  const scale = 1.25
  return (
    <Chart title="Effect of model changes on MAE" description="Negative percentages indicate lower development MAE. Positive values indicate higher MAE." width={410} height={rows.length * 22 + 14}>
      <line x1={center} x2={center} y1="3" y2={rows.length * 22 + 3} stroke={stone} />
      {rows.map(({ label, value }, i) => (
        <ChartPoint key={label} label={`${label}: ${value}%`}>
          <text x="2" y={i * 22 + 17} fontSize="11" fill={muted}>{label}</text>
          <rect x={center + Math.min(0, value) * scale} y={i * 22 + 5} width={Math.abs(value) * scale} height="14" fill={value < 0 ? forest : sunset} />
          <text x={center + Math.max(value, 0) * scale + 5} y={i * 22 + 17} fontSize="10" fill={muted}>{value > 0 ? '+' : ''}{value}%</text>
        </ChartPoint>
      ))}
    </Chart>
  )
}

import React from 'react'
import { Chart, ChartPoint, forest, muted, stone, sunset } from './Chart'

export function ScatterLog({ points }: { points: { label: string; latency: number; mae: number; size: number }[] }) {
  const x = (latency: number) => 42 + (Math.log10(latency) + 2) / 4 * 274
  const y = (mae: number) => 151 - (mae - 200) / 650 * 130
  const frontier = [...points].sort((a, b) => a.latency - b.latency).filter((point, i, sorted) =>
    sorted.slice(0, i).every((candidate) => candidate.mae > point.mae))
  return (
    <Chart title="Accuracy versus latency" description="Latency is on a logarithmic scale. Bubble size represents the serialized model size." width={330} height={190}>
      {[200, 400, 600, 800].map((value) => <g key={value}>
        <line x1="41" x2="319" y1={y(value)} y2={y(value)} stroke={stone} />
        <text x="35" y={y(value) + 3} textAnchor="end" fontSize="10" fill={muted}>{value}</text>
      </g>)}
      {[.01, .1, 1, 10, 100].map((value) => <text key={value} x={x(value)} y="167" textAnchor="middle" fontSize="10" fill={muted}>{value}</text>)}
      <text x="6" y="12" fontSize="10" fill={muted}>Test MAE</text>
      <text x="179" y="185" textAnchor="middle" fontSize="11" fill={muted}>Latency (ms, log scale)</text>
      <polyline points={frontier.map((point) => `${x(point.latency)},${y(point.mae)}`).join(' ')} fill="none" stroke={forest} strokeDasharray="4 3" />
      {points.map((point) => <ChartPoint key={point.label} label={`${point.label}: ${point.latency} ms, ${point.mae} MAE, ${point.size} KiB`}>
        <circle cx={x(point.latency)} cy={y(point.mae)} r={3 + Math.sqrt(point.size) * .6} fill={point.label === 'Ridge' ? sunset : forest} fillOpacity=".75" stroke="var(--color-surface)" />
      </ChartPoint>)}
    </Chart>
  )
}

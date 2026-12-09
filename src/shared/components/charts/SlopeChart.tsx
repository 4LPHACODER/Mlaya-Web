import React from 'react'
import { Chart, ChartPoint, forest, muted, stone, sunset } from './Chart'

export function SlopeChart({ rows }: { rows: { label: string; selection: number; test: number }[] }) {
  const y = (rank: number) => 22 + rank * 12
  return (
    <Chart title="Model ranks from selection to test" description="Rank one has the lowest MAE. Models with equal reported MAE share a rank." width={320} height={190}>
      <text x="45" y="15" fill={muted} fontSize="11">Selection rank</text>
      <text x="225" y="15" fill={muted} fontSize="11">Test rank</text>
      {[1, 4, 8, 12].map((rank) => <g key={rank}><text x="40" y={y(rank) + 3} fontSize="10" fill={muted}>{rank}</text><text x="274" y={y(rank) + 3} fontSize="10" fill={muted}>{rank}</text></g>)}
      {rows.map(({ label, selection, test }) => {
        const color = label === 'ETS' ? forest : label === 'Ridge' ? sunset : stone
        const highlighted = label === 'ETS' || label === 'Ridge'
        return <ChartPoint key={label} label={`${label}: rank ${selection} to ${test}`}>
          <line x1="70" y1={y(selection)} x2="251" y2={y(test)} stroke={color} strokeWidth={highlighted ? 3 : 2} />
          <circle cx="70" cy={y(selection)} r="3" fill={color} /><circle cx="251" cy={y(test)} r="3" fill={color} />
        </ChartPoint>
      })}
    </Chart>
  )
}

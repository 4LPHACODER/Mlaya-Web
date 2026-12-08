import React, { useState } from 'react'
import { AlertTriangle, RotateCcw, Table } from 'lucide-react'
import { exampleSeries, ILLUSTRATIVE_LABEL } from '../../data/forecastExamples'
import { cn } from '../../utils/cn'

/** SVG line chart for the illustrative series, with series toggles, focusable points, tooltip and a data table. */
const W = 640
const H = 300
const PAD = { l: 48, r: 16, t: 20, b: 40 }
const MAX = 80

export function ArrivalForecastChart() {
  const [showHistory, setShowHistory] = useState(true)
  const [showForecast, setShowForecast] = useState(true)
  const [showTable, setShowTable] = useState(false)
  const [hover, setHover] = useState<number | null>(null)

  const n = exampleSeries.length
  const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / (n - 1)
  const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b)
  const boundary = exampleSeries.findIndex((p) => p.kind === 'forecast') - 1
  const line = (from: number, to: number) =>
    exampleSeries
      .slice(from, to + 1)
      .map((p, k) => `${k ? 'L' : 'M'}${x(from + k)} ${y(p.value)}`)
      .join(' ')
  const hp = hover !== null ? exampleSeries[hover] : null

  return (
    <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-4 sm:p-8">
      <p role="note" className="flex items-start gap-2 rounded-[var(--radius-control)] bg-warning-soft px-3 py-2 text-small font-semibold text-warning">
        <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
        {ILLUSTRATIVE_LABEL}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Toggle on={showHistory} onClick={() => setShowHistory((v) => !v)} swatch="bg-forest">
          Past records
        </Toggle>
        <Toggle on={showForecast} onClick={() => setShowForecast((v) => !v)} swatch="bg-sunset" dashed>
          Estimate
        </Toggle>
        <Toggle on={showTable} onClick={() => setShowTable((v) => !v)} icon={<Table aria-hidden className="size-4" />}>
          Data table
        </Toggle>
        <button
          type="button"
          onClick={() => {
            setShowHistory(true)
            setShowForecast(true)
            setShowTable(false)
            setHover(null)
          }}
          className="inline-flex min-h-10 items-center gap-1.5 px-2 text-small font-semibold text-muted hover:text-ink"
        >
          <RotateCcw aria-hidden className="size-4" /> Reset view
        </button>
      </div>

      <div className="relative mt-4 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="afc-t afc-d" className="h-auto w-full min-w-[480px]">
          <title id="afc-t">Illustrative arrival estimate chart</title>
          <desc id="afc-d">
            Example index values for periods P1 to P9 as past records, then P10 to P12 as an estimate beyond a forecast boundary. Not MLAYA data.
          </desc>
          {[0, 20, 40, 60, 80].map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--color-stone)" />
              <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--color-muted)">
                {v}
              </text>
            </g>
          ))}
          <rect x={x(boundary)} y={PAD.t} width={x(n - 1) - x(boundary)} height={H - PAD.t - PAD.b} fill="var(--color-sand-soft)" opacity="0.6" />
          <line x1={x(boundary)} x2={x(boundary)} y1={PAD.t - 6} y2={H - PAD.b} stroke="var(--color-earth)" strokeDasharray="4 4" />
          <text x={x(boundary) + 6} y={PAD.t + 6} fontSize="11" fill="var(--color-earth)">
            Forecast boundary
          </text>
          {showHistory && <path d={line(0, boundary)} fill="none" stroke="var(--color-forest)" strokeWidth="2.5" />}
          {showForecast && <path d={line(boundary, n - 1)} fill="none" stroke="var(--color-sunset)" strokeWidth="2.5" strokeDasharray="7 5" />}
          {exampleSeries.map((p, i) => {
            const visible = p.kind === 'history' ? showHistory : showForecast
            if (!visible) return null
            return (
              <circle
                key={p.period}
                cx={x(i)}
                cy={y(p.value)}
                r={hover === i ? 6 : 4}
                fill={p.kind === 'history' ? 'var(--color-forest)' : 'var(--color-surface)'}
                stroke={p.kind === 'history' ? 'var(--color-forest)' : 'var(--color-sunset)'}
                strokeWidth="2"
                tabIndex={0}
                role="button"
                aria-label={`${p.period}, ${p.kind === 'history' ? 'past record' : 'estimate'}, example value ${p.value}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="cursor-pointer outline-none focus-visible:stroke-[var(--color-focus)]"
              />
            )
          })}
          {exampleSeries.map((p, i) => (
            <text key={p.period} x={x(i)} y={H - PAD.b + 18} textAnchor="middle" fontSize="11" fill="var(--color-muted)">
              {p.period}
            </text>
          ))}
          <text x={(W + PAD.l) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill="var(--color-muted)">
            Example period
          </text>
          <text x={12} y={H / 2} fontSize="11" fill="var(--color-muted)" transform={`rotate(-90 12 ${H / 2})`} textAnchor="middle">
            Example index (no units)
          </text>
        </svg>
        <p aria-live="polite" className="mt-2 min-h-6 text-small text-ink">
          {hp && (
            <>
              <span className="font-semibold">{hp.period}</span> · {hp.kind === 'history' ? 'Past record' : 'Estimate'} · example value {hp.value}
            </>
          )}
        </p>
      </div>

      {showTable && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-small">
            <caption className="pb-2 text-left text-caption text-muted">{ILLUSTRATIVE_LABEL}</caption>
            <thead>
              <tr className="border-b border-stone-strong text-muted">
                <th scope="col" className="py-2 font-semibold">Period</th>
                <th scope="col" className="py-2 font-semibold">Type</th>
                <th scope="col" className="py-2 text-right font-semibold">Example value</th>
              </tr>
            </thead>
            <tbody>
              {exampleSeries.map((p) => (
                <tr key={p.period} className="border-b border-stone">
                  <th scope="row" className="py-2 font-medium">{p.period}</th>
                  <td className="py-2">{p.kind === 'history' ? 'Past record' : 'Estimate'}</td>
                  <td className="py-2 text-right tabular-nums">{p.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 border-t border-stone pt-4 text-caption font-normal text-muted">
        Source: none — example values. Last updated: not applicable. No uncertainty interval is shown because none has been supplied.
      </p>
    </div>
  )
}

function Toggle({ on, onClick, children, swatch, dashed, icon }: { on: boolean; onClick: () => void; children: React.ReactNode; swatch?: string; dashed?: boolean; icon?: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] border px-3 text-small font-medium transition-colors duration-150',
        on ? 'border-forest bg-sage-soft text-ink' : 'border-stone-strong text-muted hover:text-ink',
      )}
    >
      {icon ?? <span aria-hidden className={cn('h-0.5 w-5', swatch, dashed && 'bg-[length:6px_2px] opacity-90')} />}
      {children}
      <span className="sr-only">{on ? '(shown)' : '(hidden)'}</span>
    </button>
  )
}

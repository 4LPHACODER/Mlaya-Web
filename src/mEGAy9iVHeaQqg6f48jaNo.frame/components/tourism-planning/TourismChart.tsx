import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../../shared/utils/cn'
import { formatCount, formatSigned, monthLabel, type ChartRow, type SeriesSpec, type SeriesStyle } from './tourismPlanningModel'

/**
 * Showcase-local SVG plots. The SVG is drawn at its measured pixel width (no viewBox scaling),
 * so tick labels stay at a true 13 px on a phone and on a laptop. Values come only from the
 * model; null stays null (gaps, never interpolated), and no plot draws an uncertainty band.
 */

export type ChartKind = 'line' | 'grouped' | 'diverging'
export type Annotation = { month: string; seriesId: string; text: string; position: 'above' | 'below' | 'right' }

type Props = {
  title: string
  description: string
  kind: ChartKind
  rows: readonly ChartRow[]
  series: readonly SeriesSpec[]
  /** Reserved plot height in CSS px. */
  height?: number
  maxTicks?: number
  boundaryBefore?: string
  boundaryLabel?: string
  selectedMonth?: string
  reference?: { value: number; label: string }
  annotations?: readonly Annotation[]
  /** Text for a month that has no value in a recorded series. */
  unavailableText?: string
  className?: string
}

const FONT = 13
const colors = {
  recorded: 'var(--color-forest)',
  estimate: 'var(--color-sunset-text)',
  baseline: 'var(--color-muted)',
  reference: 'var(--color-muted)',
  grid: 'var(--color-stone)',
  axis: 'var(--color-stone-strong)',
  text: 'var(--color-muted)',
  ink: 'var(--color-ink)',
  earth: 'var(--color-earth)',
  positive: 'var(--color-forest)',
  negative: 'var(--color-earth)',
  surface: 'var(--color-surface)',
  sand: 'var(--color-sand)',
}

const dash: Record<SeriesStyle, string | undefined> = { recorded: undefined, estimate: '7 5', baseline: '2 4', reference: '5 4' }

/* ── Measurement ── */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(Math.floor(el.getBoundingClientRect().width))
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/* ── Scales ── */
function niceDomain(min: number, max: number, zero: boolean) {
  if (zero) min = Math.min(0, min)
  const steps = [250, 500, 1000, 2000, 2500, 5000, 10000]
  const step = steps.find((s) => Math.ceil(max / s) - Math.floor(min / s) <= 5) ?? 10000
  let lo = Math.floor(min / step) * step
  let hi = Math.ceil(max / step) * step
  if (!zero && min - lo < step * 0.3) lo -= step
  if (hi - max < step * 0.3) hi += step
  if (zero) lo = Math.min(0, lo)
  const ticks: number[] = []
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(v)
  return { lo, hi, ticks }
}

const compactK = (v: number) => (v === 0 ? '0' : `${Number((v / 1000).toFixed(1))}k`)

export function shortMonth(month: string, withYear: boolean) {
  const name = monthLabel(month).slice(0, 3)
  return withYear ? `${name} ’${month.slice(2, 4)}` : name
}

function tickIndices(n: number, max: number) {
  if (n <= max) return Array.from({ length: n }, (_, i) => i)
  return Array.from({ length: max }, (_, k) => Math.round((k * (n - 1)) / (max - 1)))
}

/* ── Legend ── */
export function SeriesSwatch({ style }: { style: SeriesStyle }) {
  const c = colors[style]
  return (
    <svg aria-hidden width="28" height="14" className="shrink-0 overflow-visible">
      <line x1="1" x2="27" y1="7" y2="7" stroke={c} strokeWidth={style === 'recorded' ? 2.5 : 2} strokeDasharray={dash[style]} />
      {style === 'recorded' && <circle cx="14" cy="7" r="4" fill={c} />}
      {style === 'estimate' && <circle cx="14" cy="7" r="4" fill={colors.surface} stroke={c} strokeWidth="2" />}
      {style === 'baseline' && <rect x="10.5" y="3.5" width="7" height="7" fill={c} />}
    </svg>
  )
}

export function ChartLegend({ items, className }: { items: readonly { label: string; style: SeriesStyle }[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-4 gap-y-1.5 text-caption font-normal text-ink', className)} aria-label="Legend">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <SeriesSwatch style={item.style} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}

/* ── Chart ── */
export function TourismChart({
  title,
  description,
  kind,
  rows,
  series,
  height = 200,
  maxTicks = 5,
  boundaryBefore,
  boundaryLabel,
  selectedMonth,
  reference,
  annotations = [],
  unavailableText = 'Exact count unavailable in this showcase',
  className,
}: Props) {
  const id = useId()
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    if (hover === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setHover(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [hover])

  const known = rows.flatMap((r) => series.map((s) => r.values[s.id])).filter((v): v is number => typeof v === 'number')
  const n = rows.length
  const multiYear = new Set(rows.map((r) => r.month.slice(0, 4))).size > 1

  /* Detail text for the hovered or committed month. */
  const detailIndex = hover ?? (selectedMonth ? rows.findIndex((r) => r.month === selectedMonth) : -1)
  const detailRow = detailIndex >= 0 ? rows[detailIndex] : undefined
  const detail = detailRow
    ? `${monthLabel(detailRow.month)} · ` +
      series
        .map((s) => {
          const v = detailRow.values[s.id]
          if (typeof v === 'number') return `${s.label}: ${kind === 'diverging' ? formatSigned(v) : `${formatCount(v)} arrivals`}`
          return s.style === 'recorded' || kind === 'grouped' ? `${s.label}: ${unavailableText}` : null
        })
        .filter(Boolean)
        .join(' · ')
    : null

  if (known.length === 0) {
    return (
      <div className={cn('rounded-[var(--radius-control)] border border-dashed border-stone-strong p-4 text-small text-muted', className)}>
        <p className="font-semibold text-ink">{title}</p>
        <p>No exact values are available for this view in the showcase.</p>
      </div>
    )
  }

  const m = { l: 40, r: 12, t: boundaryBefore || annotations.some((a) => a.position === 'above') ? 24 : 12, b: 26 }
  const plotW = Math.max(width - m.l - m.r, 10)
  const plotH = height - m.t - m.b
  const band = plotW / Math.max(n, 1)
  const xc = (i: number) => m.l + band * (i + 0.5)

  const domain =
    kind === 'diverging'
      ? (() => {
          const ext = Math.max(10, Math.ceil(Math.max(...known.map(Math.abs)) / 10) * 10)
          return { lo: -ext, hi: ext, ticks: [-ext, 0, ext] }
        })()
      : niceDomain(Math.min(...known, reference?.value ?? Infinity), Math.max(...known, reference?.value ?? -Infinity), kind === 'grouped')
  const y = (v: number) => m.t + plotH * (1 - (v - domain.lo) / (domain.hi - domain.lo || 1))
  const yFmt = kind === 'diverging' ? (v: number) => (v === 0 ? '0' : formatSigned(v)) : compactK

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const i = Math.floor((e.clientX - rect.left - m.l) / band)
    setHover(i >= 0 && i < n ? i : null)
  }

  const boundaryIndex = boundaryBefore ? rows.findIndex((r) => r.month === boundaryBefore) : -1
  const selIndex = selectedMonth ? rows.findIndex((r) => r.month === selectedMonth) : -1
  const ticks = tickIndices(n, maxTicks)

  return (
    <div className={cn('min-w-0', className)}>
      <div ref={ref} style={{ height }} className="relative w-full">
        {width > 0 && (
          <svg
            role="img"
            aria-labelledby={`${id}-t ${id}-d`}
            width={width}
            height={height}
            className="absolute inset-0 touch-pan-y select-none overflow-visible"
            onPointerMove={onPointerMove}
            onPointerLeave={() => setHover(null)}
            style={{ fontSize: FONT, fontFamily: 'var(--font-sans)' }}
          >
            <title id={`${id}-t`}>{title}</title>
            <desc id={`${id}-d`}>{description}</desc>

            {/* gridlines + y labels */}
            {domain.ticks.map((t) => (
              <g key={t} aria-hidden>
                <line x1={m.l} x2={m.l + plotW} y1={y(t)} y2={y(t)} stroke={t === 0 && kind !== 'line' ? colors.ink : colors.grid} strokeWidth={t === 0 && kind !== 'line' ? 1.25 : 1} />
                <text x={m.l - 6} y={y(t) + 4} textAnchor="end" fill={colors.text}>
                  {yFmt(t)}
                </text>
              </g>
            ))}

            {/* hover / selection column */}
            {[selIndex, hover ?? -1].filter((i, k, a) => i >= 0 && a.indexOf(i) === k).map((i) => (
              <rect key={`col-${i}`} aria-hidden x={xc(i) - band / 2} y={m.t} width={band} height={plotH} fill={colors.sand} opacity={i === hover ? 0.12 : 0.2} />
            ))}

            {/* boundary */}
            {boundaryIndex > 0 && (
              <g aria-hidden>
                <line x1={xc(boundaryIndex) - band / 2} x2={xc(boundaryIndex) - band / 2} y1={m.t - 6} y2={m.t + plotH} stroke={colors.earth} strokeDasharray="4 3" strokeWidth="1.5" />
                {boundaryLabel && (
                  <text
                    x={xc(boundaryIndex) - band / 2 + (boundaryIndex > n * 0.6 ? -5 : 5)}
                    y={m.t - 10}
                    textAnchor={boundaryIndex > n * 0.6 ? 'end' : 'start'}
                    fill={colors.earth}
                    fontWeight={600}
                  >
                    {boundaryLabel}
                  </text>
                )}
              </g>
            )}

            {/* reference line */}
            {reference && kind === 'line' && (
              <line aria-hidden x1={m.l} x2={m.l + plotW} y1={y(reference.value)} y2={y(reference.value)} stroke={colors.reference} strokeDasharray={dash.reference} strokeWidth="1.5" />
            )}

            {kind === 'line' &&
              series.map((s) => {
                const c = colors[s.style]
                const pts = rows.map((r, i) => ({ i, v: r.values[s.id] }))
                const d = pts
                  .map(({ i, v }, k) => (typeof v === 'number' ? `${k > 0 && typeof pts[k - 1].v === 'number' ? 'L' : 'M'}${xc(i)},${y(v)}` : ''))
                  .join('')
                return (
                  <g key={s.id} aria-hidden>
                    <path d={d} fill="none" stroke={c} strokeWidth={s.style === 'recorded' ? 2.5 : 2} strokeDasharray={dash[s.style]} strokeLinejoin="round" />
                    {pts.map(({ i, v }) => {
                      if (typeof v !== 'number') return null
                      const big = i === selIndex || i === hover
                      const r = big ? 5.5 : 4
                      if (s.style === 'baseline') return <rect key={i} x={xc(i) - r + 0.5} y={y(v) - r + 0.5} width={2 * r - 1} height={2 * r - 1} fill={c} />
                      if (s.style === 'estimate') return <circle key={i} cx={xc(i)} cy={y(v)} r={r} fill={colors.surface} stroke={c} strokeWidth="2" />
                      return <circle key={i} cx={xc(i)} cy={y(v)} r={r} fill={c} stroke={big ? colors.surface : 'none'} strokeWidth="1.5" />
                    })}
                  </g>
                )
              })}

            {kind === 'grouped' &&
              rows.map((r, i) => {
                const w = Math.min(band * 0.34, 28)
                return series.map((s, k) => {
                  const v = r.values[s.id]
                  const x = xc(i) + (k - series.length / 2) * (w + 2) + 1
                  if (typeof v !== 'number')
                    return (
                      <text key={`${r.month}-${s.id}`} aria-hidden x={x + w / 2} y={y(0) - 5} textAnchor="middle" fill={colors.text}>
                        –
                      </text>
                    )
                  return (
                    <rect
                      key={`${r.month}-${s.id}`}
                      aria-hidden
                      x={x}
                      y={y(v)}
                      width={w}
                      height={Math.max(y(0) - y(v), 1)}
                      rx="2"
                      fill={s.style === 'recorded' ? colors.recorded : colors.sand}
                    />
                  )
                })
              })}

            {kind === 'diverging' &&
              rows.map((r, i) => {
                const v = r.values[series[0].id]
                if (typeof v !== 'number') return null
                const w = Math.min(band * 0.55, 34)
                const top = Math.min(y(v), y(0))
                const h = Math.max(Math.abs(y(v) - y(0)), 1)
                return (
                  <g key={r.month} aria-hidden>
                    <rect x={xc(i) - w / 2} y={top} width={w} height={h} rx="2" fill={v >= 0 ? colors.positive : colors.negative} />
                    <text x={xc(i)} y={v >= 0 ? top - 5 : top + h + FONT + 1} textAnchor="middle" fill={colors.ink} fontWeight={600}>
                      {formatSigned(v)}
                    </text>
                  </g>
                )
              })}

            {/* annotations */}
            {kind === 'line' &&
              annotations.map((a) => {
                const i = rows.findIndex((r) => r.month === a.month)
                const v = i >= 0 ? rows[i].values[a.seriesId] : null
                if (typeof v !== 'number') return null
                const right = a.position === 'right'
                const nearRight = xc(i) > m.l + plotW - 70
                return (
                  <text
                    key={`${a.month}-${a.text}`}
                    aria-hidden
                    x={right ? xc(i) + 9 : xc(i)}
                    y={a.position === 'above' ? y(v) - 10 : a.position === 'below' ? y(v) + FONT + 8 : y(v) + 4}
                    textAnchor={right ? 'start' : nearRight ? 'end' : 'middle'}
                    fill={colors.ink}
                    fontWeight={600}
                    stroke={colors.surface}
                    strokeWidth="4"
                    paintOrder="stroke"
                  >
                    {a.text}
                  </text>
                )
              })}

            {/* x ticks */}
            {ticks.map((i) => (
              <text key={rows[i].month} aria-hidden x={xc(i)} y={height - 7} textAnchor="middle" fill={colors.text}>
                {shortMonth(rows[i].month, multiYear && (i === 0 || i === ticks[ticks.length - 1] || rows[i].month.endsWith('-01')))}
              </text>
            ))}
          </svg>
        )}
      </div>
      <p className="mt-1 min-h-[2.6em] text-caption font-normal text-muted" aria-hidden={hover !== null ? true : undefined}>
        {detail ?? ' '}
      </p>
    </div>
  )
}

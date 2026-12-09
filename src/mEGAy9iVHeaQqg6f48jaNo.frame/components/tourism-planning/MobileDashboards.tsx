import React, { useId } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CircleDashed,
  Equal,
  Hotel,
  Info,
  Package,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '../../../shared/utils/cn'
import { ChartLegend, TourismChart } from './TourismChart'
import {
  DEFAULT_DEMAND_MONTH,
  DEFAULT_PLAN_MONTH,
  formatCount,
  monthLabel,
  type DemandLevel,
  type ForecastPeriod,
  type Observation,
  type PlanningDecision,
  type SeasonMode,
  type TourismModel,
} from './tourismPlanningModel'

/* ── Shared parts (also used by the laptop view) ────────────────────────── */

const levelStyle: Record<DemandLevel, { icon: LucideIcon; className: string; text: string }> = {
  Busier: { icon: ArrowUpRight, className: 'bg-forest-dark text-on-dark border-forest-dark', text: 'Busier' },
  Typical: { icon: Equal, className: 'bg-sage-soft text-ink border-sage', text: 'Typical' },
  Quieter: { icon: ArrowDownRight, className: 'bg-surface text-earth border-earth', text: 'Quieter' },
  Unavailable: { icon: CircleDashed, className: 'bg-surface text-ink border-stone-strong border-dashed', text: 'Unavailable' },
}

export const hatch = {
  backgroundImage: 'repeating-linear-gradient(135deg, var(--color-stone) 0 4px, transparent 4px 8px)',
}

export function StatusBadge({ level, note, className }: { level: DemandLevel; note?: string; className?: string }) {
  const s = levelStyle[level]
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-2 gap-y-1', className)}>
      <span className={cn('inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-small font-semibold', s.className)}>
        <s.icon aria-hidden strokeWidth={2} className="size-4" />
        {s.text}
      </span>
      {note && <span className="text-caption font-normal text-muted">{note}</span>}
    </span>
  )
}

export function LevelLegend({ className }: { className?: string }) {
  return (
    <ul aria-label="Demand status legend" className={cn('flex flex-wrap gap-x-3 gap-y-1.5 text-caption font-normal text-ink', className)}>
      {(['Busier', 'Typical', 'Quieter', 'Unavailable'] as const).map((level) => {
        const s = levelStyle[level]
        return (
          <li key={level} className="flex items-center gap-1.5">
            <span
              className={cn('inline-flex size-5 items-center justify-center rounded border', s.className)}
              style={level === 'Unavailable' ? hatch : undefined}
            >
              <s.icon aria-hidden strokeWidth={2} className="size-3.5" />
            </span>
            {level}
          </li>
        )
      })}
    </ul>
  )
}

const compactSelectClass =
  'mt-0.5 block min-h-9 w-full min-w-0 rounded-[var(--radius-control)] border border-stone-strong bg-surface px-2 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
const selectClass =
  'mt-1 block min-h-11 w-full min-w-0 rounded-[var(--radius-control)] border border-stone-strong bg-surface px-3 text-[0.9375rem] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export function MonthSelect({
  label,
  value,
  months,
  onChange,
  describe,
  className,
  compact,
}: {
  label: string
  value: string
  months: readonly string[]
  onChange: (month: string) => void
  describe?: (month: string) => string
  className?: string
  compact?: boolean
}) {
  const id = useId()
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={id} className={compact ? 'text-caption font-semibold text-ink' : 'text-small font-semibold text-ink'}>
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={compact ? compactSelectClass : selectClass}>
        {months.map((m) => (
          <option key={m} value={m}>
            {monthLabel(m)}
            {describe ? ` — ${describe(m)}` : ''}
          </option>
        ))}
      </select>
    </div>
  )
}

export function PeriodSelect({
  label,
  value,
  model,
  onChange,
  className,
  compact,
}: {
  label: string
  value: ForecastPeriod
  model: TourismModel
  onChange: (period: ForecastPeriod) => void
  className?: string
  compact?: boolean
}) {
  const id = useId()
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={id} className={compact ? 'text-caption font-semibold text-ink' : 'text-small font-semibold text-ink'}>
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as ForecastPeriod)} className={compact ? compactSelectClass : selectClass}>
        {(['test', 'projection'] as const).map((p) => (
          <option key={p} value={p}>
            {model.forecastViews[p].label}
          </option>
        ))}
      </select>
    </div>
  )
}

export const decisionIcons: Record<PlanningDecision, LucideIcon> = {
  staffing: Users,
  accommodation: Hotel,
  supplies: Package,
  facilities: Building2,
  capacity: ShieldCheck,
  seasonal: CalendarDays,
}

const observedMonthDescription = (model: TourismModel) => (m: string) => {
  const o = model.getObservation(m)
  return o?.total == null ? 'count unavailable' : `${formatCount(o.total)} · ${o.level}`
}

/** 2025 demand calendar: a native button per month; details render in the adjacent line. */
export function SeasonCalendar({
  cells,
  selected,
  onSelect,
  columns = 3,
}: {
  cells: readonly Observation[]
  selected: string
  onSelect: (month: string) => void
  columns?: 3 | 12
}) {
  const current = cells.find((c) => c.month === selected) ?? cells[0]
  return (
    <div>
      <div
        role="group"
        aria-label="2025 demand calendar"
        className={cn('grid gap-1.5', columns === 3 ? 'grid-cols-3' : 'grid-cols-6 @min-[44rem]:grid-cols-12')}
      >
        {cells.map((c) => {
          const s = levelStyle[c.level]
          const isSel = c.month === current.month
          return (
            <button
              key={c.month}
              type="button"
              aria-pressed={isSel}
              aria-label={`${c.label}: ${c.total === null ? 'count unavailable' : `${formatCount(c.total)} arrivals, ${c.level}`}`}
              onClick={() => onSelect(c.month)}
              style={c.level === 'Unavailable' ? hatch : undefined}
              className={cn(
                'flex flex-col justify-center rounded-[var(--radius-control)] border px-2 py-1 text-small transition-shadow duration-150',
                columns === 3 ? 'min-h-11 items-start text-left' : 'min-h-10 items-center text-center',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
                s.className,
                isSel && 'ring-2 ring-sunset-text ring-offset-1 ring-offset-surface',
              )}
            >
              <span className="font-semibold leading-tight">{c.label.slice(0, 3)}</span>
              <span className="flex items-center gap-1 text-caption font-normal leading-tight">
                {c.level === 'Unavailable' ? (
                  <span aria-hidden>–</span>
                ) : (
                  <s.icon aria-hidden strokeWidth={2} className="size-3.5" />
                )}
                {columns === 3 && <span aria-hidden>{c.level === 'Unavailable' ? 'n/a' : c.level}</span>}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-1.5 min-h-[1.5em] text-small text-ink">
        <span className="font-semibold">{current.label}</span> ·{' '}
        {current.total === null ? 'Monthly count unavailable' : `${formatCount(current.total)} arrivals · ${current.level}`}
      </p>
    </div>
  )
}

/* ── Phone chrome ───────────────────────────────────────────────────────── */

function PhoneScreen({ title, scope, children }: { title: string; scope: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-stone bg-surface px-3.5 pb-2.5 pt-2">
        <p aria-hidden className="text-caption font-semibold text-forest">
          MLAYA · Arrivals
        </p>
        <h4 className="font-display text-base font-semibold leading-snug text-forest-dark">{title}</h4>
        <p className="truncate text-caption font-normal text-muted">{scope}</p>
      </div>
      <div
        tabIndex={0}
        aria-label={`${title} content`}
        role="group"
        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overflow-x-hidden overscroll-contain bg-ivory/50 px-3.5 py-3.5 text-[0.9375rem] text-ink [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  )
}

function BigValue({ value, label, tone = 'ink' }: { value: string; label: string; tone?: 'ink' | 'estimate' }) {
  return (
    <div className="min-w-0">
      <p className={cn('font-display text-[1.875rem] font-bold leading-none tabular-nums', tone === 'estimate' ? 'text-sunset-text' : 'text-forest-dark')}>{value}</p>
      <p className="mt-1 text-small text-muted">{label}</p>
    </div>
  )
}

/* ── 1 · Visitor Demand Overview ───────────────────────────────────────── */

export function VisitorDemandDashboard({ model, month }: { model: TourismModel; month: string }) {
  const o = model.getObservation(month)!
  const { summary } = model
  const rows = model.observations.map((x) => ({ month: x.month, values: { recorded: x.total } }))
  return (
    <PhoneScreen title="Visitor Demand Overview" scope={`Tandag City · ${summary.coverage}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        {o.total === null ? (
          <BigValue value="–" label={`${o.label} · Monthly count unavailable`} />
        ) : (
          <BigValue value={formatCount(o.total)} label={`recorded in ${o.label}`} />
        )}
        {o.total !== null && <StatusBadge level={o.level} />}
      </div>
      <div className="flex items-baseline justify-between gap-2 border-t border-stone pt-3">
        <span className="text-small text-muted">Monthly average</span>
        <span className="font-display text-[1.375rem] font-bold tabular-nums text-ink">{formatCount(summary.mean)}</span>
      </div>
      <div>
        <TourismChart
          kind="line"
          title={`Recorded monthly arrivals, ${summary.coverage}`}
          description={`Line of recorded arrivals with gaps for months without an exact count in this showcase. Peak ${formatCount(summary.peak.total)} in ${summary.peak.label}; low ${formatCount(summary.low.total)} in ${summary.low.label}. Dashed line marks the ${formatCount(summary.mean)} monthly average.`}
          rows={rows}
          series={[{ id: 'recorded', label: 'Recorded arrivals', style: 'recorded' }]}
          reference={{ value: summary.mean, label: 'Monthly average' }}
          annotations={[
            { month: summary.peak.month, seriesId: 'recorded', text: 'Peak', position: 'above' },
            { month: summary.low.month, seriesId: 'recorded', text: 'Low', position: 'right' },
          ]}
          selectedMonth={month}
          height={180}
          maxTicks={3}
        />
        <ChartLegend
          items={[
            { label: 'Recorded', style: 'recorded' },
            { label: 'Average', style: 'reference' },
          ]}
        />
      </div>
      <dl className="grid grid-cols-2 gap-3 text-small">
        <div>
          <dt className="text-muted">Peak</dt>
          <dd className="font-semibold tabular-nums">
            {formatCount(summary.peak.total)} · {summary.peak.label.replace(' 20', ' ’')}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Low</dt>
          <dd className="font-semibold tabular-nums">
            {formatCount(summary.low.total)} · {summary.low.label.replace(' 20', ' ’')}
          </dd>
        </div>
      </dl>
      <div className="border-t border-stone pt-3">
        <p className="text-small font-semibold">Visitor mix, whole study window</p>
        <ul className="mt-2 flex flex-col gap-2 text-small">
          {[
            ['Domestic', summary.domesticShare, 'bg-forest'],
            ['Foreign', summary.foreignShare, 'bg-sunset-text'],
          ].map(([label, share, bar]) => (
            <li key={label as string} className="grid grid-cols-[5rem_1fr_3rem] items-center gap-2">
              <span>{label}</span>
              <span aria-hidden className="h-2 rounded-full bg-stone">
                <span className={cn('block h-2 rounded-full', bar as string)} style={{ width: `${share}%`, minWidth: 1 }} />
              </span>
              <span className="text-right font-semibold tabular-nums">{share as number}%</span>
            </li>
          ))}
        </ul>
      </div>
    </PhoneScreen>
  )
}

/* ── 2 · Tourist Arrival Forecasting ───────────────────────────────────── */

export function ArrivalForecastDashboard({
  model,
  period,
  month,
  onPeriodChange,
  onMonthChange,
}: {
  model: TourismModel
  period: ForecastPeriod
  month: string
  onPeriodChange: (p: ForecastPeriod) => void
  onMonthChange: (m: string) => void
}) {
  const view = model.forecastViews[period]
  const d = model.getForecastDetail(period, month)
  const phoneSeries = view.series.filter((s) => s.style !== 'baseline')
  return (
    <PhoneScreen title="Tourist Arrival Forecasting" scope={`Tandag City · ${view.label}`}>
      <div className="grid gap-3">
        <PeriodSelect label="Forecast period" value={period} model={model} onChange={onPeriodChange} />
        <MonthSelect label="Target month" value={d.month} months={view.months} onChange={onMonthChange} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <BigValue value={formatCount(d.estimate)} label={d.estimateLabel} tone="estimate" />
        {d.recorded === null ? <BigValue value="–" label="Recorded: unavailable here" /> : <BigValue value={formatCount(d.recorded)} label="Recorded" />}
      </div>
      <div>
        <TourismChart
          kind="line"
          title={view.caption}
          description={`${phoneSeries.map((s) => s.label).join(' and ')}. A dashed vertical line marks where ${period === 'test' ? 'the research test starts, between Mar and Apr 2026' : 'the study projections start, between Jun and Jul 2026'}. No uncertainty band is drawn.`}
          rows={view.rows}
          series={phoneSeries}
          boundaryBefore={view.boundaryBefore}
          boundaryLabel={view.boundaryLabel}
          selectedMonth={d.month}
          height={180}
          maxTicks={period === 'test' ? 4 : 3}
          unavailableText="unavailable here"
        />
        <ChartLegend items={phoneSeries.map((s) => ({ label: s.label, style: s.style }))} />
      </div>
      <StatusBadge level={d.level} note="Showcase threshold" />
      <p className="flex gap-2 text-small text-ink">
        <Info aria-hidden strokeWidth={1.75} className="mt-0.5 size-[18px] shrink-0 text-info" />
        Prediction intervals unavailable
      </p>
    </PhoneScreen>
  )
}

/* ── 3 · Seasonal Tourism Intelligence ─────────────────────────────────── */

export function SeasonalIntelligenceDashboard({
  model,
  seasonMode,
  onSeasonModeChange,
  calendarMonth,
  onCalendarMonthChange,
}: {
  model: TourismModel
  seasonMode: SeasonMode
  onSeasonModeChange: (mode: SeasonMode) => void
  calendarMonth: string
  onCalendarMonthChange: (month: string) => void
}) {
  const name = useId()
  const { summary } = model
  return (
    <PhoneScreen title="Seasonal Tourism Intelligence" scope="Tandag City · observed within this record">
      <dl className="grid grid-cols-2 gap-3">
        <div>
          <dt className="text-small text-muted">Peak · {summary.peak.label}</dt>
          <dd className="font-display text-[1.5rem] font-bold tabular-nums text-forest-dark">{formatCount(summary.peak.total)}</dd>
        </div>
        <div>
          <dt className="text-small text-muted">Low · {summary.low.label}</dt>
          <dd className="font-display text-[1.5rem] font-bold tabular-nums text-forest-dark">{formatCount(summary.low.total)}</dd>
        </div>
      </dl>
      <fieldset>
        <legend className="text-small font-semibold">Seasonal view</legend>
        <div className="mt-1 grid grid-cols-2 gap-1 rounded-[var(--radius-button)] border border-stone-strong bg-surface p-1">
          {(
            [
              ['yoy', 'Year over year'],
              ['calendar', 'Demand calendar'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={cn(
                'flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] px-2 text-center text-small font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus',
                seasonMode === value ? 'bg-forest-dark text-on-dark' : 'text-ink hover:bg-sage-soft',
              )}
            >
              <input type="radio" name={name} value={value} checked={seasonMode === value} onChange={() => onSeasonModeChange(value)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {seasonMode === 'yoy' ? (
        <div>
          <p className="text-small font-semibold">Jan–Jun 2026 vs same month 2025</p>
          <TourismChart
            kind="diverging"
            title="Year-over-year change in arrivals, January to June 2026"
            description="Bars above zero mark months with more arrivals than in 2025; bars below zero mark fewer. Jan −7%, Feb −4%, Mar −18%, Apr +18%, May +9%, Jun −3%."
            rows={model.seasonRows.map((r) => ({ month: r.key2026, values: { change: r.change } }))}
            series={[{ id: 'change', label: 'Change vs 2025', style: 'recorded' }]}
            height={190}
            maxTicks={6}
          />
        </div>
      ) : (
        <div>
          <p className="mb-2 text-small font-semibold">2025 demand calendar</p>
          <SeasonCalendar cells={model.calendar2025} selected={calendarMonth} onSelect={onCalendarMonthChange} />
          <LevelLegend className="mt-1" />
        </div>
      )}
    </PhoneScreen>
  )
}

/* ── 4 · Operational Planning ──────────────────────────────────────────── */

export function OperationalPlanningDashboard({ model, month, onMonthChange }: { model: TourismModel; month: string; onMonthChange: (m: string) => void }) {
  const ctx = model.getPlanningContext(month)
  return (
    <PhoneScreen title="Operational Planning" scope="Tandag City · recorded months">
      <MonthSelect
        label="Month"
        value={month}
        months={model.observations.map((o) => o.month)}
        onChange={onMonthChange}
        describe={observedMonthDescription(model)}
      />
      <div className="flex flex-wrap items-end justify-between gap-3">
        {ctx.total === null ? <BigValue value="–" label={`${ctx.label} · Monthly count unavailable`} /> : <BigValue value={formatCount(ctx.total)} label={`recorded in ${ctx.label}`} />}
        {ctx.total !== null && <StatusBadge level={ctx.level} />}
      </div>
      <div className="border-t border-stone pt-3">
        <p className="flex items-center justify-between gap-2 text-small">
          <span className="font-semibold">Review first</span>
          <span className="rounded-full bg-sand-soft px-2 py-0.5 text-caption text-earth">Planning guidance</span>
        </p>
        {ctx.neutral ? (
          <p className="mt-2 text-small text-ink">{ctx.neutral}</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2.5">
            {ctx.primary.map((p) => {
              const Icon = decisionIcons[p.decision]
              return (
                <li key={p.decision} className="flex gap-3 rounded-[var(--radius-control)] border border-stone bg-surface p-3">
                  <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-forest" />
                  <span>
                    <span className="block text-small font-semibold text-forest-dark">{p.label}</span>
                    <span className="text-small">{p.text}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </PhoneScreen>
  )
}

export { DEFAULT_DEMAND_MONTH, DEFAULT_PLAN_MONTH, observedMonthDescription }

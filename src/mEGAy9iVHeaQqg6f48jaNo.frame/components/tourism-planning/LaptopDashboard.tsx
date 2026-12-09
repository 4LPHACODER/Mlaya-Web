import React, { useId } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  BrainCircuit,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  FlaskConical,
  History,
  Info,
  LayoutList,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '../../../shared/utils/cn'
import { TextLink } from '../../../shared/components/ui/TextLink'
import { ChartLegend, TourismChart } from './TourismChart'
import {
  DEFAULT_DEMAND_MONTH,
  DEFAULT_PLAN_MONTH,
  SCOPE_SENTENCE,
  formatCount,
  formatSigned,
  type ForecastPeriod,
  type SeasonMode,
  type TourismModel,
  type TourismState,
} from './tourismPlanningModel'
import { LevelLegend, MonthSelect, PeriodSelect, SeasonCalendar, StatusBadge, decisionIcons, observedMonthDescription } from './MobileDashboards'

type Props = {
  model: TourismModel
  state: TourismState
  calendarMonth: string
  onObservedMonthChange: (month: string) => void
  onForecastPeriodChange: (period: ForecastPeriod) => void
  onForecastMonthChange: (month: string) => void
  onSeasonModeChange: (mode: SeasonMode) => void
  onCalendarMonthChange: (month: string) => void
}

/*
 * Compact landscape dashboard for a 16:10 laptop screen. Layout responds to the screen's own
 * width (container queries on the screen region), never to the page, so it stays consistent
 * with the frame. Breakpoints: icon rail ≥ 36rem, side-by-side analysis ≥ 39rem.
 */

type Section = { id: string; label: string; icon: LucideIcon }

function Screen({ title, scope, icon: TitleIcon, sections, controls, children }: { title: string; scope: string; icon: LucideIcon; sections: Section[]; controls?: React.ReactNode; children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <div className="grid min-h-full @min-[36rem]:grid-cols-[3.25rem_minmax(0,1fr)]">
      <nav aria-label={`${title}: sections`} className="hidden border-r border-stone bg-forest-dark py-3 @min-[36rem]:block">
        <span aria-hidden className="mx-auto mb-3 flex size-8 items-center justify-center rounded-[8px] bg-forest text-on-dark">
          <TitleIcon strokeWidth={1.75} className="size-[18px]" />
        </span>
        <ul className="flex flex-col items-center gap-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                title={s.label}
                onClick={(e) => {
                  const el = document.getElementById(s.id)
                  if (!el) return
                  e.preventDefault()
                  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' })
                  el.focus({ preventScroll: true })
                }}
                className="flex size-10 items-center justify-center rounded-[8px] text-on-dark-muted hover:bg-forest hover:text-on-dark focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sand"
              >
                <s.icon aria-hidden strokeWidth={1.75} className="size-[18px]" />
                <span className="sr-only">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex min-w-0 flex-col gap-3 p-3 @min-[44rem]:gap-3.5 @min-[44rem]:p-4">
        <header className="flex flex-col gap-2 @min-[32rem]:flex-row @min-[32rem]:items-end @min-[32rem]:justify-between">
          <div className="min-w-0">
            <h3 className="font-display text-base font-semibold leading-tight text-forest-dark">{title}</h3>
            <p className="text-caption font-normal text-muted">{scope}</p>
          </div>
          {controls && <div className="grid gap-2 @min-[32rem]:shrink-0 @min-[32rem]:grid-flow-col @min-[32rem]:auto-cols-[minmax(10.5rem,max-content)]">{controls}</div>}
        </header>
        {children}
      </div>
    </div>
  )
}

function Stats({ items }: { items: { label: string; value: string; scope: string; tone?: 'estimate' }[] }) {
  return (
    <dl className="grid gap-2 @min-[26rem]:grid-cols-3">
      {items.map((k) => (
        <div key={k.label} className="flex min-w-0 flex-col rounded-[8px] border border-stone bg-ivory/50 px-3 py-2">
          <dt className="order-1 truncate text-caption font-semibold text-ink">{k.label}</dt>
          <dd className={cn('order-2 font-display text-[1.25rem] font-bold leading-tight tabular-nums', k.tone === 'estimate' ? 'text-sunset-text' : 'text-forest-dark')}>{k.value}</dd>
          <dd className="order-3 truncate text-caption font-normal text-muted" title={k.scope}>
            {k.scope}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Header-sized figures for views without controls, saving a full row on a 16:10 screen. */
function InlineStats({ items }: { items: { label: string; value: string; scope: string }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-1">
      {items.map((k) => (
        <div key={k.label} className="flex min-w-0 flex-col">
          <dt className="order-1 text-caption font-semibold text-ink">{k.label}</dt>
          <dd className="order-2 font-display text-base font-bold leading-tight tabular-nums text-forest-dark">{k.value}</dd>
          <dd className="order-3 text-caption font-normal text-muted">{k.scope}</dd>
        </div>
      ))}
    </dl>
  )
}

function Card({ id, title, icon: Icon, children, className }: { id?: string; title: string; icon?: LucideIcon; children: React.ReactNode; className?: string }) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-label={title}
      className={cn('min-w-0 scroll-mt-3 rounded-[8px] border border-stone bg-surface p-3 focus-visible:outline-2 focus-visible:outline-focus', className)}
    >
      <h4 className="flex items-center gap-1.5 text-small font-semibold text-forest-dark">
        {Icon && <Icon aria-hidden strokeWidth={1.75} className="size-4 text-forest" />}
        {title}
      </h4>
      <div className="mt-2">{children}</div>
    </section>
  )
}

/** Main analysis grid: primary chart (≈60%) beside supporting cards (≈40%). */
function Split({ main, side }: { main: React.ReactNode; side: React.ReactNode }) {
  return (
    <div className="grid gap-3 @min-[39rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="min-w-0">{main}</div>
      <div className="flex min-w-0 flex-col gap-3">{side}</div>
    </div>
  )
}

/* ── Views ──────────────────────────────────────────────────────────────── */

export function LaptopDashboard(props: Props) {
  const p = useId().replace(/:/g, '')
  switch (props.state.feature) {
    case 'demand':
      return <DemandView {...props} p={p} />
    case 'estimate':
      return <ForecastView {...props} p={p} />
    case 'season':
      return <SeasonView {...props} p={p} />
    case 'plan':
      return <PlanView {...props} p={p} />
  }
}

function DemandView({ model, state, onObservedMonthChange, p }: Props & { p: string }) {
  const { summary, thresholds } = model
  const month = state.observedMonth ?? DEFAULT_DEMAND_MONTH
  const o = model.getObservation(month)!
  const diff = o.total === null ? null : o.total - summary.mean
  return (
    <Screen
      title="Visitor demand"
      icon={ChartNoAxesCombined}
      scope={`Tandag City · ${summary.coverage} · arrivals per month`}
      sections={[
        { id: `${p}-trend`, label: 'Trend', icon: History },
        { id: `${p}-mix`, label: 'Visitor mix', icon: UsersRound },
        { id: `${p}-annual`, label: 'Annual summary', icon: CalendarDays },
      ]}
      controls={<MonthSelect compact label="Month (desktop view)" value={month} months={model.observations.map((x) => x.month)} onChange={onObservedMonthChange} describe={observedMonthDescription(model)} />}
    >
      <Stats
        items={[
          { label: 'Selected month', value: o.total === null ? '–' : formatCount(o.total), scope: o.total === null ? `${o.label} · count unavailable` : `Recorded · ${o.label}` },
          { label: 'Monthly average', value: formatCount(summary.mean), scope: '18-month study mean' },
          { label: 'Study total', value: formatCount(summary.totalRecorded), scope: summary.coverage },
        ]}
      />
      <Split
        main={
          <Card id={`${p}-trend`} title="Monthly trend" icon={History}>
            <TourismChart
              kind="line"
              title={`Recorded monthly arrivals, Tandag City, ${summary.coverage}`}
              description={`Recorded arrivals with gaps where this showcase has no exact count. Peak ${formatCount(summary.peak.total)} in ${summary.peak.label}; low ${formatCount(summary.low.total)} in ${summary.low.label}; dashed line at the ${formatCount(summary.mean)} average.`}
              rows={model.observations.map((x) => ({ month: x.month, values: { recorded: x.total } }))}
              series={[{ id: 'recorded', label: 'Recorded arrivals', style: 'recorded' }]}
              reference={{ value: summary.mean, label: 'Monthly average' }}
              annotations={[
                { month: summary.peak.month, seriesId: 'recorded', text: `Peak ${formatCount(summary.peak.total)}`, position: 'above' },
                { month: summary.low.month, seriesId: 'recorded', text: `Low ${formatCount(summary.low.total)}`, position: 'right' },
              ]}
              selectedMonth={month}
              height={170}
              maxTicks={5}
            />
            <ChartLegend
              items={[
                { label: 'Recorded', style: 'recorded' },
                { label: `Average (${formatCount(summary.mean)})`, style: 'reference' },
              ]}
            />
            <p className="mt-1 text-caption font-normal text-muted">Gaps: exact count unavailable in this showcase. Nothing is interpolated.</p>
          </Card>
        }
        side={
          <>
            <Card id={`${p}-mix`} title="Visitor mix & status" icon={UsersRound}>
              <dl className="grid grid-cols-2 gap-2 text-caption">
                <div>
                  <dt className="font-normal text-muted">Domestic · {summary.domesticShare}%</dt>
                  <dd className="font-display text-base font-bold tabular-nums">{formatCount(summary.domestic)}</dd>
                </div>
                <div>
                  <dt className="font-normal text-muted">Foreign · {summary.foreignShare}%</dt>
                  <dd className="font-display text-base font-bold tabular-nums">{formatCount(summary.foreign)}</dd>
                </div>
              </dl>
              <div className="mt-2 border-t border-stone pt-2">
                {o.total === null ? (
                  <p className="text-caption font-normal text-muted">{o.label}: monthly count unavailable — no status shown.</p>
                ) : (
                  <StatusBadge level={o.level} note={`${o.label} · ${formatSigned(Math.round((diff! / summary.mean) * 1000) / 10)} vs average`} />
                )}
                <p className="mt-1.5 text-caption font-normal text-muted">
                  Busier above {formatCount(Math.round(thresholds.busierAbove))}, Quieter below {formatCount(Math.round(thresholds.quieterBelow))} (mean ± 0.5 SD).
                </p>
              </div>
            </Card>
            <Card id={`${p}-annual`} title="Annual summary" icon={CalendarDays}>
              <dl className="grid gap-1.5 text-caption">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-normal">
                    2025 <span className="text-muted">· full year</span>
                  </dt>
                  <dd className="font-display text-base font-bold tabular-nums">{formatCount(summary.total2025)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-normal">
                    Jan–Jun 2026 <span className="text-muted">· partial</span>
                  </dt>
                  <dd className="font-display text-base font-bold tabular-nums">{formatCount(summary.totalJanJun2026)}</dd>
                </div>
              </dl>
              <p className="mt-1.5 text-caption font-normal text-muted">12 vs 6 months: compare matched months in Seasonal Intelligence.</p>
            </Card>
          </>
        }
      />
    </Screen>
  )
}

function ForecastView({ model, state, onForecastPeriodChange, onForecastMonthChange, p }: Props & { p: string }) {
  const period = state.forecastPeriod
  const view = model.forecastViews[period]
  const d = model.getForecastDetail(period, state.forecastMonthByPeriod[period])
  const { benchmark } = model
  return (
    <Screen
      title="Arrival forecasting"
      icon={TrendingUp}
      scope={`Tandag City · ${view.label}`}
      sections={[
        { id: `${p}-forecast`, label: period === 'test' ? 'Research test' : 'Projections', icon: TrendingUp },
        { id: `${p}-benchmark`, label: 'Benchmark', icon: FlaskConical },
        { id: `${p}-notes`, label: 'Research notes', icon: BrainCircuit },
      ]}
      controls={
        <>
          <PeriodSelect compact label="Period (desktop view)" value={period} model={model} onChange={onForecastPeriodChange} />
          <MonthSelect compact label="Target month (desktop view)" value={d.month} months={view.months} onChange={onForecastMonthChange} />
        </>
      }
    >
      <Stats
        items={[
          { label: d.estimateLabel, value: formatCount(d.estimate), scope: d.label, tone: 'estimate' },
          { label: 'Recorded', value: d.recorded === null ? '–' : formatCount(d.recorded), scope: d.recorded === null ? 'Unavailable here' : d.label },
          period === 'test'
            ? { label: 'Ridge test error', value: `${benchmark.ridge.mape}%`, scope: 'MAPE · Apr–Jun 2026' }
            : { label: d.baselineLabel, value: d.baseline === null ? '–' : formatCount(d.baseline), scope: d.label },
        ]}
      />
      <Split
        main={
          <Card id={`${p}-forecast`} title={view.caption}>
            <TourismChart
              kind="line"
              title={view.caption}
              description={`${view.series.map((s) => s.label).join(', ')}. A dashed vertical line marks where ${period === 'test' ? 'the research test starts' : 'the study projections start'}. No uncertainty band is drawn.`}
              rows={view.rows}
              series={view.series}
              boundaryBefore={view.boundaryBefore}
              boundaryLabel={view.boundaryLabel}
              selectedMonth={d.month}
              height={168}
              maxTicks={view.rows.length}
              unavailableText="unavailable here"
            />
            <ChartLegend items={view.series.map((s) => ({ label: s.label, style: s.style }))} />
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <StatusBadge level={d.level} note="Showcase threshold" />
              <p className="flex items-center gap-1 text-caption text-ink">
                <Info aria-hidden strokeWidth={1.75} className="size-4 text-info" />
                Prediction intervals unavailable
              </p>
            </div>
          </Card>
        }
        side={
          <>
            <Card id={`${p}-benchmark`} title="Benchmark" icon={FlaskConical}>
              <p className="text-caption font-normal text-muted">
                {benchmark.familyCount} forecasting families · one-step test · Apr–Jun 2026 ({benchmark.testMonths} months)
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-caption">
                {[
                  ['Ridge MAE', `${benchmark.ridge.mae} arrivals`],
                  ['Naïve MAE', `${benchmark.naive.mae} arrivals`],
                  ['Ridge MAPE', `${benchmark.ridge.mape}%`],
                  ['Ridge vs naïve', `${benchmark.improvement}% lower MAE`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-normal text-muted">{k}</dt>
                    <dd className="font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-caption font-normal text-muted">MAE: average miss in arrivals. MAPE: average miss as a % of the recorded count.</p>
            </Card>
            <section id={`${p}-notes`} tabIndex={-1} aria-label="Research notes" className="rounded-[8px] border border-stone bg-surface focus-visible:outline-2 focus-visible:outline-focus">
              <details className="group">
                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 px-3 text-small font-semibold text-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
                  <BrainCircuit aria-hidden strokeWidth={1.75} className="size-4 text-forest" />
                  Research notes
                  <span aria-hidden className="ml-auto text-muted transition-transform duration-150 group-open:rotate-90">
                    ›
                  </span>
                </summary>
                <ul className="flex list-disc flex-col gap-1 px-3 pb-3 pl-7 text-caption font-normal marker:text-sage">
                  {view.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                  <li>Calendar ridge had the lowest observed test error; {benchmark.selectedOnDevelopment} was selected on development data. Three test months make rankings preliminary.</li>
                  <li>
                    Statistical, machine-learning and lightweight deep-learning forecasters were compared. Ridge trained in {benchmark.ridgeTrainMs} ms and CNN-GRU in {formatCount(benchmark.cnnGruTrainMs)} ms per refit.
                  </li>
                  <li>The model used in the MLAYA app and its live performance are not verified by this showcase.</li>
                </ul>
              </details>
            </section>
          </>
        }
      />
    </Screen>
  )
}

function SeasonView({ model, calendarMonth, onCalendarMonthChange, p }: Props & { p: string }) {
  const { summary } = model
  return (
    <Screen
      title="Seasonal intelligence"
      icon={CalendarDays}
      scope="Tandag City · Jan–Jun 2025 vs 2026 · 2025 calendar"
      sections={[
        { id: `${p}-compare`, label: 'Matched months', icon: ChartNoAxesCombined },
        { id: `${p}-calendar`, label: '2025 calendar', icon: CalendarDays },
      ]}
      controls={
        <InlineStats
          items={[
            { label: 'Observed peak', value: formatCount(summary.peak.total), scope: summary.peak.label },
            { label: 'Observed low', value: formatCount(summary.low.total), scope: summary.low.label },
            { label: 'Jan–Jun change', value: formatSigned(summary.h1Change), scope: '2026 vs 2025' },
          ]}
        />
      }
    >
      <section id={`${p}-compare`} tabIndex={-1} aria-label="Matched months, January–June" className="grid gap-3 focus-visible:outline-2 focus-visible:outline-focus @min-[39rem]:grid-cols-2">
        <Card title="Recorded arrivals, Jan–Jun">
          <TourismChart
            kind="grouped"
            title="Recorded arrivals by month, January–June 2025 and 2026"
            description="Paired bars per month starting from zero. A dash marks a month without an exact count, which is not a zero."
            rows={model.seasonRows.map((r) => ({ month: r.key2026, values: { y2025: r.total2025, y2026: r.total2026 } }))}
            series={[
              { id: 'y2025', label: '2025', style: 'reference' },
              { id: 'y2026', label: '2026', style: 'recorded' },
            ]}
            height={140}
            maxTicks={6}
            unavailableText="count unavailable"
          />
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-caption font-normal text-ink" aria-label="Legend">
            <li className="flex items-center gap-1.5">
              <span aria-hidden className="size-3 rounded-sm bg-sand" /> 2025
            </li>
            <li className="flex items-center gap-1.5">
              <span aria-hidden className="size-3 rounded-sm bg-forest" /> 2026
            </li>
            <li className="flex items-center gap-1.5">
              <span aria-hidden>–</span> No exact count
            </li>
          </ul>
        </Card>
        <Card title="Change vs same month 2025">
          <TourismChart
            kind="diverging"
            title="Year-over-year change in arrivals, January to June 2026"
            description="Signed percentage change per month: Jan −7%, Feb −4%, Mar −18%, Apr +18%, May +9%, Jun −3%."
            rows={model.seasonRows.map((r) => ({ month: r.key2026, values: { change: r.change } }))}
            series={[{ id: 'change', label: 'Change vs 2025', style: 'recorded' }]}
            height={140}
            maxTicks={6}
          />
          <p className="text-caption font-normal text-muted">March −18%, April +18%. Jan–Jun overall {Math.abs(summary.h1Change)}% lower (reported).</p>
        </Card>
      </section>
      <Card id={`${p}-calendar`} title="2025 demand calendar" icon={CalendarDays}>
        <SeasonCalendar cells={model.calendar2025} selected={calendarMonth} onSelect={onCalendarMonthChange} columns={12} />
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <LevelLegend />
          <p className="flex gap-1.5 text-caption font-normal text-muted">
            <Info aria-hidden strokeWidth={1.75} className="mt-0.5 size-3.5 shrink-0 text-info" />
            One annual cycle: describes 2025 as observed, not recurring peak dates.
          </p>
        </div>
      </Card>
    </Screen>
  )
}

function PlanView({ model, state, onObservedMonthChange, p }: Props & { p: string }) {
  const month = state.observedMonth ?? DEFAULT_PLAN_MONTH
  const ctx = model.getPlanningContext(month)
  const idx = model.observations.findIndex((o) => o.month === month)
  const nearby = model.observations.slice(Math.max(0, idx - 2), idx + 3)
  return (
    <Screen
      title="Operational planning"
      icon={ClipboardList}
      scope={`Tandag City · ${ctx.label} · planning guidance`}
      sections={[
        { id: `${p}-checklist`, label: 'Checklist', icon: LayoutList },
        { id: `${p}-context`, label: 'Context', icon: History },
      ]}
      controls={<MonthSelect compact label="Planning month (desktop view)" value={month} months={model.observations.map((o) => o.month)} onChange={onObservedMonthChange} describe={observedMonthDescription(model)} />}
    >
      <Split
        main={
          <Card id={`${p}-checklist`} title="Planning checklist" icon={ClipboardList}>
            <p className="mb-2 text-caption font-normal text-muted">Guidance authored for this showcase. Your bookings, staffing, inventory and capacity figures stay with you.</p>
            {ctx.neutral ? (
              <p className="text-small text-ink">{ctx.neutral}</p>
            ) : (
              <ul className="grid gap-2 @min-[30rem]:grid-cols-2">
                {ctx.prompts.map((pr) => {
                  const Icon = decisionIcons[pr.decision]
                  return (
                    <li key={pr.decision} className="flex gap-2 rounded-[8px] border border-stone p-2">
                      <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-[18px] shrink-0 text-forest" />
                      <span className="min-w-0">
                        <span className="block text-caption font-semibold text-forest-dark">{pr.label}</span>
                        <span className="block text-caption font-normal leading-snug">{pr.text}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        }
        side={
          <>
            <div className="rounded-[8px] border border-stone bg-ivory/50 p-3">
              <p className="text-caption font-semibold">Recorded · {ctx.label}</p>
              <p className="font-display text-[1.25rem] font-bold tabular-nums text-forest-dark">{ctx.total === null ? '–' : formatCount(ctx.total)}</p>
              <div className="mt-1">{ctx.total === null ? <p className="text-caption font-normal text-muted">Monthly count unavailable — no classification.</p> : <StatusBadge level={ctx.level} note="Showcase threshold" />}</div>
            </div>
            <Card id={`${p}-context`} title="Nearby months" icon={History}>
              <ol className="flex flex-col divide-y divide-stone text-caption">
                {nearby.map((o) => (
                  <li key={o.month} className={cn('flex justify-between gap-2 py-1', o.month === month && 'font-semibold text-forest-dark')}>
                    <span>{o.label}</span>
                    <span className="tabular-nums">{o.total === null ? 'Count unavailable' : `${formatCount(o.total)} · ${o.level}`}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-caption font-normal text-ink">{SCOPE_SENTENCE}</p>
              <TextLink to="/docs/resort-owner-guide" arrow className="mt-1 text-small">
                Resort Owner Guide
              </TextLink>
            </Card>
          </>
        }
      />
    </Screen>
  )
}

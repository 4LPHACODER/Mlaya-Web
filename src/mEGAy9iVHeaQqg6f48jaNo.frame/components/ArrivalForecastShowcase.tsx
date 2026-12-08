import React from 'react'
import { Info } from 'lucide-react'
import { planningUses } from '../../shared/data/home'
import { TextLink } from '../../shared/components/ui/TextLink'

/**
 * Arrival estimates for resort owners. No verified forecast output or owner
 * screenshot has been supplied, so the visual is an explicitly labelled
 * schematic — shapes only, no numbers, no dates.
 */
export function ArrivalForecastShowcase() {
  return (
    <section id="arrivals" aria-labelledby="arrivals-title" className="section-y scroll-mt-20 bg-surface">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">INTELLIGENT TOURISM PLANNING</p>
          <h2 id="arrivals-title" className="mt-3 text-h2 text-forest-dark">
            Plan ahead for changing visitor demand.
          </h2>
          <p className="measure mt-4 text-lead text-muted">
            MLAYA introduces tourist arrival estimates to help resort owners prepare for potential changes in visitor demand and make more informed
            operational decisions.
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {planningUses.map((u) => (
              <li key={u.text} className="flex gap-3 text-ink">
                <u.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-forest" />
                {u.text}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-3 border-l-2 border-info bg-info-soft p-4">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-info" />
            <p className="text-small text-ink">
              Tourist arrival estimates support planning and are not guaranteed visitor counts or reservations. City-wide estimates do not represent
              an individual resort unless resort-level forecasts are specifically supported by the application.
            </p>
          </div>
          <TextLink to="/docs/resort-owner-guide" arrow className="mt-8">
            Explore the Resort Owner Guide
          </TextLink>
        </div>

        <figure className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[var(--radius-panel)] border border-stone bg-ivory p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display font-semibold text-ink">How an arrival estimate reads</p>
              <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Illustrative · not MLAYA data</span>
            </div>
            <EstimateSchematic />
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-stone-strong/70 pt-5 text-small sm:grid-cols-4">
              {[
                ['Area', 'Chosen in app'],
                ['Period', 'Future period'],
                ['Last update', 'Shown in app'],
                ['Uncertainty', 'If shown'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figcaption className="mt-3 text-caption font-normal text-muted">
            Schematic of the elements the manual says an estimate shows. It contains no real or example figures. An actual owner-screen capture will
            replace it when supplied.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function EstimateSchematic() {
  return (
    <svg viewBox="0 0 520 240" role="img" aria-labelledby="schem-title schem-desc" className="mt-6 h-auto w-full">
      <title id="schem-title">Schematic arrival estimate</title>
      <desc id="schem-desc">
        A solid line for past records runs to a vertical boundary marked Forecast boundary; beyond it, a dashed line inside a shaded band marks the
        estimate period. No values are shown.
      </desc>
      {/* baseline + gridlines */}
      {[50, 100, 150].map((y) => (
        <line key={y} x1="20" x2="500" y1={y} y2={y} stroke="var(--color-stone-strong)" strokeDasharray="2 4" />
      ))}
      <line x1="20" x2="500" y1="200" y2="200" stroke="var(--color-muted)" />
      {/* forecast region */}
      <rect x="330" y="20" width="170" height="180" fill="var(--color-sand-soft)" />
      <line x1="330" x2="330" y1="16" y2="200" stroke="var(--color-earth)" strokeDasharray="4 4" />
      {/* uncertainty band */}
      <path d="M330 118 C 370 90, 410 70, 450 92 S 490 120, 500 108 L 500 168 C 480 176, 470 170, 450 152 S 380 160, 330 136 Z" fill="var(--color-sand)" opacity="0.35" />
      {/* history */}
      <path
        d="M20 160 C 50 150, 70 120, 100 130 S 150 170, 180 140 S 230 90, 260 110 S 310 140, 330 127"
        fill="none"
        stroke="var(--color-forest)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* estimate */}
      <path d="M330 127 C 370 120, 410 100, 450 122 S 490 140, 500 138" fill="none" stroke="var(--color-sunset)" strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" />
      <text x="24" y="226" fontSize="13" fill="var(--color-muted)">Past records</text>
      <text x="338" y="226" fontSize="13" fill="var(--color-earth)">Estimate period</text>
      <text x="336" y="36" fontSize="12" fill="var(--color-earth)">Forecast boundary</text>
    </svg>
  )
}

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { screenshots } from '../../data/screenshots'
import { cn } from '../../utils/cn'

/**
 * Website demonstration of the Timeline control. The app's real interval and
 * horizon are not documented, so positions carry generic labels only and no
 * values. Nothing is fetched. No autoplay.
 */
const positions = [
  { label: 'Current forecast time', note: 'Where the slider starts — matching the Forecast Time on the dashboard.' },
  { label: 'Later forecast', note: 'Moving right selects a later available time; the summary line updates.' },
  { label: 'Further forecast', note: 'Further right selects a later time still, if available.' },
  { label: 'Latest available forecast', note: 'The end of the slider is the last time the app offers. Its distance from now is not documented.' },
]

export function ForecastTimelineDemo() {
  const [i, setI] = useState(0)
  const p = positions[i]
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="flex justify-center lg:col-span-4">
        <figure className="w-[62%] max-w-[260px] sm:w-[44%] lg:w-[82%]">
          <PhoneMockup>
            <ApplicationScreenshot screenshot={screenshots.timeline} />
          </PhoneMockup>
          <figcaption className="mt-3 text-center text-caption font-normal text-muted">Actual Forecast timeline screen, captured once.</figcaption>
        </figure>
      </div>

      <div className="lg:col-span-7 lg:col-start-6">
        <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display font-semibold">Timeline demonstration</p>
            <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Website demo · no forecast data</span>
          </div>

          <label htmlFor="tl-slider" className="mt-8 block text-small text-muted">
            Forecast position
          </label>
          <input
            id="tl-slider"
            type="range"
            min={0}
            max={positions.length - 1}
            step={1}
            value={i}
            onChange={(e) => setI(Number(e.target.value))}
            aria-valuetext={p.label}
            className="mt-3 h-11 w-full cursor-pointer accent-[var(--color-forest)]"
          />
          <div className="mt-1 grid grid-cols-4 text-[0.75rem] text-muted">
            {positions.map((pos, k) => (
              <button
                key={pos.label}
                type="button"
                onClick={() => setI(k)}
                className={cn('min-h-9 px-1 text-left first:text-left last:text-right', k === i && 'font-semibold text-forest')}
              >
                {k === 0 ? 'Now' : k === positions.length - 1 ? 'Latest' : '·'}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-6 border-t border-stone pt-6">
            <p className="text-caption text-muted">Selected</p>
            <p className="mt-1 text-h4">{p.label}</p>
            <p className="mt-2 text-muted">{p.note}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-button)] border border-stone-strong px-3 text-small font-semibold text-forest transition-colors duration-150 hover:bg-ivory disabled:opacity-40">
              <ChevronLeft aria-hidden className="size-4" /> Earlier
            </button>
            <button type="button" onClick={() => setI(Math.min(positions.length - 1, i + 1))} disabled={i === positions.length - 1} className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-button)] border border-stone-strong px-3 text-small font-semibold text-forest transition-colors duration-150 hover:bg-ivory disabled:opacity-40">
              Later <ChevronRight aria-hidden className="size-4" />
            </button>
            <button type="button" onClick={() => setI(0)} className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-button)] px-3 text-small font-semibold text-muted transition-colors duration-150 hover:bg-ivory hover:text-ink">
              <RotateCcw aria-hidden className="size-4" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

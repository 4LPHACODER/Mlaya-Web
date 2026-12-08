import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Screenshot } from '../../data/screenshots'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { cn } from '../../utils/cn'

/**
 * Real screenshot with numbered hotspots. Hotspot boxes are percentages of
 * the screenshot and only mark controls that exist in it. Selecting a hotspot
 * (on the image or in the list) highlights its region and shows what it is
 * and how to use it; previous / next steps through them.
 */
export type Hotspot = {
  id: string
  label: string
  body: string
  instruction?: string
  box: { left: number; top: number; width: number; height: number }
}

export function AnnotatedScreenshot({
  screenshot,
  hotspots,
  caption,
  phoneClassName = 'w-[70%] max-w-[300px] sm:w-[52%] lg:w-[78%]',
}: {
  screenshot: Screenshot
  hotspots: Hotspot[]
  caption?: string
  phoneClassName?: string
}) {
  const [active, setActive] = useState(0)
  const h = hotspots[active]
  const go = (i: number) => setActive((i + hotspots.length) % hotspots.length)

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
      <figure className="flex flex-col items-center lg:col-span-5">
        <div className={phoneClassName}>
          <PhoneMockup>
            <ApplicationScreenshot screenshot={screenshot} />
            {hotspots.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${i + 1}. ${s.label}`}
                aria-pressed={i === active}
                className={cn(
                  'absolute rounded-md transition-[box-shadow,background-color] duration-150',
                  i === active ? 'bg-sunset/15 shadow-[0_0_0_2px_var(--color-sunset)]' : 'hover:bg-sunset/10',
                )}
                style={{ left: `${s.box.left}%`, top: `${s.box.top}%`, width: `${s.box.width}%`, height: `${s.box.height}%` }}
              >
                <span
                  className={cn(
                    'absolute -left-2 -top-2 inline-flex size-5 items-center justify-center rounded-full text-[0.6875rem] font-bold shadow-[var(--shadow-raise)]',
                    i === active ? 'bg-sunset text-white' : 'bg-forest text-surface',
                  )}
                >
                  {i + 1}
                </span>
              </button>
            ))}
          </PhoneMockup>
        </div>
        {caption && <figcaption className="mt-4 max-w-sm text-center text-caption font-normal text-muted">{caption}</figcaption>}
      </figure>

      <div className="lg:col-span-6 lg:col-start-7">
        <div aria-live="polite" className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:p-8">
          <p className="text-caption text-muted">
            {active + 1} of {hotspots.length}
          </p>
          <h3 className="mt-1 text-h3">{h.label}</h3>
          <p className="mt-3 text-muted">{h.body}</p>
          {h.instruction && (
            <p className="mt-4 border-l-2 border-sand pl-3 text-small text-ink">
              <span className="font-semibold">In the app: </span>
              {h.instruction}
            </p>
          )}
          <div className="mt-6 flex gap-2">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous annotation" className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-stone-strong text-forest transition-colors duration-150 hover:bg-ivory">
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next annotation" className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-stone-strong text-forest transition-colors duration-150 hover:bg-ivory">
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
        <ol className="mt-6 grid gap-1 sm:grid-cols-2">
          {hotspots.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? 'step' : undefined}
                className={cn(
                  'flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-control)] px-3 text-left text-small transition-colors duration-150',
                  i === active ? 'bg-ivory font-semibold text-ink' : 'text-muted hover:bg-ivory/60 hover:text-ink',
                )}
              >
                <span className={cn('inline-flex size-6 shrink-0 items-center justify-center rounded-full text-caption', i === active ? 'bg-sunset text-white' : 'bg-stone text-ink')}>
                  {i + 1}
                </span>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

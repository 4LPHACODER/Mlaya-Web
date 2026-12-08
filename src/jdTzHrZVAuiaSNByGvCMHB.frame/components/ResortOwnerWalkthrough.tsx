import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'
import { docSections } from '../../shared/data/documentation'
import { Button } from '../../shared/components/ui/Button'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { cn } from '../../shared/utils/cn'

/** The five Resort Owner stages from the manual. No owner screens are supplied, so the device shows an honest pending state. */
export function ResortOwnerWalkthrough({ initialStage = 0 }: { initialStage?: number }) {
  const steps = docSections.find((s) => s.slug === 'resort-owner-guide')!.steps
  const [i, setI] = useState(Math.min(Math.max(initialStage, 0), steps.length - 1))
  const s = steps[i]
  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
      <ol className="flex flex-col lg:col-span-4">
        {steps.map((st, k) => (
          <li key={st.title}>
            <button
              type="button"
              onClick={() => setI(k)}
              aria-current={k === i ? 'step' : undefined}
              className={cn(
                'flex min-h-12 w-full items-center gap-3 border-l-2 py-3 pl-4 text-left transition-colors duration-150',
                k === i ? 'border-forest font-semibold text-ink' : 'border-stone-strong text-muted hover:text-ink',
              )}
            >
              <span className={cn('inline-flex size-7 shrink-0 items-center justify-center rounded-full text-caption', k === i ? 'bg-forest text-surface' : 'bg-ivory')}>
                {String(k + 1).padStart(2, '0')}
              </span>
              {st.title}
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="rounded-[var(--radius-panel)] border border-stone bg-ivory p-6 sm:p-8 lg:col-span-5">
        <p className="text-caption text-muted">
          Stage {i + 1} of {steps.length}
        </p>
        <h3 className="mt-1 text-h3">{s.title}</h3>
        <p className="mt-3 text-ink">{s.body}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} aria-label="Previous stage" className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-stone-strong text-forest disabled:opacity-40">
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button type="button" onClick={() => setI(Math.min(steps.length - 1, i + 1))} disabled={i === steps.length - 1} aria-label="Next stage" className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-stone-strong text-forest disabled:opacity-40">
            <ChevronRight aria-hidden className="size-5" />
          </button>
          <Button to="/docs/resort-owner-guide" variant="ghost">
            Read the Resort Owner Guide
          </Button>
        </div>
      </div>

      <div className="mx-auto w-[50%] max-w-[220px] lg:col-span-3 lg:w-full">
        <PhoneMockup>
          <div className="flex size-full flex-col items-center justify-center gap-3 bg-sage-soft p-5 text-center">
            <ImageOff aria-hidden className="size-6 text-muted" />
            <p className="text-small font-semibold">Owner screen not yet captured</p>
            <p className="text-caption font-normal text-muted">No dashboard is simulated.</p>
          </div>
        </PhoneMockup>
      </div>
    </div>
  )
}

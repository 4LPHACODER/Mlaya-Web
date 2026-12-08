import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, ImageOff, PartyPopper, Play, RotateCcw, SkipForward } from 'lucide-react'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { Button } from '../../shared/components/ui/Button'
import { screenshots, type Screenshot } from '../../shared/data/screenshots'
import { cn } from '../../shared/utils/cn'

/** Guided website tour by audience. Real screenshots where they exist; an honest pending screen where they don't. */
type Step = { title: string; body: string; shot: Screenshot | null }

const tours: Record<'tourist' | 'owner', Step[]> = {
  tourist: [
    { title: 'Open weather information', body: 'The dashboard shows precipitation, temperature, Last Update and Forecast Time for your location.', shot: screenshots.dashboard },
    { title: 'Select a weather layer', body: 'Tap Layers to switch between Weather Radar, Wind, Wave and Cloud Cover.', shot: screenshots.layers },
    { title: 'Explore forecast times', body: 'Tap Timeline and move the slider through available times.', shot: screenshots.timeline },
    { title: 'Search a destination', body: 'Tap the search icon, enter a place name and pick the right result.', shot: screenshots.search },
    { title: 'Review destination information', body: 'Spots shows distance, category and conditions, with Visit, Save and Route.', shot: screenshots.spots },
    { title: 'Save a destination', body: 'Saved keeps your places to revisit or delete later.', shot: screenshots.saved },
    { title: 'Explore retained information', body: 'Information opened while online may be reopened offline when supported — it is not live.', shot: null },
  ],
  owner: [
    { title: 'Access the owner experience', body: 'Sign in with an authorised Resort Owner account and open Tourist Arrival Prediction.', shot: null },
    { title: 'Review weather information', body: 'The same weather dashboard supports operational preparation.', shot: screenshots.dashboard },
    { title: 'Select an arrival forecast', body: 'Choose an area and future period, if supported, while online.', shot: null },
    { title: 'Review the estimate', body: 'Check predicted arrivals, period, area, last update and uncertainty if shown.', shot: null },
    { title: 'Understand the limitations', body: 'Estimates are not reservations or guaranteed counts; city-wide estimates do not represent one resort.', shot: null },
    { title: 'Prepare operational decisions', body: 'Compare with your own records to plan staffing, supplies and facilities.', shot: null },
  ],
}

export function ProductTour({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const [audience, setAudience] = useState<'tourist' | 'owner'>('tourist')
  const [i, setI] = useState(0)
  const steps = tours[audience]
  const done = i >= steps.length
  const step = steps[Math.min(i, steps.length - 1)]

  if (!open) {
    return (
      <Button variant="inverse" size="lg" iconLeft={<Play aria-hidden className="size-4" />} onClick={() => setOpen(true)}>
        Take a Product Tour
      </Button>
    )
  }

  return (
    <div className="rounded-[var(--radius-panel)] border border-on-dark-line bg-forest p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="radiogroup" aria-label="Tour audience" className="inline-flex rounded-[var(--radius-button)] bg-forest-dark p-1">
          {(['tourist', 'owner'] as const).map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={audience === a}
              onClick={() => {
                setAudience(a)
                setI(0)
              }}
              className={cn('min-h-10 rounded-[var(--radius-control)] px-4 text-small font-semibold transition-colors duration-150', audience === a ? 'bg-sand text-forest-ink' : 'text-on-dark-muted hover:text-on-dark')}
            >
              {a === 'tourist' ? 'Tourist' : 'Resort Owner'}
            </button>
          ))}
        </div>
        <span className="rounded-[var(--radius-control)] bg-forest-dark px-2 py-1 text-caption text-sand">Interactive website tour</span>
      </div>

      <div className="mt-6 flex gap-1" aria-hidden>
        {steps.map((_, k) => (
          <span key={k} className={cn('h-1 flex-1 rounded-full transition-colors duration-200', k < i || done ? 'bg-sand' : k === i ? 'bg-on-dark' : 'bg-on-dark-line')} />
        ))}
      </div>

      {done ? (
        <div role="status" className="py-12 text-center">
          <PartyPopper aria-hidden className="mx-auto size-8 text-sand" />
          <p className="mt-4 text-h3 text-on-dark">Tour complete</p>
          <p className="mt-2 text-on-dark-muted">Read the {audience === 'tourist' ? 'Tourist' : 'Resort Owner'} Guide for every step in detail.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button to={audience === 'tourist' ? '/docs/tourist-guide' : '/docs/resort-owner-guide'} variant="inverse">
              Open the guide
            </Button>
            <Button variant="inverse-outline" iconLeft={<RotateCcw aria-hidden className="size-4" />} onClick={() => setI(0)}>
              Restart
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
          <div className="mx-auto w-[56%] max-w-[230px] md:col-span-4 md:w-full">
            <PhoneMockup>
              {step.shot ? (
                <ApplicationScreenshot screenshot={step.shot} />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-2 bg-sage-soft p-5 text-center">
                  <ImageOff aria-hidden className="size-6 text-muted" />
                  <p className="text-small font-semibold text-ink">Screen not yet captured</p>
                </div>
              )}
            </PhoneMockup>
          </div>
          <div aria-live="polite" className="md:col-span-7 md:col-start-6">
            <p className="text-caption text-on-dark-muted">
              Step {i + 1} of {steps.length}
            </p>
            <h3 className="mt-1 text-h3 text-on-dark">{step.title}</h3>
            <p className="mt-3 text-on-dark-muted">{step.body}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <TourBtn onClick={() => setI(i - 1)} disabled={i === 0} icon={ChevronLeft}>
                Previous
              </TourBtn>
              <TourBtn onClick={() => setI(i + 1)} icon={ChevronRight} primary>
                {i === steps.length - 1 ? 'Finish' : 'Next'}
              </TourBtn>
              <TourBtn onClick={() => setI(steps.length)} icon={SkipForward}>
                Skip
              </TourBtn>
              <TourBtn onClick={() => setI(0)} icon={RotateCcw}>
                Restart
              </TourBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function TourBtn({ onClick, disabled, icon: Icon, children, primary }: { onClick: () => void; disabled?: boolean; icon: typeof Play; children: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] px-4 text-small font-semibold transition-colors duration-150 disabled:opacity-40',
        primary ? 'bg-ivory text-forest-dark hover:bg-white' : 'border border-on-dark-line text-on-dark hover:bg-white/5',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {children}
    </button>
  )
}

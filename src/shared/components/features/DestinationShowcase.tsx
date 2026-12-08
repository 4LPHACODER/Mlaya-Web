import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { destinationSteps, destinationExtras } from '../../data/home'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

/** Search → Explore → Save → Route. Each step is a button that swaps the real screen beside it. */
export function DestinationShowcase({ initialStep = 'search' }: { initialStep?: string }) {
  const [active, setActive] = useState(() => destinationSteps.find((s) => s.id === initialStep)?.id ?? 'search')
  const step = destinationSteps.find((s) => s.id === active)!
  const reduce = useReducedMotion()

  return (
    <section id="destinations" aria-labelledby="dest-title" className="section-y scroll-mt-20 bg-ivory">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex justify-center lg:col-span-5">
          <div className="w-[62%] max-w-[290px] sm:w-[44%] lg:w-[64%]">
            <PhoneMockup>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step.id}
                  initial={reduce ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="size-full"
                >
                  <ApplicationScreenshot screenshot={step.screenshot} />
                </motion.div>
              </AnimatePresence>
            </PhoneMockup>
            <p className="mt-4 text-center text-caption font-normal text-muted">
              Actual screenshot: {step.screenshot.title}. This page is a demonstration — use the app to search and save.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">DISCOVER MORE</p>
          <h2 id="dest-title" className="mt-3 text-h2 text-forest-dark">
            Find your next destination.
          </h2>
          <p className="measure mt-4 text-lead text-muted">
            Explore tourist destinations, review available weather information, save places of interest, and prepare for your next journey.
          </p>

          <ol aria-label="Destination workflow" className="mt-10 flex flex-col">
            {destinationSteps.map((s, i) => {
              const selected = s.id === active
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(s.id)}
                    className={cn(
                      'group grid w-full grid-cols-[2.75rem_1fr] gap-4 border-l-2 py-4 pl-4 text-left transition-colors duration-150',
                      selected ? 'border-forest' : 'border-stone-strong hover:border-sage',
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex size-11 items-center justify-center rounded-full transition-colors duration-150',
                        selected ? 'bg-forest text-surface' : 'bg-surface text-forest group-hover:bg-sage-soft',
                      )}
                    >
                      <s.icon aria-hidden strokeWidth={1.75} className="size-5" />
                    </span>
                    <span className="pt-1">
                      <span className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                        <span className="text-small text-muted">{i + 1}.</span> {s.name}
                      </span>
                      <span className={cn('mt-1 block text-small', selected ? 'text-ink' : 'text-muted')}>{s.body}</span>
                      {selected && s.note && <span className="mt-1 block text-caption text-earth">{s.note}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <ul className="mt-8 flex flex-col gap-3 border-t border-stone-strong/70 pt-6">
            {destinationExtras.map((x) => (
              <li key={x.text} className="flex gap-3 text-small text-muted">
                <x.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-forest" />
                {x.text}
              </li>
            ))}
          </ul>

          <Button to="/features" variant="outline" className="mt-8" iconRight={<ArrowRight aria-hidden className="size-4" />}>
            Explore MLAYA Features
          </Button>
        </div>
      </div>
    </section>
  )
}

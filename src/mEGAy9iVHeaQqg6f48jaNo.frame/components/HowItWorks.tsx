import React from 'react'
import { ListChecks } from 'lucide-react'
import { onboardingSteps } from '../../shared/data/home'
import { Button } from '../../shared/components/ui/Button'
import { Reveal, RevealGroup, RevealItem } from '../../shared/components/motion/Reveal'

/** Six sequential onboarding steps — numbering carries meaning here. Horizontal rail on desktop, vertical on mobile. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section-y border-t border-stone bg-surface">
      <div className="container-site">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">GET STARTED</p>
            <h2 id="how-title" className="mt-3 text-h2 text-forest-dark">
              Ready for your next journey.
            </h2>
          </div>
          <Button to="/download/installation" variant="outline" wrap iconLeft={<ListChecks aria-hidden className="size-4" />} className="self-start md:self-auto">
            View Installation Guide
          </Button>
        </Reveal>

        <RevealGroup as="ol" className="relative mt-14 grid gap-0 md:grid-cols-3 md:gap-x-8 md:gap-y-12 xl:grid-cols-6 xl:gap-x-6">
          {onboardingSteps.map((s, i) => (
            <RevealItem key={s.title} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-4 pb-8 md:block md:pb-0">
              {/* vertical connector (mobile) */}
              {i < onboardingSteps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[21px] top-12 w-px bg-stone-strong md:hidden" />}
              {/* horizontal connector (desktop) */}
              {i < onboardingSteps.length - 1 && <span aria-hidden className="absolute -right-6 left-14 top-[22px] hidden h-px bg-stone-strong xl:block" />}
              <span className="relative inline-flex size-[44px] items-center justify-center rounded-full bg-forest font-display text-small font-bold text-surface">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="md:mt-5">
                <h3 className="flex items-center gap-2 text-h4">
                  <s.icon aria-hidden strokeWidth={1.75} className="size-4 text-forest" />
                  {s.title}
                </h3>
                <p className="mt-2 text-small text-muted">{s.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

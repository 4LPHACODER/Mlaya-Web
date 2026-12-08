import React from 'react'
import { BookOpen, Download } from 'lucide-react'
import { Button } from '../../shared/components/ui/Button'
import { Logo } from '../../shared/components/product/Logo'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../shared/data/screenshots'
import { siteConfig } from '../../shared/config/site'
import { ContourField } from '../../shared/components/features/ContourField'

/** Closing download call to action. Download goes to the Download page, where availability is stated honestly. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-b border-on-dark-line bg-forest-dark">
      <ContourField className="text-on-dark-line" opacity={0.5} />
      <div className="container-site relative grid items-end gap-12 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-8">
        <div className="pb-16 md:pb-24 lg:col-span-7">
          <Logo surface="plate" decorative className="w-28 p-1" />
          <h2 id="cta-title" className="mt-8 text-h1 text-on-dark">
            Your next adventure starts with better information.
          </h2>
          <p className="measure mt-4 text-lead text-on-dark-muted">
            Discover destinations, review weather conditions, and prepare for your journey with MLAYA.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/download" variant="inverse" size="lg" iconLeft={<Download aria-hidden className="size-5" />}>
              Download MLAYA for Android
            </Button>
            <Button to="/docs" variant="inverse-outline" size="lg" iconLeft={<BookOpen aria-hidden className="size-4" />}>
              View User Manual
            </Button>
          </div>
          <p className="mt-8 font-display text-h4 font-semibold text-sand">{siteConfig.tagline}</p>
        </div>
        <div className="hidden justify-center lg:col-span-4 lg:col-start-9 lg:flex">
          {/* Phone rises from the section's bottom edge; only its top two-thirds show. */}
          <div className="-mb-[30%] w-[72%] max-w-[260px]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.timeline} />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}

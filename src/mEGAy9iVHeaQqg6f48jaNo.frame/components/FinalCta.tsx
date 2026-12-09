import React from 'react'
import { BookOpen } from 'lucide-react'
import { Button } from '../../shared/components/ui/Button'
import { AndroidIcon } from '../../shared/components/ui/AndroidIcon'
import { Logo } from '../../shared/components/product/Logo'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../shared/data/screenshots'
import { siteConfig } from '../../shared/config/site'
import { GeospatialBackground } from './hero/GeospatialBackground'

/**
 * Closing download call to action. Download goes to the Download page, where availability is stated honestly.
 * The phone is shown whole: it sits in its own column, vertically centred, sized by width only
 * (PhoneMockup keeps the screenshot's 1080 × 2460 ratio), so nothing is cropped at any breakpoint.
 * Bookend (Phase 5): the hero's still ground (atmosphere, grid, contours) returns behind it, and
 * its buttons use the same `elevated` treatment as the hero's.
 */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" data-bookend className="focus-scope-dark relative isolate overflow-hidden border-b border-on-dark-line">
      <GeospatialBackground variant="bookend" pointer={null} ambient={false} lightOn={false} />
      <div className="container-site relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-7">
          <Logo surface="plate" decorative className="w-28 p-1" />
          <h2 id="cta-title" className="mt-8 max-w-[18ch] text-h1 text-on-dark">
            Your next adventure starts with better information.
          </h2>
          <p className="measure mt-5 text-lead text-on-dark-muted">
            Discover destinations, review weather conditions, and prepare for your journey with MLAYA.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              to="/download"
              variant="inverse"
              size="lg"
              elevated
              wrap
              iconLeft={<AndroidIcon className="size-5 shrink-0 text-forest" />}
              className="gap-2.5"
            >
              Download MLAYA for Android
            </Button>
            <Button to="/docs" variant="inverse-outline" size="lg" elevated wrap iconLeft={<BookOpen aria-hidden className="size-[18px] shrink-0" />} className="gap-2.5">
              View User Manual
            </Button>
          </div>
          <p className="mt-10 flex items-center gap-3 font-display text-h4 font-semibold text-sand">
            <span aria-hidden className="h-px w-8 bg-sand/60" />
            {siteConfig.tagline}
          </p>
        </div>

        {/* Featured product image: complete device, framed by a soft glow and an outlined plate. */}
        <div className="relative flex justify-center lg:col-span-5">
          <span aria-hidden className="absolute left-1/2 top-1/2 size-[min(26rem,88%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand/15 blur-3xl" />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 hidden aspect-[4/5] w-[min(20rem,86%)] -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] rounded-[36px] border border-on-dark-line bg-forest/30 sm:block"
          />
          <div className="relative w-[58%] max-w-[230px] sm:w-[40%] lg:w-[62%] lg:max-w-[250px]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.timeline} />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}

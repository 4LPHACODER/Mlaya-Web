import React, { useMemo } from 'react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { Link } from '../shared/router/Router'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { Breadcrumbs } from '../shared/components/layout/Breadcrumbs'
import { Button } from '../shared/components/ui/Button'
import { FeatureCategoryNav, FeatureCallToAction } from '../shared/components/features/FeatureDetailLayout'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { ContourField } from '../shared/components/features/ContourField'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { ScreenshotGrid } from '../shared/components/product/ScreenshotGrid'
import { usePageMeta } from '../shared/config/seo'
import { featureCategories, featuresIn } from '../shared/data/featureRegistry'
import { screenshots, pendingScreenshotCategories } from '../shared/data/screenshots'
import { UserRoleComparison } from './components/UserRoleComparison'
import { ProductTour } from './components/ProductTour'

type Props = Partial<typeof args>

export default function Features(props: Props) {
  const { tourOpen } = { ...args, ...props }
  const lead =
    'Discover how MLAYA brings weather intelligence, destination exploration, visitor-demand forecasting and retained-data access together in one mobile application.'
  usePageMeta(useMemo(() => ({ title: 'MLAYA Features — Weather Intelligence and Tourism Planning', description: lead, path: '/features' }), []))

  return (
    <SiteLayout>
      <section aria-labelledby="features-title" className="relative overflow-hidden bg-ivory">
        <ContourField className="text-sage" opacity={0.3} />
        <div className="container-site relative grid items-center gap-12 pb-0 pt-8 lg:grid-cols-12 lg:gap-8">
          <div className="pb-4 lg:col-span-6 lg:pb-20">
            <Breadcrumbs path="/features" />
            <p className="mt-10 text-small font-semibold tracking-[0.06em] text-sunset-text">EXPLORE THE MLAYA EXPERIENCE</p>
            <h1 id="features-title" className="mt-3 text-display text-forest-dark">
              Everything you need to explore smarter.
            </h1>
            <p className="measure mt-6 text-lead text-muted">{lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="#capabilities" size="lg" iconRight={<ArrowDown aria-hidden className="size-4" />}>
                Explore Features
              </Button>
              <Button to="/download" size="lg" variant="outline" iconLeft={<Download aria-hidden className="size-4" />}>
                Download MLAYA
              </Button>
            </div>
          </div>
          <figure className="lg:col-span-6">
            <div className="flex items-end justify-center gap-3 sm:gap-5">
              {[screenshots.spots, screenshots.dashboard, screenshots.layers].map((s, i) => (
                <div key={s.id} className={i === 1 ? 'w-[36%] max-w-[240px]' : 'w-[28%] max-w-[190px] translate-y-6'}>
                  <PhoneMockup>
                    <ApplicationScreenshot screenshot={s} priority={i === 1} />
                  </PhoneMockup>
                </div>
              ))}
            </div>
            <figcaption className="mt-10 pb-6 text-center text-caption font-normal text-muted">Actual screens: Outdoor Spots, Weather dashboard, Map layers.</figcaption>
          </figure>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-y border-stone bg-surface/95 backdrop-blur-sm lg:top-20">
        <div className="container-site py-2">
          <FeatureCategoryNav />
        </div>
      </div>

      <section id="capabilities" aria-labelledby="cap-title" className="section-y scroll-mt-32 bg-surface">
        <div className="container-site">
          <h2 id="cap-title" className="text-h2 max-w-2xl">
            Capabilities by category
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Each badge states what the supplied evidence shows — a screenshot, the manual, or a conditional availability.</p>
          <div className="mt-12 flex flex-col">
            {featureCategories
              .filter((c) => c.id !== 'technology')
              .map((c) => {
                const items = featuresIn(c.id)
                return (
                  <div key={c.id} className="grid gap-6 border-t border-stone py-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <c.icon aria-hidden strokeWidth={1.75} className="size-7 text-forest" />
                      <h3 className="mt-3 text-h3">{c.name}</h3>
                      <p className="mt-2 text-muted">{c.summary}</p>
                      <Link to={c.path} className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline underline-offset-4">
                        Explore {c.name} <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                    <ul className={`grid gap-x-8 lg:col-span-8 ${items.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                      {items.map((f) => (
                        <li key={f.id} className="border-b border-stone/70 py-4 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
                          <Link to={f.path} className="group flex gap-3">
                            <f.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-forest" />
                            <span className="min-w-0">
                              <span className="block font-semibold text-ink group-hover:text-forest">{f.name}</span>
                              <span className="mt-0.5 block text-small text-muted">{f.summary}</span>
                              <FeatureAvailabilityNotice evidence={f.evidence} compact className="mt-2" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            <div className="flex flex-col gap-4 border-t border-stone pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted">Curious how MLAYA handles data under the hood?</p>
              <Button to="/features/technology" variant="outline" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                Technology &amp; research
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tour-title" className="section-y bg-forest-dark text-on-dark">
        <div className="container-site">
          <h2 id="tour-title" className="text-h2 text-on-dark">
            Take a product tour
          </h2>
          <p className="mt-3 max-w-2xl text-on-dark-muted">An interactive website tour using real screens. You are not operating the app, and no sign-in is needed.</p>
          <div className="mt-10">
            <ProductTour defaultOpen={tourOpen} />
          </div>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="roles-title" className="text-h2">
            One app, two experiences
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Intended use by role, from the manual. Exact permissions in each build aren’t verified, so access is described conditionally.</p>
          <div className="mt-10">
            <UserRoleComparison />
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site">
          <h2 id="gallery-title" className="text-h2">
            Every captured screen
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Tap any screen to view it full size. Not yet captured: {pendingScreenshotCategories.join(', ')}.</p>
          <div className="mt-10">
            <ScreenshotGrid
              groups={[
                { id: 'weather', label: 'Weather', items: [screenshots.dashboard, screenshots.layers, screenshots.timeline] },
                { id: 'destinations', label: 'Destinations', items: [screenshots.search, screenshots.spots, screenshots.saved, screenshots.addSpot] },
                { id: 'shared', label: 'Notifications & Settings', items: [screenshots.notifications, screenshots.settings] },
                { id: 'auth', label: 'Account', items: [] },
                { id: 'arrivals', label: 'Arrival Prediction', items: [] },
              ]}
            />
          </div>
        </div>
      </section>

      <FeatureCallToAction />
    </SiteLayout>
  )
}

export const args = {
  tourOpen: false,
}

export const argTypes = {
  tourOpen: { control: 'boolean' },
}

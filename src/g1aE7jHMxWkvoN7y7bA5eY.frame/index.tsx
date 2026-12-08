import React, { useMemo } from 'react'
import { Camera } from 'lucide-react'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { DestinationShowcase } from '../shared/components/features/DestinationShowcase'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { usePageMeta } from '../shared/config/seo'
import { getFeature } from '../shared/data/featureRegistry'
import { screenshots } from '../shared/data/screenshots'
import { SpotActionsDemo } from './components/SpotActionsDemo'
import { AddSpotPreview } from './components/AddSpotPreview'

type Props = Partial<typeof args>

export default function DestinationDiscovery(props: Props) {
  const { workflowStep } = { ...args, ...props }
  const lead = 'Search, explore, save and revisit tourist destinations while reviewing available weather information through MLAYA.'
  usePageMeta(useMemo(() => ({ title: 'Destination Discovery — MLAYA', description: lead, path: '/features/destinations' }), []))
  const capture = getFeature('capture')

  return (
    <FeatureDetailLayout
      path="/features/destinations"
      category="destinations"
      eyebrow="DESTINATION DISCOVERY"
      title="Discover more of Tandag City."
      lead={lead}
      visual={
        <div className="relative mx-auto flex max-w-md items-end justify-center gap-4">
          <div className="w-[44%] translate-y-6">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.search} priority />
            </PhoneMockup>
          </div>
          <div className="w-[44%]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.spots} priority />
            </PhoneMockup>
          </div>
        </div>
      }
      related={[
        { label: 'Tourist Guide', to: '/docs/tourist-guide', kind: 'doc' },
        { label: 'Getting Started', to: '/docs/getting-started', kind: 'doc' },
        { label: 'Download MLAYA', to: '/download', kind: 'feature' },
      ]}
    >
      <DestinationShowcase initialStep={workflowStep} />

      <section id="spots" aria-labelledby="spots-title" className="section-y scroll-mt-20 bg-surface">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">SPOTS, SAVED &amp; ROUTE</p>
              <h2 id="spots-title" className="mt-3 text-h2 text-forest-dark">
                Three actions on every spot.
              </h2>
            </div>
            <dl className="grid gap-5 lg:col-span-5 lg:col-start-8">
              <div>
                <dt className="font-semibold">Visit</dt>
                <dd className="text-small text-muted">Opens the selected destination in the app. It does not record a physical visit.</dd>
              </div>
              <div>
                <dt className="font-semibold">Save</dt>
                <dd className="text-small text-muted">Keeps the spot under Saved, where you can revisit or delete it.</dd>
              </div>
              <div>
                <dt className="font-semibold">Route</dt>
                <dd className="text-small text-muted">Provides available directions per the current build. Turn-by-turn, traffic or offline routing are not documented.</dd>
              </div>
            </dl>
          </div>
          <div className="mt-12">
            <SpotActionsDemo />
          </div>
        </div>
      </section>

      <section id="add-spot" aria-labelledby="add-title" className="section-y scroll-mt-20 border-t border-stone bg-ivory">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">ADD SPOT &amp; CAPTURE MOMENT</p>
            <h2 id="add-title" className="mt-3 text-h2 text-forest-dark">
              Discover places. Share your discoveries.
            </h2>
            <p className="mt-4 text-lead text-muted">
              Add Spot lets you submit a destination while connected. What happens after submission — review or publication — is not documented.
            </p>
          </div>
          <div className="mt-12">
            <AddSpotPreview />
          </div>
          <div className="mt-16 grid gap-6 border-t border-stone-strong/70 pt-10 md:grid-cols-12">
            <div className="flex gap-4 md:col-span-7">
              <Camera aria-hidden strokeWidth={1.75} className="mt-1 size-6 shrink-0 text-forest" />
              <div>
                <h3 className="text-h4">Capture Moment</h3>
                <p className="mt-2 text-muted">
                  Capture Moment is a documented dashboard shortcut (visible on the weather dashboard). Its detailed workflow requires confirmation, so it is
                  not described further here.
                </p>
              </div>
            </div>
            <FeatureAvailabilityNotice evidence={capture.evidence} note={capture.evidenceNote} className="md:col-span-4 md:col-start-9" />
          </div>
        </div>
      </section>
    </FeatureDetailLayout>
  )
}

export const args = {
  workflowStep: 'search',
}

export const argTypes = {
  workflowStep: { control: 'radio', options: ['search', 'explore', 'save', 'route'] },
}

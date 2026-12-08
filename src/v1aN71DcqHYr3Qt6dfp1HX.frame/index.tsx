import React, { useMemo, useState } from 'react'
import { AlertTriangle, ArrowRight, ImageOff } from 'lucide-react'
import { Link } from '../shared/router/Router'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { WeatherShowcase } from '../shared/components/features/WeatherShowcase'
import { ForecastTimelineDemo } from '../shared/components/features/ForecastTimelineDemo'
import { AnnotatedScreenshot } from '../shared/components/features/AnnotatedScreenshot'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { Callout } from '../shared/components/ui/Callout'
import { usePageMeta } from '../shared/config/seo'
import { getFeature, featuresIn } from '../shared/data/featureRegistry'
import { dashboardHotspots, layersHotspots, timelineHotspots } from '../shared/data/annotations'
import { screenshots } from '../shared/data/screenshots'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>

export default function WeatherIntelligence(props: Props) {
  const { page } = { ...args, ...props }
  const cfg = pages[page as PageId] ?? pages.overview
  usePageMeta(useMemo(() => ({ title: cfg.metaTitle, description: cfg.lead, path: cfg.path }), [cfg]))

  return (
    <FeatureDetailLayout
      path={cfg.path}
      category="weather"
      eyebrow={cfg.eyebrow}
      title={cfg.title}
      lead={cfg.lead}
      visual={cfg.visual}
      related={cfg.related}
    >
      {page === 'radar' && <RadarBody />}
      {page === 'wind' && <LayerBody layer="wind" />}
      {page === 'waves' && <LayerBody layer="waves" />}
      {page === 'cloud' && <CloudBody />}
      {(page === 'overview' || !pages[page as PageId]) && <OverviewBody />}
    </FeatureDetailLayout>
  )
}

export const args = {
  page: 'overview',
}

export const argTypes = {
  page: { control: 'select', options: ['overview', 'radar', 'wind', 'waves', 'cloud'] },
}

type PageId = 'overview' | 'radar' | 'wind' | 'waves' | 'cloud'

const tourist = { label: 'Tourist Guide', to: '/docs/tourist-guide', kind: 'doc' as const }
const download = { label: 'Download MLAYA', to: '/download', kind: 'feature' as const }

const heroPhone = (s = screenshots.dashboard) => (
  <div className="mx-auto w-[58%] max-w-[260px] lg:w-[64%]">
    <PhoneMockup>
      <ApplicationScreenshot screenshot={s} priority />
    </PhoneMockup>
    <p className="mt-3 text-center text-caption font-normal text-muted">Actual screenshot · values from the moment of capture</p>
  </div>
)

const pages: Record<PageId, { path: string; metaTitle: string; eyebrow: string; title: string; lead: string; visual?: React.ReactNode; related: { label: string; to: string; kind: 'feature' | 'doc' }[] }> = {
  overview: {
    path: '/features/weather',
    metaTitle: 'Weather Intelligence — MLAYA',
    eyebrow: 'WEATHER INTELLIGENCE',
    title: 'See the conditions. Understand the possibilities.',
    lead: 'Explore available weather information through map-based visualization, environmental forecasts and forecast timelines designed to support tourism planning.',
    related: [{ label: 'Weather Radar', to: '/features/weather/radar', kind: 'feature' }, tourist, download],
  },
  radar: {
    path: '/features/weather/radar',
    metaTitle: 'Weather Radar — MLAYA',
    eyebrow: 'WEATHER RADAR',
    title: 'Understand changing weather conditions at a glance.',
    lead: 'MLAYA’s documented weather radar interface gives map-based access to available weather information, helping you review conditions for a selected location.',
    visual: heroPhone(),
    related: [{ label: 'Explore Wind Forecast', to: '/features/weather/wind', kind: 'feature' }, { label: 'Read the Tourist Guide', to: '/docs/tourist-guide', kind: 'doc' }, download],
  },
  wind: {
    path: '/features/weather/wind',
    metaTitle: 'Wind Forecast — MLAYA',
    eyebrow: 'WIND FORECAST',
    title: 'Understand wind conditions before your next adventure.',
    lead: 'Explore available wind information at selected forecast times to support outdoor and coastal activity preparation.',
    visual: heroPhone(screenshots.timeline),
    related: [{ label: 'Wave Forecast', to: '/features/weather/waves', kind: 'feature' }, tourist, download],
  },
  waves: {
    path: '/features/weather/waves',
    metaTitle: 'Wave Forecast — MLAYA',
    eyebrow: 'WAVE FORECAST',
    title: 'Explore available coastal and marine conditions.',
    lead: 'Review available wave information to support preparation for tourism activities near coastal and marine environments.',
    visual: heroPhone(screenshots.layers),
    related: [{ label: 'Cloud Cover', to: '/features/weather/cloud-cover', kind: 'feature' }, tourist, download],
  },
  cloud: {
    path: '/features/weather/cloud-cover',
    metaTitle: 'Cloud Cover — MLAYA',
    eyebrow: 'CLOUD COVER',
    title: 'Discover another perspective on weather conditions.',
    lead: 'Explore available cloud cover information through MLAYA’s map-based weather layers, where supported.',
    related: [{ label: 'Destination Discovery', to: '/features/destinations', kind: 'feature' }, tourist, download],
  },
}

function OverviewBody() {
  const layers = featuresIn('weather').filter((f) => f.id !== 'timeline')
  return (
    <>
      <WeatherShowcase
        eyebrow="INTERACTIVE PREVIEW"
        title="Four map layers, one dashboard."
        lead="Select a layer to see the real screen and what it shows. This is a website preview of the app — nothing here is live."
      />
      <section aria-labelledby="layer-pages" className="section-y bg-surface">
        <div className="container-site">
          <h2 id="layer-pages" className="text-h3">
            Explore each layer
          </h2>
          <ul className="mt-8 grid border-t border-stone md:grid-cols-2 md:gap-x-10">
            {layers.map((f) => (
              <li key={f.id} className="border-b border-stone">
                <Link to={f.path} className="group flex gap-4 py-6">
                  <f.icon aria-hidden strokeWidth={1.75} className="mt-1 size-6 shrink-0 text-forest" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-display text-h4 text-ink group-hover:text-forest">
                      {f.name}
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1 block text-muted">{f.summary}</span>
                    <FeatureAvailabilityNotice evidence={f.evidence} compact className="mt-3" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="timeline" aria-labelledby="timeline-title" className="section-y scroll-mt-20 border-t border-stone bg-ivory">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">FORECAST TIMELINE</p>
            <h2 id="timeline-title" className="mt-3 text-h2 text-forest-dark">
              Explore weather information across available forecast times.
            </h2>
            <p className="mt-4 text-lead text-muted">The Timeline control lets you move through available forecast times and review the information for each.</p>
          </div>
          <div className="mt-12">
            <ForecastTimelineDemo />
          </div>
        </div>
      </section>
      <SafetyBand text={getFeature('radar').disclaimer!} />
    </>
  )
}

function RadarBody() {
  const f = getFeature('radar')
  return (
    <>
      <section aria-labelledby="radar-anno" className="section-y bg-surface">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="radar-anno" className="text-h2">
                Every part of the dashboard, explained.
              </h2>
              <p className="mt-3 text-muted">Select a number on the screen or in the list.</p>
            </div>
            <FeatureAvailabilityNotice evidence={f.evidence} note={f.evidenceNote} className="md:max-w-xs" />
          </div>
          <div className="mt-12">
            <AnnotatedScreenshot screenshot={screenshots.dashboard} hotspots={dashboardHotspots} caption="Actual MLAYA weather dashboard. The weather data provider is not documented." />
          </div>
        </div>
      </section>
      <HowTo
        steps={[
          'Allow location access, or search a place, to set the location.',
          'Read precipitation and temperature on the Weather Radar panel.',
          'Check Last Update and Forecast Time before relying on a reading.',
          'Tap Refresh while connected if the information looks old.',
          'Open Layers or Timeline to see other overlays or times.',
        ]}
      />
      <SafetyBand text={f.disclaimer!} />
    </>
  )
}

function LayerBody({ layer }: { layer: 'wind' | 'waves' }) {
  const f = getFeature(layer)
  const uses =
    layer === 'wind'
      ? ['Coastal sightseeing', 'Beach visits', 'Outdoor photography', 'Outdoor tourism activities', 'Marine-related activities']
      : ['Beach and swimming plans', 'Surfing plans', 'Boat and island trips', 'Coastal sightseeing', 'Shoreline photography']
  return (
    <>
      <section aria-labelledby="layer-anno" className={cn('section-y', layer === 'waves' ? 'bg-[#eef3f1]' : 'bg-surface')}>
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="layer-anno" className="text-h2">
                Where to find it
              </h2>
              <p className="mt-3 text-muted">
                {layer === 'wind'
                  ? 'Choose Wind Forecast in Layers, then move through times with the Timeline. Wind speed appears in your chosen unit — m/s in this capture. Direction or gust details are not documented.'
                  : 'Choose Wave Forecast in Layers. Specific wave parameters (height, direction, period) are not documented, so none are described here.'}
              </p>
            </div>
            <FeatureAvailabilityNotice evidence={f.evidence} note={f.evidenceNote} className="md:max-w-xs" />
          </div>
          <div className="mt-12">
            <AnnotatedScreenshot
              screenshot={screenshots.layers}
              hotspots={[layersHotspots[layer === 'wind' ? 'wind' : 'waves'], layersHotspots.radar, layersHotspots[layer === 'wind' ? 'waves' : 'wind'], layersHotspots.cloud]}
              caption="Actual Map layers sheet. The overlay itself has not been captured yet."
            />
          </div>
          {layer === 'wind' && (
            <div className="mt-20 border-t border-stone pt-16">
              <h2 className="text-h3">Then pick a forecast time</h2>
              <div className="mt-10">
                <AnnotatedScreenshot screenshot={screenshots.timeline} hotspots={timelineHotspots} caption="Actual Forecast timeline screen. Values are from the moment of capture." />
              </div>
            </div>
          )}
        </div>
      </section>
      <section aria-labelledby="uses" className="section-y border-t border-stone bg-ivory">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <h2 id="uses" className="text-h3 lg:col-span-4">
            When {layer === 'wind' ? 'wind' : 'wave'} information may help
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {uses.map((u) => (
                <li key={u} className="border-b border-stone-strong/60 py-3 text-ink">
                  {u}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-small text-muted">MLAYA does not classify conditions as safe or unsafe for these activities.</p>
          </div>
        </div>
      </section>
      <SafetyBand text={f.disclaimer!} />
    </>
  )
}

function CloudBody() {
  const [view, setView] = useState<'radar' | 'cloud'>('radar')
  const f = getFeature('cloud')
  return (
    <>
      <section aria-labelledby="compare" className="section-y bg-surface">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="compare" className="text-h2">
              Radar or cloud cover?
            </h2>
            <p className="mt-4 text-muted">
              The two layers show different information and are not interchangeable. Switch between them to compare what has been captured so far.
            </p>
            <div role="radiogroup" aria-label="Layer to show" className="mt-8 inline-flex rounded-[var(--radius-button)] border border-stone-strong p-1">
              {(['radar', 'cloud'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={view === v}
                  onClick={() => setView(v)}
                  className={cn('min-h-10 rounded-[var(--radius-control)] px-4 text-small font-semibold transition-colors duration-150', view === v ? 'bg-forest text-surface' : 'text-muted hover:text-ink')}
                >
                  {v === 'radar' ? 'Weather Radar' : 'Cloud Cover'}
                </button>
              ))}
            </div>
            <ol className="mt-10 flex flex-col gap-3 text-ink">
              {['Open the Layers control.', 'Select Cloud Cover.', 'View the available information.', 'Change the forecast time with Timeline.', 'Return to another layer in Layers.'].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-forest text-caption text-surface">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <FeatureAvailabilityNotice evidence={f.evidence} note={f.evidenceNote} className="mt-8" />
          </div>
          <div className="flex justify-center lg:col-span-5 lg:col-start-8">
            <figure className="w-[62%] max-w-[270px] sm:w-[44%] lg:w-[70%]">
              <PhoneMockup>
                {view === 'radar' ? (
                  <ApplicationScreenshot screenshot={screenshots.dashboard} />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center gap-3 bg-sage-soft p-6 text-center">
                    <ImageOff aria-hidden className="size-7 text-muted" />
                    <p className="text-small font-semibold text-ink">Cloud Cover capture pending</p>
                    <p className="text-caption font-normal text-muted">No screenshot of this overlay has been supplied.</p>
                  </div>
                )}
              </PhoneMockup>
              <figcaption className="mt-3 text-center text-caption font-normal text-muted">
                {view === 'radar' ? 'Actual Weather Radar screen.' : 'Preview unavailable — nothing is simulated.'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <SafetyBand text={f.disclaimer!} />
    </>
  )
}

function HowTo({ steps }: { steps: string[] }) {
  return (
    <section aria-labelledby="howto" className="section-y border-t border-stone bg-ivory">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <h2 id="howto" className="text-h3 lg:col-span-4">
          How to use it
        </h2>
        <ol className="flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-4 border-b border-stone-strong/60 pb-4 text-ink">
              <span className="font-display font-bold text-sunset-text">{String(i + 1).padStart(2, '0')}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function SafetyBand({ text }: { text: string }) {
  return (
    <div className="border-t border-stone bg-warning-soft">
      <div className="container-site flex gap-3 py-5">
        <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
        <p className="text-small text-ink">{text}</p>
      </div>
    </div>
  )
}

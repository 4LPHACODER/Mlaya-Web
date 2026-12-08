import React, { useMemo } from 'react'
import { FlaskConical, Info } from 'lucide-react'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { EmptyState } from '../shared/components/ui/Feedback'
import { usePageMeta } from '../shared/config/seo'
import { getFeature } from '../shared/data/featureRegistry'
import { planningUses } from '../shared/data/home'
import { ArrivalForecastChart } from '../shared/components/features/ArrivalForecastChart'
import { ResortOwnerWalkthrough } from './components/ResortOwnerWalkthrough'

type Props = Partial<typeof args>

export default function ArrivalPrediction(props: Props) {
  const { walkthroughStage } = { ...args, ...props }
  const f = getFeature('arrivals')
  const lead =
    'MLAYA’s documented tourist arrival prediction is intended to help resort owners prepare for potential visitor-demand changes through available forecasting information.'
  usePageMeta(useMemo(() => ({ title: 'Tourist Arrival Prediction — MLAYA', description: lead, path: '/features/arrival-prediction' }), []))

  return (
    <FeatureDetailLayout
      path="/features/arrival-prediction"
      category="arrivals"
      eyebrow="DATA-DRIVEN TOURISM PLANNING"
      title="Anticipate visitor demand. Prepare with confidence."
      lead={lead}
      visual={
        <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6">
          <p className="text-caption text-muted">Intended users</p>
          <p className="mt-1 font-display text-h4">Authorised resort owners</p>
          <p className="mt-2 text-small text-muted">Tourism-related operational planners, where applicable. No other roles are documented.</p>
          <FeatureAvailabilityNotice evidence={f.evidence} note={f.evidenceNote} className="mt-5 border-t border-stone pt-5" />
        </div>
      }
      related={[
        { label: 'Read the Resort Owner Guide', to: '/docs/resort-owner-guide', kind: 'doc' },
        { label: 'How forecasting relates to caching research', to: '/features/technology', kind: 'feature' },
        { label: 'Download MLAYA', to: '/download', kind: 'feature' },
      ]}
    >
      <section aria-labelledby="uses-title" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="uses-title" className="text-h2">
              What estimates can inform
            </h2>
            <p className="mt-4 text-muted">MLAYA provides estimates. It does not perform staffing, purchasing or facility management itself.</p>
          </div>
          <ul className="grid border-t border-stone sm:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:col-start-6">
            {planningUses.map((u) => (
              <li key={u.text} className="flex items-center gap-3 border-b border-stone py-4">
                <u.icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-forest" />
                {u.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="chart-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 id="chart-title" className="text-h2 text-forest-dark">
              How an estimate is read
            </h2>
            <p className="mt-4 text-muted">
              No verified MLAYA forecast output has been supplied. The chart below uses made-up example values so you can try the controls — past records,
              the forecast boundary and the estimate period.
            </p>
          </div>
          <div className="mt-10">
            <ArrivalForecastChart />
          </div>
        </div>
      </section>

      <section aria-labelledby="walk-title" className="section-y bg-surface">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">RESORT OWNER WORKFLOW</p>
            <h2 id="walk-title" className="mt-3 text-h2 text-forest-dark">
              Five stages, from sign-in to review.
            </h2>
            <p className="mt-4 text-muted">From the official manual. This walkthrough is informational — it does not sign you in or request any credentials.</p>
          </div>
          <div className="mt-12">
            <ResortOwnerWalkthrough initialStage={walkthroughStage} />
          </div>
        </div>
      </section>

      <section aria-labelledby="perf-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="perf-title" className="text-h3">
              Model performance
            </h2>
            <EmptyState
              className="mt-6"
              icon={FlaskConical}
              title="Research results not yet available"
              body="Forecasting error metrics (such as MAE, RMSE or MAPE) will be published here only once verified experimental results are supplied. No accuracy figure is claimed."
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-h3">Limitations</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                'Estimates are not reservations.',
                'Forecasts are not guaranteed future visitor counts.',
                'City-wide estimates do not automatically represent individual resorts.',
                'Compare estimates with your actual operational records.',
                'Refresh forecast information while connected.',
              ].map((l) => (
                <li key={l} className="flex gap-3 text-ink">
                  <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-info" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </FeatureDetailLayout>
  )
}

export const args = {
  walkthroughStage: 0,
}

export const argTypes = {
  walkthroughStage: { control: 'range', min: 0, max: 4, step: 1 },
}

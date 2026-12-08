import React, { useMemo } from 'react'
import { ArrowDown, ArrowRight, BarChart3 } from 'lucide-react'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { EmptyState } from '../shared/components/ui/Feedback'
import { usePageMeta } from '../shared/config/seo'
import { CacheSimulation } from './components/CacheSimulation'

type Props = Partial<typeof args>

export default function Technology(props: Props) {
  const { demoTtl } = { ...args, ...props }
  const lead =
    'MLAYA’s research evaluates a TTL-based caching algorithm with Random Forest cache-hit prediction for API optimisation in a mobile weather application for Tandag City tourist destinations.'
  usePageMeta(useMemo(() => ({ title: 'Application Technology — MLAYA', description: lead, path: '/features/technology' }), []))

  return (
    <FeatureDetailLayout
      path="/features/technology"
      category="technology"
      eyebrow="TECHNOLOGY & RESEARCH"
      title="Intelligent technology behind the experience."
      lead={lead}
      related={[
        { label: 'About MLAYA', to: '/about', kind: 'doc' },
        { label: 'Tourist Arrival Prediction', to: '/features/arrival-prediction', kind: 'feature' },
        { label: 'Download MLAYA', to: '/download', kind: 'feature' },
      ]}
    >
      <section aria-labelledby="verify-title" className="section-y bg-surface">
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 id="verify-title" className="text-h2">
              What is objective, what is verified
            </h2>
            <p className="mt-4 text-muted">Research objectives are not proof of deployment. This table states what the supplied materials actually show.</p>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b-2 border-stone-strong text-small text-muted">
                  <th scope="col" className="py-3 pr-4 font-semibold">Topic</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 font-semibold">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((r) => (
                  <tr key={r.topic} className="border-b border-stone align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{r.topic}</th>
                    <td className="py-4 pr-4">
                      <span className={`inline-block rounded-[var(--radius-control)] px-2 py-1 text-caption ${tone[r.status]}`}>{r.status}</span>
                    </td>
                    <td className="py-4 text-small text-muted">{r.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="ttl-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">TTL-BASED CACHING · CONCEPT</p>
              <h2 id="ttl-title" className="mt-3 text-h2 text-forest-dark">
                Reducing unnecessary requests through intelligent caching.
              </h2>
              <p className="mt-4 text-muted">
                Time-to-Live caching keeps previously retrieved data for a defined period. On each request, the cache checks whether stored information is still
                valid before deciding whether a new API request is needed. This is a conceptual explanation; the app’s actual implementation and TTL are not
                verified.
              </p>
            </div>
            <ol aria-label="TTL caching flow" className="flex flex-col items-start gap-2 lg:col-span-6 lg:col-start-7">
              {['User request', 'Cache lookup', 'Is data available?', 'Has its TTL expired?'].map((s) => (
                <React.Fragment key={s}>
                  <li className="rounded-[var(--radius-control)] border border-stone-strong bg-surface px-4 py-2.5 font-semibold">{s}</li>
                  <ArrowDown aria-hidden className="ml-6 size-4 text-muted" />
                </React.Fragment>
              ))}
              <li className="grid w-full gap-3 sm:grid-cols-2">
                <div className="rounded-[var(--radius-card)] border-l-[3px] border-success bg-success-soft p-4">
                  <p className="font-semibold text-success">Valid → cache hit</p>
                  <p className="mt-1 text-small text-ink">Return cached information.</p>
                </div>
                <div className="rounded-[var(--radius-card)] border-l-[3px] border-warning bg-warning-soft p-4">
                  <p className="font-semibold text-warning">Missing or expired → cache miss</p>
                  <p className="mt-1 text-small text-ink">Request updated information, update the cache, return it.</p>
                </div>
              </li>
            </ol>
          </div>
          <div className="mt-14">
            <CacheSimulation initialTtl={demoTtl} />
          </div>
        </div>
      </section>

      <section aria-labelledby="rf-title" className="section-y bg-surface">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">RANDOM FOREST · RESEARCH CONCEPT</p>
            <h2 id="rf-title" className="mt-3 text-h2 text-forest-dark">
              Exploring machine learning for cache optimisation.
            </h2>
            <p className="mt-4 text-muted">
              The research investigates Random Forest cache-hit prediction as a potential mechanism to support API optimisation and cache-management decisions.
              It is separate from tourist arrival forecasting.
            </p>
          </div>
          <ol aria-label="Conceptual pipeline" className="mt-10 flex flex-col gap-2 md:flex-row md:items-stretch">
            {['Request-related information', 'Feature preparation', 'Random Forest classifier', 'Cache-hit prediction', 'Potential cache-management decision'].map((s, i, a) => (
              <React.Fragment key={s}>
                <li className="flex flex-1 items-center rounded-[var(--radius-card)] border border-stone-strong bg-ivory p-4 text-small font-semibold">{s}</li>
                {i < a.length - 1 && <ArrowRight aria-hidden className="size-4 shrink-0 self-center rotate-90 text-muted md:rotate-0" />}
              </React.Fragment>
            ))}
          </ol>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['A prediction is not a cache hit', 'A predicted hit must still be confirmed by the cache: the data has to exist and be within its TTL.'],
              ['Freshness always wins', 'A model prediction must never cause expired weather data to be shown as current.'],
              ['Details not published', 'The model’s input features, thresholds and any prefetching role are not documented, so none are described.'],
            ].map(([t, b]) => (
              <div key={t} className="border-t-2 border-forest pt-4">
                <h3 className="font-display font-semibold">{t}</h3>
                <p className="mt-2 text-small text-muted">{b}</p>
              </div>
            ))}
          </div>
          <EmptyState
            className="mt-12"
            icon={BarChart3}
            title="Performance results not yet available"
            body="API response time, API-call frequency, actual cache-hit ratio and classifier precision, recall, F1 and accuracy will appear here only once verified experimental results are supplied. No improvement is claimed."
          />
        </div>
      </section>
    </FeatureDetailLayout>
  )
}

export const args = {
  demoTtl: 3,
}

export const argTypes = {
  demoTtl: { control: 'range', min: 1, max: 6, step: 1 },
}

type Status = 'Verified in app' | 'Documented' | 'Research subject' | 'Not documented'
const tone: Record<Status, string> = {
  'Verified in app': 'bg-success-soft text-success',
  Documented: 'bg-info-soft text-info',
  'Research subject': 'bg-sand-soft text-earth',
  'Not documented': 'bg-disabled-soft text-muted',
}
const matrix: { topic: string; status: Status; evidence: string }[] = [
  { topic: 'Data freshness display', status: 'Verified in app', evidence: 'Last Update and Forecast Time appear in the dashboard screenshot.' },
  { topic: 'Weather API integration', status: 'Documented', evidence: 'The app shows weather data; the provider and integration are not documented.' },
  { topic: 'TTL-based caching', status: 'Research subject', evidence: 'Named in the research title. Production TTL and deployment are not verified.' },
  { topic: 'Staleness detection', status: 'Research subject', evidence: 'Part of the TTL concept; implementation not verified.' },
  { topic: 'Random Forest cache-hit prediction', status: 'Research subject', evidence: 'Named in the research title. Integration into the current build is not verified.' },
  { topic: 'Tourist arrival forecasting', status: 'Documented', evidence: 'Described in the manual for authorised owners. Its model is not documented and is not assumed to be Random Forest.' },
  { topic: 'Performance evaluation', status: 'Research subject', evidence: 'No measured results have been supplied.' },
  { topic: 'App framework, state management, backend', status: 'Not documented', evidence: 'No technical documentation has been supplied.' },
]

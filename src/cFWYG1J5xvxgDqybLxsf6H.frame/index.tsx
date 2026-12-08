import React, { useMemo, useState } from 'react'
import { AlertTriangle, CloudSun, RefreshCw, RotateCcw, Search, Map, Send, Wifi, WifiOff } from 'lucide-react'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { StepInstruction } from '../shared/components/documentation/StepInstruction'
import { DataFreshnessIndicator } from '../shared/components/product/DataFreshnessIndicator'
import { usePageMeta } from '../shared/config/seo'
import { getFeature } from '../shared/data/featureRegistry'
import { docSections } from '../shared/data/documentation'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>
type Conn = 'online' | 'offline' | 'reconnected'

export default function OfflineFeature(props: Props) {
  const { connection } = { ...args, ...props }
  const f = getFeature('offline')
  const lead = 'MLAYA’s documented offline capability lets previously retained information be reopened when available and supported by the current build.'
  usePageMeta(useMemo(() => ({ title: 'Offline Access — MLAYA', description: lead, path: '/features/offline' }), []))
  return (
    <FeatureDetailLayout
      path="/features/offline"
      category="offline"
      eyebrow="CONNECTIVITY AWARENESS"
      title="Stay prepared when connectivity is limited."
      lead={lead}
      visual={<FeatureAvailabilityNotice evidence={f.evidence} note={f.evidenceNote} className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6" />}
      related={[
        { label: 'Offline Access guide', to: '/docs/offline-access', kind: 'doc' },
        { label: 'Troubleshooting', to: '/help/troubleshooting', kind: 'doc' },
        { label: 'Download MLAYA', to: '/download', kind: 'feature' },
      ]}
    >
      <section aria-labelledby="demo-title" className="section-y bg-surface">
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 id="demo-title" className="text-h2">
              See what changes when the signal drops.
            </h2>
            <p className="mt-4 text-muted">A website demonstration with example values. It does not touch your connection, and this website does not implement MLAYA’s caching.</p>
          </div>
          <div className="mt-10">
            <OfflineAccessDemo initial={connection as Conn} />
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-prose">
          <h2 id="steps-title" className="text-h3">
            From the manual
          </h2>
          <div className="mt-8">
            <StepInstruction steps={docSections.find((s) => s.slug === 'offline-access')!.steps} />
          </div>
        </div>
      </section>

      <div className="border-t border-stone bg-warning-soft">
        <div className="container-site flex gap-3 py-6">
          <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
          <p className="text-ink">
            <strong className="font-semibold">Offline is not live.</strong> Previously retained information may be available, but new searches, weather forecasts, map
            information and submissions may require internet access. Retention is not permanent.
          </p>
        </div>
      </div>
    </FeatureDetailLayout>
  )
}

export const args = {
  connection: 'online',
}

export const argTypes = {
  connection: { control: 'radio', options: ['online', 'offline', 'reconnected'] },
}

const STATES: { id: Conn; label: string; icon: typeof Wifi }[] = [
  { id: 'online', label: 'Online', icon: Wifi },
  { id: 'offline', label: 'Offline', icon: WifiOff },
  { id: 'reconnected', label: 'Reconnected', icon: RefreshCw },
]

function OfflineAccessDemo({ initial = 'online' }: { initial?: Conn }) {
  const [conn, setConn] = useState<Conn>(initial)
  const [refreshed, setRefreshed] = useState(false)
  const offline = conn === 'offline'
  const freshness = offline ? 'retained' : conn === 'reconnected' && !refreshed ? 'stale' : 'live'
  const updated = offline ? 'before you lost signal' : conn === 'reconnected' && !refreshed ? 'before you lost signal' : 'just now'

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div role="radiogroup" aria-label="Connection state" className="flex flex-col gap-2">
          {STATES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={conn === s.id}
              onClick={() => {
                setConn(s.id)
                setRefreshed(s.id === 'online')
              }}
              className={cn(
                'flex min-h-12 items-center gap-3 rounded-[var(--radius-button)] border px-4 text-left font-semibold transition-colors duration-150',
                conn === s.id ? 'border-forest bg-sage-soft text-ink' : 'border-stone-strong text-muted hover:text-ink',
              )}
            >
              <s.icon aria-hidden className="size-5" />
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setConn('online')
            setRefreshed(true)
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-muted hover:text-ink"
        >
          <RotateCcw aria-hidden className="size-4" /> Reset demo
        </button>
      </div>

      <div className="rounded-[var(--radius-panel)] border border-stone bg-ivory p-5 sm:p-8 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="flex items-center gap-2 text-small font-semibold">
            {offline ? <WifiOff aria-hidden className="size-4 text-wx-offline" /> : <Wifi aria-hidden className="size-4 text-success" />}
            Status: {offline ? 'No connection' : 'Connected'}
          </p>
          <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Example values · not real weather</span>
        </div>

        <div className={cn('mt-5 rounded-[var(--radius-card)] bg-surface p-5 transition-opacity duration-200', offline && 'opacity-90')}>
          <div className="flex items-center gap-3">
            <CloudSun aria-hidden className="size-6 text-forest" />
            <p className="font-display font-semibold">Weather details — example location</p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-small">
            <div>
              <dt className="text-muted">Temperature</dt>
              <dd className="text-h4">{refreshed || conn === 'online' ? '28°C' : '26°C'}</dd>
            </div>
            <div>
              <dt className="text-muted">Precipitation</dt>
              <dd className="text-h4">0 mm</dd>
            </div>
          </dl>
          <div className="mt-4">
            <DataFreshnessIndicator state={freshness} updated={updated} />
          </div>
          {offline && <p className="mt-3 text-small font-semibold text-ink">This is retained information. It is not live.</p>}
          {conn === 'reconnected' && !refreshed && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="text-small text-ink">Connected again — the details shown are still the retained copy.</p>
              <button
                type="button"
                onClick={() => setRefreshed(true)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-button)] bg-forest px-3 text-small font-semibold text-surface hover:bg-forest-hover"
              >
                <RefreshCw aria-hidden className="size-4" /> Refresh (demo)
              </button>
            </div>
          )}
        </div>

        <ul className="mt-5 grid gap-2 sm:grid-cols-3">
          {[
            { icon: Search, label: 'New search' },
            { icon: Map, label: 'New forecast / map' },
            { icon: Send, label: 'Submit a spot' },
          ].map((x) => (
            <li
              key={x.label}
              className={cn('flex items-center gap-2 rounded-[var(--radius-control)] px-3 py-2.5 text-small', offline ? 'bg-disabled-soft text-muted' : 'bg-surface text-ink')}
            >
              <x.icon aria-hidden className="size-4" />
              {x.label}
              <span className="ml-auto text-caption">{offline ? 'Needs internet' : 'Available'}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

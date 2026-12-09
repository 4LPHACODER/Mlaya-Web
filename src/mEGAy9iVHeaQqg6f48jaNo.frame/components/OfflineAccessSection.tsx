import React from 'react'
import { Wifi, WifiOff, RefreshCw, AlertTriangle } from 'lucide-react'
import { docSections } from '../../shared/data/documentation'
import { DataFreshnessIndicator } from '../../shared/components/product/DataFreshnessIndicator'
import { TextLink } from '../../shared/components/ui/TextLink'

/** Three manual steps on a connectivity line: online → offline → online again, each with its freshness label. */
export function OfflineAccessSection() {
  const steps = docSections.find((s) => s.slug === 'offline-access')!.steps
  const states = [
    { icon: Wifi, label: 'Online', freshness: <DataFreshnessIndicator state="live" updated="just now" /> },
    { icon: WifiOff, label: 'Limited connection', freshness: <DataFreshnessIndicator state="retained" updated="earlier" /> },
    { icon: RefreshCw, label: 'Reconnected', freshness: <DataFreshnessIndicator state="live" updated="after refresh" /> },
  ]
  return (
    <section id="offline" aria-labelledby="offline-title" className="section-y scroll-mt-20 bg-sage-soft">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">STAY PREPARED</p>
            <h2 id="offline-title" className="mt-3 text-h2 text-forest-dark">
              Limited connection. Previously retained information.
            </h2>
          </div>
          <p className="text-lead text-muted lg:col-span-5 lg:pt-10">
            When supported by the current build, MLAYA lets you reopen previously retained information even when connectivity is limited.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden border-t-2 border-dashed border-sage md:block" />
          {steps.map((s, i) => {
            const st = states[i]
            return (
              <li key={s.title} className="relative">
                <span className="relative inline-flex size-11 items-center justify-center rounded-full border-2 border-sage bg-surface text-forest">
                  <st.icon aria-hidden className="size-5" />
                </span>
                <p className="mt-4 text-caption text-muted">
                  Step {i + 1} · {st.label}
                </p>
                <h3 className="mt-1 text-h4">{s.title}</h3>
                <p className="mt-2 text-muted">{s.body}</p>
                <div className="mt-4">{st.freshness}</div>
              </li>
            )
          })}
        </ol>

        <div className="mt-14 flex flex-col gap-6 border-t border-sage/60 pt-8 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-2xl gap-3">
            <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
            <p className="text-ink">
              <strong className="font-semibold">Offline information is not live information.</strong>{' '}
              <span className="text-muted">
                New searches, forecasts, maps and submissions may require internet access, and retained data is not kept indefinitely.
              </span>
            </p>
          </div>
          <TextLink to="/docs/offline-access" arrow className="shrink-0 -my-[9px] py-[9px]">
            Learn about Offline Access
          </TextLink>
        </div>
      </div>
    </section>
  )
}

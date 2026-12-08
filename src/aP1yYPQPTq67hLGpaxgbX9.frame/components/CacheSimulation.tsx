import React, { useState } from 'react'
import { Clock, RefreshCw, RotateCcw, Send } from 'lucide-react'
import { cn } from '../../shared/utils/cn'

/**
 * Deterministic, local TTL cache simulation. Time advances only when you press
 * "Advance time". No network requests; counters are simulated, not measured.
 */
type Event = { n: number; kind: 'hit' | 'miss' | 'refresh'; text: string }

export function CacheSimulation({ initialTtl = 3 }: { initialTtl?: number }) {
  const [ttl, setTtl] = useState(initialTtl)
  const [now, setNow] = useState(0)
  const [storedAt, setStoredAt] = useState<number | null>(null)
  const [c, setC] = useState({ requests: 0, hits: 0, misses: 0, api: 0 })
  const [log, setLog] = useState<Event[]>([])

  const age = storedAt === null ? null : now - storedAt
  const status = storedAt === null ? 'empty' : age! < ttl ? 'valid' : 'expired'
  const push = (e: Omit<Event, 'n'>) => setLog((l) => [{ ...e, n: l.length + 1 }, ...l].slice(0, 6))

  const request = () => {
    if (status === 'valid') {
      setC((x) => ({ ...x, requests: x.requests + 1, hits: x.hits + 1 }))
      push({ kind: 'hit', text: `Cache hit — stored data is ${age} of ${ttl} time units old. No API call.` })
    } else {
      setC((x) => ({ ...x, requests: x.requests + 1, misses: x.misses + 1, api: x.api + 1 }))
      setStoredAt(now)
      push({ kind: 'miss', text: status === 'empty' ? 'Cache miss — nothing stored. Simulated API call; cache updated.' : 'Cache miss — data expired. Simulated API call; cache updated.' })
    }
  }
  const refresh = () => {
    setC((x) => ({ ...x, requests: x.requests + 1, api: x.api + 1 }))
    setStoredAt(now)
    push({ kind: 'refresh', text: 'Manual refresh — cache bypassed. Simulated API call; cache updated.' })
  }
  const reset = () => {
    setNow(0)
    setStoredAt(null)
    setC({ requests: 0, hits: 0, misses: 0, api: 0 })
    setLog([])
  }

  return (
    <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-h4">TTL cache simulation</h3>
        <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Simulated · not measured MLAYA performance</span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label htmlFor="ttl" className="text-small font-semibold">
            Demo TTL: {ttl} time units
          </label>
          <input id="ttl" type="range" min={1} max={6} value={ttl} onChange={(e) => setTtl(Number(e.target.value))} className="mt-2 h-11 w-full accent-[var(--color-forest)]" />
          <p className="text-caption font-normal text-muted">A configurable demonstration value — not the app’s production TTL.</p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <SimButton onClick={request} icon={Send} primary>
              Request data
            </SimButton>
            <SimButton onClick={() => setNow((t) => t + 1)} icon={Clock}>
              Advance time +1
            </SimButton>
            <SimButton onClick={refresh} icon={RefreshCw}>
              Refresh request
            </SimButton>
            <SimButton onClick={reset} icon={RotateCcw}>
              Reset
            </SimButton>
          </div>

          <div role="status" className="mt-6 rounded-[var(--radius-card)] bg-ivory p-4">
            <p className="text-caption text-muted">Simulated clock: t = {now}</p>
            <p className="mt-1 font-semibold">
              Cache:{' '}
              {status === 'empty' ? 'Empty' : status === 'valid' ? `Valid (age ${age} of ${ttl})` : `Expired (age ${age}, TTL ${ttl}) — not current`}
            </p>
            {status !== 'empty' && (
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone" aria-hidden>
                <div className={cn('h-full', status === 'valid' ? 'bg-success' : 'bg-warning')} style={{ width: `${Math.min(100, (age! / ttl) * 100)}%` }} />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-stone bg-stone sm:grid-cols-4">
            {[
              ['Simulated requests', c.requests],
              ['Simulated hits', c.hits],
              ['Simulated misses', c.misses],
              ['Simulated API calls', c.api],
            ].map(([k, v]) => (
              <div key={k as string} className="bg-surface p-4">
                <dt className="text-caption text-muted">{k}</dt>
                <dd className="mt-1 font-display text-h3 tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <h4 className="mt-6 text-small font-semibold">Event log</h4>
          <ol aria-live="polite" className="mt-2 flex flex-col gap-1.5">
            {log.length === 0 && <li className="text-small text-muted">Press “Request data” to begin.</li>}
            {log.map((e) => (
              <li key={e.n} className="flex gap-3 rounded-[var(--radius-control)] bg-ivory px-3 py-2 text-small">
                <span
                  className={cn(
                    'shrink-0 rounded px-1.5 text-caption font-semibold uppercase',
                    e.kind === 'hit' ? 'bg-success-soft text-success' : e.kind === 'miss' ? 'bg-warning-soft text-warning' : 'bg-info-soft text-info',
                  )}
                >
                  {e.kind}
                </span>
                {e.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

function SimButton({ onClick, icon: Icon, children, primary }: { onClick: () => void; icon: typeof Send; children: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] border px-3 text-small font-semibold transition-colors duration-150',
        primary ? 'border-forest bg-forest text-surface hover:bg-forest-hover' : 'border-stone-strong text-forest hover:bg-ivory',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {children}
    </button>
  )
}

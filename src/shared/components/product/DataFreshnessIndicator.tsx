import React from 'react'
import { CircleCheck, Clock, WifiOff } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Shows how current a piece of data is, always in words plus icon.
 *  live     — fetched this session while online
 *  stale    — older than expected; refresh recommended
 *  retained — reopened offline; not live
 */
export type Freshness = 'live' | 'stale' | 'retained'

export function DataFreshnessIndicator({ state, updated }: { state: Freshness; updated: string }) {
  const s = states[state]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-[var(--radius-control)] px-2 py-1 text-caption', s.box)}>
      <s.icon aria-hidden className="size-3.5" />
      <span className="font-semibold">{s.label}</span>
      <span className="font-normal opacity-90">· Updated {updated}</span>
    </span>
  )
}

const states = {
  live: { icon: CircleCheck, label: 'Current', box: 'bg-success-soft text-wx-fresh' },
  stale: { icon: Clock, label: 'May be outdated', box: 'bg-warning-soft text-wx-stale' },
  retained: { icon: WifiOff, label: 'Offline — not live', box: 'bg-disabled-soft text-wx-offline' },
} satisfies Record<Freshness, unknown>

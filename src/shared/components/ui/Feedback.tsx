import React from 'react'
import { Loader2, type LucideIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

/** EmptyState — an honest "nothing here yet", with an optional action. */
export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
  className,
}: {
  icon: LucideIcon
  title: string
  body: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-start gap-4 rounded-[var(--radius-panel)] border border-dashed border-stone-strong bg-surface p-6 sm:p-10', className)}>
      <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] bg-ivory text-forest">
        <Icon aria-hidden className="size-5" />
      </span>
      <div>
        <h2 className="text-h4">{title}</h2>
        <div className="measure mt-2 text-muted">{body}</div>
      </div>
      {action}
    </div>
  )
}

/** LoadingIndicator — inline spinner with a visible label. */
export function LoadingIndicator({ label = 'Loading…' }: { label?: string }) {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-small text-muted">
      <Loader2 aria-hidden className="size-4 animate-spin text-forest" />
      {label}
    </span>
  )
}

/** SkeletonLoader — placeholder bars while content loads. */
export function SkeletonLoader({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div aria-hidden className={cn('flex flex-col gap-2.5', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <span key={i} className="h-3.5 animate-pulse rounded bg-stone/70" style={{ width: `${i === lines - 1 ? 60 : 100}%` }} />
      ))}
    </div>
  )
}

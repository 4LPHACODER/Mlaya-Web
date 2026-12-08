import React from 'react'
import { AlertTriangle, CheckCircle2, Info, OctagonAlert, StickyNote } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Alert / DocumentationCallout. Tone is carried by icon + title as well as
 * colour, so status never depends on colour alone. These are interface
 * statuses — never official weather warning levels.
 */
export type CalloutTone = 'info' | 'success' | 'warning' | 'error' | 'note'

export function Callout({
  tone = 'info',
  title,
  children,
  role,
  className,
}: {
  tone?: CalloutTone
  title: string
  children?: React.ReactNode
  role?: 'status' | 'alert'
  className?: string
}) {
  const t = tones[tone]
  const Icon = t.icon
  return (
    <div role={role} className={cn('flex gap-3 rounded-[var(--radius-card)] border-l-[3px] p-4 sm:p-5', t.box, className)}>
      <Icon aria-hidden className={cn('mt-0.5 size-5 shrink-0', t.icon_)} />
      <div className="min-w-0">
        <p className="font-semibold text-ink">
          <span className="sr-only">{t.label}: </span>
          {title}
        </p>
        {children && <div className="mt-1 text-small text-muted">{children}</div>}
      </div>
    </div>
  )
}

const tones = {
  info: { icon: Info, label: 'Information', box: 'border-info bg-info-soft', icon_: 'text-info' },
  success: { icon: CheckCircle2, label: 'Success', box: 'border-success bg-success-soft', icon_: 'text-success' },
  warning: { icon: AlertTriangle, label: 'Caution', box: 'border-warning bg-warning-soft', icon_: 'text-warning' },
  error: { icon: OctagonAlert, label: 'Error', box: 'border-error bg-error-soft', icon_: 'text-error' },
  note: { icon: StickyNote, label: 'Note', box: 'border-sage bg-sage-soft', icon_: 'text-forest' },
} satisfies Record<CalloutTone, unknown>

import React from 'react'
import { CheckCircle2, BookText, CircleDashed, FlaskConical } from 'lucide-react'
import { evidenceLabel, type Evidence } from '../../data/featureRegistry'
import { cn } from '../../utils/cn'

/** Evidence badge (icon + words, never colour alone) with an optional explanatory note. */
export function FeatureAvailabilityNotice({ evidence, note, compact, className }: { evidence: Evidence; note?: string; compact?: boolean; className?: string }) {
  const s = styles[evidence]
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-[var(--radius-control)] px-2 py-1 text-caption', s.box)}>
        <s.icon aria-hidden className="size-3.5" />
        {evidenceLabel[evidence]}
      </span>
      {note && !compact && <p className="text-caption font-normal text-muted">{note}</p>}
    </div>
  )
}

const styles = {
  verified: { icon: CheckCircle2, box: 'bg-success-soft text-success' },
  documented: { icon: BookText, box: 'bg-info-soft text-info' },
  conditional: { icon: CircleDashed, box: 'bg-warning-soft text-warning' },
  research: { icon: FlaskConical, box: 'bg-sand-soft text-earth' },
} satisfies Record<Evidence, unknown>

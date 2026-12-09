import React from 'react'
import { motion } from 'framer-motion'
import { CloudSun, ChartLine, MapPinned } from 'lucide-react'
import type { CalloutIcon, HeroDevice } from './heroContent'
import { duration, ease } from '../../../shared/config/motion'
import { cn } from '../../../shared/utils/cn'

const icons: Record<CalloutIcon, typeof CloudSun> = { spots: MapPinned, radar: CloudSun, timeline: ChartLine }

/**
 * Label for one phone, placed beneath it — never over the screen.
 * It is a toggle button: hover or focus previews the highlight of the area it describes
 * on that phone's screenshot; click/Enter/Space pins it (aria-pressed); Escape clears.
 * The detail line is always visible, so nothing depends on hover.
 */
export function FeatureCallout({
  callout,
  id,
  pressed,
  highlighted,
  onPreview,
  onToggle,
  entranceDelay,
  className,
}: {
  callout: HeroDevice['callout']
  id: string
  pressed: boolean
  highlighted: boolean
  onPreview: (on: boolean) => void
  onToggle: () => void
  /** Seconds; null renders the final state (reduced motion). */
  entranceDelay: number | null
  className?: string
}) {
  const Icon = icons[callout.icon]
  const animate = entranceDelay !== null
  return (
    <motion.li
      className={cn('relative flex flex-col items-center text-center', className)}
      initial={animate ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.slow, ease: ease.out, delay: entranceDelay ?? 0 }}
    >
      <span aria-hidden className="mb-2 flex flex-col items-center">
        <motion.span
          className={cn('h-4 w-px origin-bottom bg-gradient-to-b from-transparent transition-colors', highlighted ? 'to-sand' : 'to-sand/60')}
          initial={animate ? { scaleY: 0 } : false}
          animate={{ scaleY: 1 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: (entranceDelay ?? 0) + 0.1 }}
        />
        <span className={cn('size-1.5 rounded-full bg-sand transition-transform duration-150', highlighted && 'scale-150')} />
      </span>
      <button
        type="button"
        aria-pressed={pressed}
        aria-describedby={`${id}-detail`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onPreview(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && onPreview(false)}
        onFocus={() => onPreview(true)}
        onBlur={() => onPreview(false)}
        onClick={onToggle}
        className={cn(
          'inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border py-1.5 pl-1.5 pr-3 @max-[34rem]:pl-3',
          'transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out-strong)] active:scale-[0.98]',
          highlighted ? 'border-sand/70 bg-sand/15' : 'border-on-dark-line/80 bg-forest-ink/60 hover:border-on-dark-muted/60',
        )}
      >
        <span className="inline-flex size-6 items-center justify-center rounded-md bg-sand/15 text-sand @max-[34rem]:hidden">
          <Icon aria-hidden className="size-3.5" />
        </span>
        <span className="whitespace-nowrap text-caption font-semibold text-on-dark @max-[34rem]:text-[0.75rem]">{callout.label}</span>
      </button>
      <span id={`${id}-detail`} className="mt-1.5 max-w-[22ch] text-[0.75rem] leading-snug text-on-dark-muted">
        {callout.detail}
      </span>
    </motion.li>
  )
}

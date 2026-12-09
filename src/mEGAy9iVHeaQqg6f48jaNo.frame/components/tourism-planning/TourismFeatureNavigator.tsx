import React, { useRef, useState } from 'react'
import { CalendarDays, ChartNoAxesCombined, ClipboardList, TrendingUp, type LucideIcon } from 'lucide-react'
import { cn } from '../../../shared/utils/cn'
import { features, type FeatureId } from './tourismPlanningModel'

export const featureIcons: Record<FeatureId, LucideIcon> = {
  demand: ChartNoAxesCombined,
  estimate: TrendingUp,
  season: CalendarDays,
  plan: ClipboardList,
}

export const tabId = (prefix: string, id: FeatureId) => `${prefix}-tab-${id}`
/** One persistent panel: the devices never unmount, only their content changes. */
export const panelId = (prefix: string) => `${prefix}-panel`

/**
 * One tablist with manual activation: Left/Right (and Up/Down) and Home/End move focus in DOM
 * order with wrapping; Enter, Space or a pointer activates. Only the focused tab is a tab stop.
 */
export function TourismFeatureNavigator({ active, idPrefix, onSelect }: { active: FeatureId; idPrefix: string; onSelect: (feature: FeatureId) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [focusIndex, setFocusIndex] = useState(() => features.findIndex((f) => f.id === active))
  const activeIndex = features.findIndex((f) => f.id === active)

  const move = (to: number) => {
    const i = (to + features.length) % features.length
    setFocusIndex(i)
    refs.current[i]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => move(i + 1),
      ArrowDown: () => move(i + 1),
      ArrowLeft: () => move(i - 1),
      ArrowUp: () => move(i - 1),
      Home: () => move(0),
      End: () => move(features.length - 1),
    }
    const fn = keys[e.key]
    if (fn) {
      e.preventDefault()
      fn()
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Tourism planning features"
      className="grid grid-cols-1 gap-2 min-[26rem]:grid-cols-2 lg:grid-cols-4"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusIndex(activeIndex)
      }}
    >
      {features.map((f, i) => {
        const selected = f.id === active
        const Icon = featureIcons[f.id]
        return (
          <button
            key={f.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            id={tabId(idPrefix, f.id)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId(idPrefix)}
            tabIndex={i === focusIndex ? 0 : -1}
            onFocus={() => setFocusIndex(i)}
            onClick={() => onSelect(f.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'group relative flex min-h-14 items-center gap-3 rounded-[var(--radius-button)] border px-3 py-2 text-left font-semibold transition-colors duration-150',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
              selected
                ? 'border-forest-dark bg-forest-dark text-on-dark shadow-[inset_0_-3px_0_var(--color-sand)]'
                : 'border-stone-strong bg-surface text-ink hover:bg-sage-soft active:bg-forest-hover active:text-on-dark',
            )}
          >
            <span
              className={cn(
                'inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-150',
                selected ? 'bg-forest text-on-dark' : 'bg-sage-soft text-forest group-hover:bg-surface',
              )}
            >
              <Icon aria-hidden strokeWidth={1.75} className="size-5" />
            </span>
            <span className="leading-snug">{f.label}</span>
          </button>
        )
      })}
    </div>
  )
}

import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

type Step = { id: string; icon: LucideIcon; name: string; body: string; note?: string }

export function StepSelector<T extends Step>({ label, steps, active, onSelect }: {
  label: string; steps: readonly T[]; active: string; onSelect: (id: T['id']) => void
}) {
  return (
    <ol aria-label={label} className="mt-10 flex flex-col">
      {steps.map((s, i) => {
        const selected = s.id === active
        return (
          <li key={s.id}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(s.id)}
              className={cn(
                'group grid w-full grid-cols-[2.75rem_1fr] gap-4 border-l-2 py-4 pl-4 text-left transition-colors duration-150',
                selected ? 'border-forest' : 'border-stone-strong hover:border-sage',
              )}
            >
              <span
                className={cn(
                  'inline-flex size-11 items-center justify-center rounded-full transition-colors duration-150',
                  selected ? 'bg-forest text-surface' : 'bg-surface text-forest group-hover:bg-sage-soft',
                )}
              >
                <s.icon aria-hidden strokeWidth={1.75} className="size-5" />
              </span>
              <span className="pt-1">
                <span className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <span className="text-small text-muted">{i + 1}.</span> {s.name}
                </span>
                <span className={cn('mt-1 block text-small', selected ? 'text-ink' : 'text-muted')}>{s.body}</span>
                {selected && s.note && <span className="mt-1 block text-caption text-earth">{s.note}</span>}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

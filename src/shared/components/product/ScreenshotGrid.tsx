import React, { useMemo, useState } from 'react'
import { Expand } from 'lucide-react'
import type { Screenshot } from '../../data/screenshots'
import { PhoneMockup } from './PhoneMockup'
import { ApplicationScreenshot } from './ApplicationScreenshot'
import { Lightbox } from '../ui/Lightbox'
import { cn } from '../../utils/cn'

/**
 * Filterable grid of real screenshots with the shared full-screen Lightbox
 * (keyboard ←/→, Escape, focus return). Only categories with assets appear.
 */
export function ScreenshotGrid({ groups }: { groups: { id: string; label: string; items: Screenshot[] }[] }) {
  const available = groups.filter((g) => g.items.length > 0)
  const [filter, setFilter] = useState<string>('all')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => {
    const list = filter === 'all' ? available.flatMap((g) => g.items) : available.find((g) => g.id === filter)?.items ?? []
    return list.filter((s, i, a) => a.findIndex((x) => x.id === s.id) === i)
  }, [filter, available])

  return (
    <div>
      <div role="group" aria-label="Filter screenshots" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ id: 'all', label: 'All' }, ...available].map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={filter === g.id}
            onClick={() => setFilter(g.id)}
            className={cn(
              'min-h-10 shrink-0 rounded-[var(--radius-control)] px-3 text-small transition-colors duration-150',
              filter === g.id ? 'bg-forest font-semibold text-surface' : 'bg-ivory text-muted hover:text-ink',
            )}
          >
            {g.label}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((s, i) => (
          <li key={s.id}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`View ${s.title} full screen`} className="group block w-full text-left">
              <PhoneMockup className="transition-transform duration-200 ease-[var(--ease-out-strong)] group-hover:-translate-y-1">
                <ApplicationScreenshot screenshot={s} />
              </PhoneMockup>
              <span className="mt-3 flex items-center gap-1.5 text-small font-semibold text-ink">
                {s.title} <Expand aria-hidden className="size-3.5 text-muted" />
              </span>
              <span className="mt-0.5 block text-caption font-normal text-muted">{s.description}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        label="Screenshot viewer"
        index={open}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
        items={items.map((s) => ({
          id: s.id,
          title: s.title,
          description: s.description,
          render: () => (
            <div className="h-full max-h-[80vh]" style={{ aspectRatio: `${s.width} / ${s.height}` }}>
              <div className="size-full overflow-hidden rounded-[var(--radius-card)]">
                <ApplicationScreenshot screenshot={s} priority sizes="(min-aspect-ratio: 1/1) 36vh, 90vw" />
              </div>
            </div>
          ),
        }))}
      />
    </div>
  )
}

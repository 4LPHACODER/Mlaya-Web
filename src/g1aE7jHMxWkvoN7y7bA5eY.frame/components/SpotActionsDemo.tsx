import React, { useState } from 'react'
import { Bookmark, BookmarkCheck, Compass, Navigation, RotateCcw, Trash2, MapPin } from 'lucide-react'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../shared/data/screenshots'
import { cn } from '../../shared/utils/cn'

/**
 * Website demonstration of Visit / Save / Route on one spot. The spot is the
 * one shown in the supplied Outdoor Spots screenshot (name and category only —
 * its distance and weather belonged to the capture). State is local and
 * temporary; no account or database is touched, and no route is drawn.
 */
const SPOT = { name: 'Tandag City Plaza', categories: ['Leisure', 'Park'] }

export function SpotActionsDemo() {
  const [saved, setSaved] = useState(false)
  const [message, setMessage] = useState<{ action: string; text: string } | null>(null)

  const act = (action: 'visit' | 'save' | 'route') => {
    if (action === 'visit') setMessage({ action: 'Visit', text: 'In the app, Visit opens this destination. This website does not open anything.' })
    if (action === 'route') setMessage({ action: 'Route', text: 'In the app, Route provides available directions. No route is drawn on this website.' })
    if (action === 'save') {
      setSaved((s) => !s)
      setMessage({ action: 'Save', text: saved ? 'Removed from the demo Saved list.' : 'Added to the demo Saved list below. Nothing is saved to an account.' })
    }
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <div className="rounded-[var(--radius-panel)] border border-stone bg-ivory p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-caption text-muted">Example spot from the Outdoor Spots screenshot</p>
            <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Website demo</span>
          </div>
          <div className="mt-4 rounded-[var(--radius-card)] bg-surface p-5 shadow-[var(--shadow-raise)]">
            <p className="flex items-center gap-2 font-display text-h4">
              <MapPin aria-hidden className="size-5 text-forest" /> {SPOT.name}
            </p>
            <ul className="mt-3 flex gap-2">
              {SPOT.categories.map((c) => (
                <li key={c} className="rounded-full bg-ivory px-3 py-1 text-caption text-ink">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              <DemoButton icon={Compass} label="Visit" onClick={() => act('visit')} />
              <DemoButton icon={saved ? BookmarkCheck : Bookmark} label={saved ? 'Saved' : 'Save'} pressed={saved} onClick={() => act('save')} />
              <DemoButton icon={Navigation} label="Route" primary onClick={() => act('route')} />
            </div>
          </div>
          <p aria-live="polite" className="mt-4 min-h-12 text-small text-ink">
            {message && (
              <>
                <span className="font-semibold">{message.action}: </span>
                {message.text}
              </>
            )}
          </p>

          <div className="mt-4 border-t border-stone-strong/70 pt-5">
            <p className="text-small font-semibold">Demo Saved list</p>
            {saved ? (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-[var(--radius-control)] bg-surface px-4 py-3">
                <span className="text-small">{SPOT.name}</span>
                <button
                  type="button"
                  onClick={() => act('save')}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] px-3 text-caption font-semibold text-error transition-colors duration-150 hover:bg-error-soft"
                >
                  <Trash2 aria-hidden className="size-4" /> Delete
                </button>
              </div>
            ) : (
              <p className="mt-2 text-small text-muted">Empty. Tap Save above.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSaved(false)
              setMessage(null)
            }}
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-muted hover:text-ink"
          >
            <RotateCcw aria-hidden className="size-4" /> Reset demo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:col-start-9">
        {[screenshots.spots, screenshots.saved].map((s) => (
          <figure key={s.id}>
            <PhoneMockup>
              <ApplicationScreenshot screenshot={s} />
            </PhoneMockup>
            <figcaption className="mt-2 text-center text-caption font-normal text-muted">Actual: {s.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

function DemoButton({ icon: Icon, label, onClick, primary, pressed }: { icon: typeof Compass; label: string; onClick: () => void; primary?: boolean; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] border text-small font-semibold transition-colors duration-150',
        primary ? 'border-forest bg-forest text-surface hover:bg-forest-hover' : 'border-stone-strong bg-surface text-ink hover:border-forest',
        pressed && 'border-forest bg-sage-soft',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {label}
    </button>
  )
}

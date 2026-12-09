import React, { useRef, useState } from 'react'
import { motion, useReducedMotion, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import type { Screenshot } from '../../data/screenshots'
import { PhoneMockup } from './PhoneMockup'
import { ApplicationScreenshot } from './ApplicationScreenshot'
import { Lightbox } from '../ui/Lightbox'
import { cn } from '../../utils/cn'

/**
 * Accessible carousel of real screenshots (APG carousel pattern): previous /
 * next buttons, a slide picker, ←/→ keys when focused, swipe on touch, and a
 * full-screen lightbox. Only nearby slides load their images.
 */
export function ScreenshotGallery({ items, tone = 'dark' }: { items: Screenshot[]; tone?: 'dark' | 'light' }) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const reduce = useReducedMotion()
  const liveRef = useRef<HTMLParagraphElement>(null)
  const n = items.length
  const go = (i: number) => setIndex((i + n) % n)
  const current = items[index]
  const dark = tone === 'dark'

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(index + 1)
    else if (info.offset.x > 60) go(index - 1)
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="MLAYA application screenshots"
      onKeyDown={(e) => {
        if (lightbox !== null) return
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Stage */}
        <div className="relative lg:col-span-7">
          <div className="relative mx-auto flex h-[min(640px,150vw)] max-w-[640px] items-center justify-center overflow-hidden">
            {items.map((s, i) => {
              let offset = i - index
              if (offset > n / 2) offset -= n
              if (offset < -n / 2) offset += n
              const visible = Math.abs(offset) <= 1
              return (
                <motion.div
                  key={s.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}: ${s.title}`}
                  aria-hidden={offset !== 0}
                  drag={offset === 0 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={onDragEnd}
                  animate={{
                    x: `${offset * 72}%`,
                    scale: offset === 0 ? 1 : 0.82,
                    opacity: offset === 0 ? 1 : visible ? 0.35 : 0,
                  }}
                  transition={reduce ? { duration: 0 } : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className={cn('absolute w-[46%] max-w-[270px] sm:w-[40%]', offset === 0 ? 'z-10 cursor-grab active:cursor-grabbing' : 'pointer-events-none')}
                >
                  <PhoneMockup>{visible ? <ApplicationScreenshot screenshot={s} /> : <span className="block size-full bg-stone" />}</PhoneMockup>
                </motion.div>
              )
            })}
          </div>
          <Arrow dir="prev" dark={dark} onClick={() => go(index - 1)} />
          <Arrow dir="next" dark={dark} onClick={() => go(index + 1)} />
        </div>

        {/* Caption + picker */}
        <div className="lg:col-span-5">
          <p ref={liveRef} aria-live="polite" className={cn('text-caption', dark ? 'text-on-dark-muted' : 'text-muted')}>
            {index + 1} / {n} · {current.category}
          </p>
          <h3 className={cn('mt-2 text-h3', dark && 'text-on-dark')}>{current.title}</h3>
          <p className={cn('measure mt-3', dark ? 'text-on-dark-muted' : 'text-muted')}>{current.description}</p>
          <button
            type="button"
            onClick={() => setLightbox(index)}
            className={cn(
              'mt-6 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border px-4 text-small font-semibold transition-colors duration-150',
              dark ? 'border-on-dark-line text-on-dark hover:bg-white/5' : 'border-stone-strong text-forest hover:bg-sage-soft/50',
            )}
          >
            <Expand aria-hidden className="size-4" /> View full screen
          </button>

          <div role="group" aria-label="Choose a screenshot" className="mt-8 flex flex-wrap gap-2">
            {items.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show ${s.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
                className={cn(
                  'min-h-9 rounded-[var(--radius-control)] px-3 text-caption transition-colors duration-150',
                  i === index
                    ? dark
                      ? 'bg-sand font-semibold text-forest-ink'
                      : 'bg-forest font-semibold text-surface'
                    : dark
                      ? 'bg-white/5 text-on-dark-muted hover:bg-white/10 hover:text-on-dark'
                      : 'bg-ivory text-muted hover:text-ink',
                )}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        label="Screenshot viewer"
        index={lightbox}
        onIndexChange={(i) => {
          setLightbox(i)
          setIndex(i)
        }}
        onClose={() => setLightbox(null)}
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

function Arrow({ dir, dark, onClick }: { dir: 'prev' | 'next'; dark: boolean; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous screenshot' : 'Next screenshot'}
      className={cn(
        'absolute top-1/2 z-20 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-150',
        dir === 'prev' ? 'left-0' : 'right-0',
        dark ? 'border-on-dark-line bg-forest-dark text-on-dark hover:bg-forest' : 'border-stone-strong bg-surface text-forest hover:bg-ivory',
      )}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  )
}

import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertTriangle, Info } from 'lucide-react'
import { weatherLayers } from '../../data/home'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { siteConfig } from '../../config/site'
import { cn } from '../../utils/cn'
import { ContourField } from './ContourField'

/**
 * The strongest product section: an accessible tab set (WAI-ARIA tabs,
 * arrow-key navigation) that swaps the real screenshot, heading and labels.
 */
export function WeatherShowcase({
  initialTab = 'radar',
  eyebrow = 'WEATHER INTELLIGENCE',
  title = 'Understand the conditions before you go.',
  lead = 'Explore available weather conditions through map-based visualization, forecast information and environmental insights designed to support tourism planning.',
  note,
}: {
  initialTab?: string
  eyebrow?: string
  title?: string
  lead?: string
  /** Optional line under the lead, e.g. "Interactive website preview". */
  note?: string
}) {
  const [active, setActive] = useState(() => weatherLayers.find((l) => l.id === initialTab)?.id ?? 'radar')
  const layer = weatherLayers.find((l) => l.id === active)!
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reduce = useReducedMotion()

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = weatherLayers.length
    const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (next < 0) return
    e.preventDefault()
    setActive(weatherLayers[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="weather" aria-labelledby="weather-title" className="relative scroll-mt-20 overflow-hidden bg-forest-dark text-on-dark">
      <ContourField className="text-on-dark-line" opacity={0.6} />
      <div className="container-site section-y relative">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-small font-semibold tracking-[0.06em] text-sand">{eyebrow}</p>
            <h2 id="weather-title" className="mt-3 text-h2 text-on-dark">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
            <p className="text-lead text-on-dark-muted">{lead}</p>
            {note && <p className="mt-3 text-caption text-sand">{note}</p>}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Weather layers"
          className="-mx-4 mt-12 flex gap-1 overflow-x-auto border-b border-on-dark-line px-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          {weatherLayers.map((l, i) => {
            const selected = l.id === active
            return (
              <button
                key={l.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`wx-tab-${l.id}`}
                aria-selected={selected}
                aria-controls="wx-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(l.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'relative flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap px-4 text-small font-semibold transition-colors duration-150',
                  selected ? 'text-on-dark' : 'text-on-dark-muted hover:text-on-dark',
                )}
              >
                <l.icon aria-hidden strokeWidth={1.75} className={cn('size-4', selected && 'text-sand')} />
                {l.name}
                {selected && (
                  <motion.span
                    layoutId={reduce ? undefined : 'wx-underline'}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-x-3 -bottom-px h-0.5 bg-sand"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div id="wx-panel" role="tabpanel" aria-labelledby={`wx-tab-${active}`} className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h3 className="text-h3 text-on-dark">{layer.heading}</h3>
            <p className="measure mt-4 text-on-dark-muted">{layer.body}</p>
            <ul aria-label="What you’ll see" className="mt-6 flex flex-wrap gap-2">
              {layer.labels.map((label) => (
                <li key={label} className="rounded-[var(--radius-control)] border border-on-dark-line px-2.5 py-1 text-caption text-on-dark">
                  {label}
                </li>
              ))}
            </ul>
            {layer.pendingNote && (
              <p className="mt-6 flex gap-2 text-small text-sand">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
                {layer.pendingNote}
              </p>
            )}
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:col-start-7">
            <div className="relative w-[62%] max-w-[290px] sm:w-[44%] lg:w-[56%]">
              <PhoneMockup>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={layer.screenshot.id}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="size-full"
                  >
                    <ApplicationScreenshot screenshot={layer.screenshot} />
                  </motion.div>
                </AnimatePresence>
              </PhoneMockup>
              <p className="mt-4 text-center text-caption font-normal text-on-dark-muted">
                {layer.exact ? `Actual screenshot: ${layer.screenshot.title}.` : `Actual screenshot: ${layer.screenshot.title} selector.`} Values are
                from the moment of capture, not live.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-14 flex gap-3 border-t border-on-dark-line pt-6 text-small text-on-dark-muted">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-sand" />
          {siteConfig.disclaimer.replace('Weather information and tourist arrival forecasts are', 'Weather and activity-related information is')}
        </p>
      </div>
    </section>
  )
}

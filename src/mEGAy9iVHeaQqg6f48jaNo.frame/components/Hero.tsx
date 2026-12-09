import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { siteConfig } from '../../shared/config/site'
import { duration, ease, heroTimeline, range, spring } from '../../shared/config/motion'
import { useFinePointer } from '../../shared/hooks/useFinePointer'
import { usePauseOffscreen } from '../../shared/hooks/usePauseOffscreen'
import { useFrameBudget } from '../../shared/hooks/useFrameBudget'
import { cn } from '../../shared/utils/cn'
import { GeospatialBackground } from './hero/GeospatialBackground'
import { HeroHeadline } from './hero/HeroHeadline'
import { HeroActions } from './hero/HeroActions'
import { ProductShowcase } from './hero/ProductShowcase'
import { heroCopy } from './hero/heroContent'

/**
 * Homepage hero — "Night Terrain" (ENHANCING_UI&UX_MLAYA_WEBSITE.md §5–7).
 * Composer: content lives in hero/heroContent.ts, pieces in hero/*.
 *
 * Motion model
 *  - Entrance (≤ 1.6 s, interactive from first paint): eyebrow and CTAs fade/rise; headline words
 *    rise from a mask; lead and front phone rise without fading (LCP-safe); rear phones slide out;
 *    callouts and connectors follow.
 *  - Pointer depth: one pair of springs (x, y ∈ [-0.5, 0.5]) from pointer moves anywhere in the hero
 *    drives phone tilt/parallax, contour parallax and the pointer light. Fine pointers only.
 *  - Ambient loops (float, radar, contours, particles) pause off-screen or in a hidden tab. If the device
 *    cannot hold ~40 fps with them, the background loops and pointer effects switch off (phones still float).
 *  - Scroll: the stage drifts up to 40 px as the hero leaves. No scroll hijacking.
 *  - Reduced motion: final state, no loops, no pointer effects.
 */
export function Hero({ showAnnotations = true }: { showAnnotations?: boolean }) {
  const reduce = !!useReducedMotion()
  const finePointer = useFinePointer()
  const [ref, onScreen] = usePauseOffscreen<HTMLElement>()
  // Background loops and pointer depth run only if the device keeps frames under budget (useFrameBudget).
  const smooth = useFrameBudget(!reduce && onScreen)
  const ambientBackdrop = !reduce && smooth
  const interactive = finePointer && !reduce && smooth

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, spring.soft)
  const y = useSpring(rawY, spring.soft)
  const [pointerInside, setPointerInside] = useState(false)

  // The hero's box is read on enter and on scroll/resize, never per move: reading layout while
  // springs are writing transforms would force a synchronous layout on every pointer event.
  const rect = useRef<DOMRect | null>(null)
  const measure = useCallback(() => {
    rect.current = ref.current?.getBoundingClientRect() ?? null
  }, [ref])
  useEffect(() => {
    if (!pointerInside) return
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [pointerInside, measure])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return
      const r = rect.current ?? (measure(), rect.current)
      if (!r) return
      rawX.set((e.clientX - r.left) / r.width - 0.5)
      rawY.set((e.clientY - r.top) / r.height - 0.5)
    },
    [measure, rawX, rawY],
  )
  const onPointerEnter = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return
      measure()
      setPointerInside(true)
    },
    [measure],
  )
  const onPointerLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
    setPointerInside(false)
  }, [rawX, rawY])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -range.scrollDriftPx])

  const pointer = interactive ? { x, y } : null
  const enter = (delay: number, dy = 12) =>
    reduce ? {} : { initial: { opacity: 0, y: dy }, animate: { opacity: 1, y: 0 }, transition: { duration: duration.slow, ease: ease.out, delay } }
  const rise = (delay: number, dy = 12) =>
    reduce ? {} : { initial: { y: dy }, animate: { y: 0 }, transition: { duration: duration.hero, ease: ease.emphasized, delay } }

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      onPointerMove={interactive ? onPointerMove : undefined}
      onPointerEnter={interactive ? onPointerEnter : undefined}
      onPointerLeave={interactive ? onPointerLeave : undefined}
      data-ambient={ambientBackdrop ? 'full' : 'reduced'}
      className={cn('focus-scope-dark relative isolate overflow-x-clip text-on-dark', !onScreen && 'paused-ambient')}
    >
      <GeospatialBackground pointer={pointer} ambient={ambientBackdrop} lightOn={pointerInside} />
      <div className="container-site grid items-center gap-x-10 gap-y-14 pb-28 pt-12 md:pb-32 md:pt-16 lg:min-h-[clamp(40rem,calc(100svh-5rem),75rem)] lg:grid-cols-2 lg:pb-24 lg:pt-12 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <motion.p {...enter(heroTimeline.eyebrow, 8)} className="eyebrow flex items-center gap-3 text-sand">
            <motion.span
              aria-hidden
              className="h-px w-6 origin-left bg-sand/70"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: duration.slow, ease: ease.out, delay: heroTimeline.eyebrow + 0.1 }}
            />
            {heroCopy.eyebrow}
          </motion.p>
          <div className="mt-5">
            <HeroHeadline animate={!reduce} />
          </div>
          <motion.p {...rise(heroTimeline.lead, 8)} className="mt-6 max-w-[58ch] text-lead text-on-dark-muted">
            {heroCopy.lead}
          </motion.p>
          <motion.div {...enter(heroTimeline.actions, 8)} className="mt-9">
            <HeroActions />
          </motion.div>
          <motion.p {...enter(heroTimeline.actions + 0.12, 6)} className="mt-7 flex items-start gap-2 text-small text-on-dark-muted">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-sand" />
            Designed for tourists and resort owners in {siteConfig.coverageShort}.
          </motion.p>
        </div>

        <motion.div {...rise(heroTimeline.primaryDevice, 28)} className="xl:col-span-6">
          <ProductShowcase showCallouts={showAnnotations} pointer={pointer} ambient={!reduce} radarMotion={ambientBackdrop} drift={drift} />
        </motion.div>
      </div>
    </section>
  )
}

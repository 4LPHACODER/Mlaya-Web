import React, { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion'
import { PhoneMockup } from '../../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../../shared/data/screenshots'
import { duration, ease, heroTimeline, range } from '../../../shared/config/motion'
import { cn } from '../../../shared/utils/cn'
import { FeatureCallout } from './FeatureCallout'
import { heroCopy, heroDevices, type DevicePosition, type HeroDevice, type ScreenRegion } from './heroContent'

/**
 * Three real MLAYA screens in a layered stage.
 *
 * Sizing: --pw is the front phone width. It is capped by the viewport height (so the stage fits
 * the first screen), by the column width (cqw of the @container) and by 300px. Rear phones are
 * 0.8 × --pw, rotated ±7°; the stage reserves 0.11 × --pw on each side for that rotation, so
 * nothing is clipped and nothing overflows the page. Below md only the front phone is shown.
 * All boxes derive from --pw and fixed aspect ratios: no layout shift while images load.
 *
 * Motion (Phase 3): pointer tilt (±4°) and depth parallax (front ±6px, rear 0.4×) from the hero's
 * pointer springs, idle float, rear phones sliding out from behind the front one, and callouts that
 * highlight the area of the screenshot they describe. `pointer` is null for touch or reduced motion;
 * `ambient` false disables loops and entrances.
 */
const positionClass: Record<DevicePosition, string> = {
  left: 'absolute left-[calc(var(--pw)*0.11)] top-[calc(var(--pw)*0.2)] hidden w-[calc(var(--pw)*0.8)] -rotate-[7deg] md:block',
  center: 'relative z-10 mx-auto w-[var(--pw)]',
  right: 'absolute right-[calc(var(--pw)*0.11)] top-[calc(var(--pw)*0.2)] hidden w-[calc(var(--pw)*0.8)] rotate-[7deg] md:block',
}
const floatDelay: Record<DevicePosition, string> = { center: '0s', left: '-2.3s', right: '-4.6s' }

export type PointerSprings = { x: MotionValue<number>; y: MotionValue<number> }

export function ProductShowcase({
  showCallouts = true,
  pointer,
  ambient,
  radarMotion = ambient,
  drift,
}: {
  showCallouts?: boolean
  pointer: PointerSprings | null
  ambient: boolean
  /** Radar sweep and pulse (off when the frame-budget guard trips). */
  radarMotion?: boolean
  /** Scroll-linked vertical drift of the whole stage (px). */
  drift?: MotionValue<number>
}) {
  const [preview, setPreview] = useState<DevicePosition | null>(null)
  const [pinned, setPinned] = useState<DevicePosition | null>(null)
  const active = preview ?? pinned

  return (
    <figure className="@container">
      <motion.div
        style={{ y: drift }}
        className={cn(
          'relative mx-auto',
          '[--pw:min(64cqw,250px)] md:[--pw:min(34cqw,240px)]',
          'lg:[--pw:min(48cqw,clamp(210px,calc((100svh-19.5rem)/2.2),300px))]',
          'w-[var(--pw)] md:w-[calc(var(--pw)*2.08)]',
        )}
      >
        <RadarRings ambient={radarMotion} />
        <TiltStage pointer={pointer}>
          {heroDevices.map((d) => (
            <div
              key={d.position}
              className={positionClass[d.position]}
              onPointerEnter={(e) => pointer && e.pointerType === 'mouse' && setPreview(d.position)}
              onPointerLeave={(e) => pointer && e.pointerType === 'mouse' && setPreview(null)}
            >
              <Device device={d} pointer={pointer} ambient={ambient} active={active} />
            </div>
          ))}
        </TiltStage>

        {showCallouts && (
          <ul
            aria-label="Screens shown — select one to highlight it"
            className="relative z-10 mt-5 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-2"
            onKeyDown={(e) => {
              if (e.key === 'Escape' && (pinned || preview)) {
                setPinned(null)
                setPreview(null)
              }
            }}
          >
            {heroDevices.map((d, i) => (
              <FeatureCallout
                key={d.position}
                id={`hero-callout-${d.position}`}
                callout={d.callout}
                pressed={pinned === d.position}
                highlighted={active === d.position}
                onPreview={(on) => setPreview(on ? d.position : null)}
                onToggle={() => setPinned((p) => (p === d.position ? null : d.position))}
                entranceDelay={ambient ? heroTimeline.callouts + i * 0.12 : null}
                className={d.position === 'center' ? 'md:order-2' : d.position === 'left' ? 'hidden md:order-1 md:flex' : 'hidden md:order-3 md:flex'}
              />
            ))}
          </ul>
        )}
      </motion.div>
      <figcaption className="mx-auto mt-4 max-w-[62ch] text-balance text-center text-caption font-normal text-on-dark-muted/80">{heroCopy.caption}</figcaption>
    </figure>
  )
}

/** Shared perspective tilt for the three phones (callouts stay flat and readable). */
function TiltStage({ pointer, children }: { pointer: PointerSprings | null; children: React.ReactNode }) {
  const zero = useMotionZero()
  const rotateX = useTransform(pointer?.y ?? zero, [-0.5, 0.5], [range.tiltDeg, -range.tiltDeg])
  const rotateY = useTransform(pointer?.x ?? zero, [-0.5, 0.5], [-range.tiltDeg, range.tiltDeg])
  if (!pointer) return <div className="relative">{children}</div>
  return (
    <motion.div data-tilt-stage className="relative" style={{ rotateX, rotateY, transformPerspective: 1200 }}>
      {children}
    </motion.div>
  )
}

function Device({ device: d, pointer, ambient, active }: { device: HeroDevice; pointer: PointerSprings | null; ambient: boolean; active: DevicePosition | null }) {
  const zero = useMotionZero()
  const depth = d.position === 'center' ? 1 : range.rearParallax
  const x = useTransform(pointer?.x ?? zero, (v) => v * 2 * range.frontTranslatePx * depth)
  const y = useTransform(pointer?.y ?? zero, (v) => v * 2 * range.frontTranslatePx * depth)
  const rear = d.position !== 'center'
  const dimmed = active !== null && active !== d.position
  const isActive = active === d.position

  return (
    <motion.div
      style={pointer ? { x, y } : undefined}
      initial={ambient && rear ? { opacity: 0, x: d.position === 'left' ? 36 : -36 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: duration.hero, ease: ease.emphasized, delay: heroTimeline.rearDevices }}
    >
      <div className={cn(ambient && 'animate-float')} style={ambient ? { animationDelay: floatDelay[d.position] } : undefined}>
        <PhoneMockup
          className={cn(
            'shadow-[var(--shadow-stage)] ring-white/10 transition-[filter] duration-300',
            d.position === 'center' && 'outline outline-1 outline-sand/25',
            dimmed ? 'brightness-[0.62]' : rear && !isActive ? 'brightness-[0.88]' : 'brightness-100',
          )}
        >
          <ApplicationScreenshot
            screenshot={screenshots[d.screenshot]}
            priority={d.position === 'center'}
            sizes={d.position === 'center' ? '(min-width: 1024px) 300px, 250px' : '(min-width: 1024px) 240px, 192px'}
          />
          <AnimatePresence>{isActive && <RegionHighlight region={d.region} />}</AnimatePresence>
        </PhoneMockup>
      </div>
    </motion.div>
  )
}

/**
 * Sand outline around the part of the screenshot a callout describes; the rest of the screen dims
 * slightly (still readable). Decorative: the callout button carries the meaning.
 */
function RegionHighlight({ region }: { region: ScreenRegion }) {
  return (
    <motion.span
      aria-hidden
      data-region-highlight
      className="pointer-events-none absolute rounded-[0.6rem] outline-2 outline-sand shadow-[0_0_0_200vmax_rgb(16_35_27/0.38)]"
      style={{ top: `${region.top}%`, left: `${region.left}%`, width: `${region.width}%`, height: `${region.height}%`, outlineStyle: 'solid' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: duration.base, ease: ease.out }}
    />
  )
}

/** Range rings, a pulse and a rotating sweep behind the front phone. Static without `ambient`. */
function RadarRings({ ambient }: { ambient: boolean }) {
  const ring = 'absolute left-1/2 top-1/2 -translate-1/2 rounded-full'
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-[calc(var(--pw)*1.1)] -translate-1/2">
      {[1.25, 1.85, 2.5].map((d) => (
        <span key={d} className={cn(ring, 'border border-on-dark/[0.08]')} style={{ width: `calc(var(--pw) * ${d})`, height: `calc(var(--pw) * ${d})` }} />
      ))}
      {ambient && <span className={cn(ring, 'animate-radar-pulse border border-sand/30')} style={{ width: 'calc(var(--pw) * 1.85)', height: 'calc(var(--pw) * 1.85)' }} />}
      <span
        className={cn(ring, 'opacity-70', ambient && 'animate-radar-sweep')}
        style={{
          width: 'calc(var(--pw) * 2.5)',
          height: 'calc(var(--pw) * 2.5)',
          background: 'conic-gradient(from 20deg, var(--color-sand-glow), transparent 22%)',
          maskImage: 'radial-gradient(closest-side, #000 98%, transparent 100%)',
        }}
      />
    </div>
  )
}

/** A constant MotionValue so hooks run unconditionally when there is no pointer. */
function useMotionZero() {
  return useMotionValue(0)
}

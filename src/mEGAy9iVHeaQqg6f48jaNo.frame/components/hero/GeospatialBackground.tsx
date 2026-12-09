import React from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { ContourField } from '../../../shared/components/features/ContourField'
import { cn } from '../../../shared/utils/cn'
import type { PointerSprings } from './ProductShowcase'

/**
 * Abstract geospatial ground for the hero. Decorative only (aria-hidden):
 * no shape here is a real coastline, place or data point.
 *   1 atmosphere · 2 coordinate grid · 3 contours · 4 graticule ticks · 5 survey markers · 6 grain
 * Layers behind the copy fade out through a mask so text contrast never depends on them.
 *
 * `ambient` also turns off when the frame-budget guard finds the device cannot keep up.
 * Motion (Phase 3), all transform/opacity: the contour layer drifts slowly (48 s) and shifts
 * opposite to the pointer for depth; two particle groups rise and fall; a soft sand light
 * follows a fine pointer. `ambient` false (reduced motion) renders everything still; the hero
 * pauses the loops when it is off-screen (paused-ambient).
 */
const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.55'/></svg>\")"

/** Approximate latitude/longitude bands of the Tandag region, shown only as graticule decoration. */
const TICKS_X = ['125°45′E', '126°00′E', '126°15′E', '126°30′E']
const TICKS_Y = ['09°15′N', '09°00′N', '08°45′N']

/** Survey-style markers sitting on contour lines (percent of the section). Not destinations. */
const MARKERS = [
  { left: 53, top: 11 },
  { left: 95, top: 24 },
  { left: 97, top: 66 },
  { left: 47, top: 91 },
]

/** Restrained particles: fixed positions (percent of the section), two groups that drift out of phase. */
const PARTICLES = [
  [[56, 18, 1.2], [63, 42, 0.8], [71, 12, 1], [78, 58, 1.4], [84, 26, 0.9], [90, 47, 1.1], [95, 15, 0.8], [68, 74, 1], [88, 82, 1.2]],
  [[59, 64, 1], [66, 28, 1.3], [74, 86, 0.8], [81, 38, 1], [87, 66, 0.9], [93, 33, 1.2], [97, 55, 0.8], [62, 90, 1.1]],
] as const

const copyVeil = 'linear-gradient(90deg, rgb(16 35 27 / 0.82) 0%, rgb(16 35 27 / 0.6) 38%, transparent 62%)'
const fadeFromCopy = 'linear-gradient(90deg, rgb(0 0 0 / 0.18) 0%, rgb(0 0 0 / 0.35) 38%, #000 62%)'

export function GeospatialBackground({
  pointer,
  ambient,
  lightOn,
  variant = 'hero',
}: {
  pointer: PointerSprings | null
  ambient: boolean
  /** True while a fine pointer is inside the hero. */
  lightOn: boolean
  /**
   * `bookend`: the closing call to action reuses the ground (atmosphere, grid, contours, veil, grain)
   * so the page ends where it began. Always still: no particles, markers or graticule labels,
   * and the hairline sits on the top edge.
   */
  variant?: 'hero' | 'bookend'
}) {
  const hero = variant === 'hero'
  const gid = React.useId().replace(/:/g, '')
  const zero = useMotionValue(0)
  const px = pointer?.x ?? zero
  const py = pointer?.y ?? zero
  const contourX = useTransform(px, (v) => v * -16)
  const contourY = useTransform(py, (v) => v * -12)
  const lightX = useTransform(px, (v) => `${v * 100}%`)
  const lightY = useTransform(py, (v) => `${v * 100}%`)

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-forest-night">
      {/* 1 · Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(60% 70% at 74% 42%, rgb(52 85 68 / 0.62), transparent 70%)',
            'radial-gradient(40% 45% at 100% 0%, var(--color-sand-glow), transparent 70%)',
            'radial-gradient(50% 60% at 0% 100%, rgb(32 60 48 / 0.7), transparent 70%)',
          ].join(', '),
        }}
      />

      {/* 3 · Contours: pointer depth (outer) + slow drift (inner). Not masked: masking animated
          content forces a re-mask every frame; the static veil below fades them behind the copy. */}
      <motion.div className="absolute -inset-[4%]" style={pointer ? { x: contourX, y: contourY } : undefined}>
        <div className={cn('absolute inset-0', ambient && 'animate-contour-drift')}>
          <ContourField className="text-sage" opacity={0.2} />
          <ContourField className="origin-center rotate-180 scale-125 text-sand" opacity={0.07} />
        </div>
      </motion.div>

      {/* Particles (≥ 1024 px), in a layer covering only the right of the section where they sit */}
      {hero && <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        {PARTICLES.map((group, g) => (
          <svg key={g} className={cn('absolute inset-0 size-full text-sand', ambient && (g === 0 ? 'animate-particles' : 'animate-particles-slow'))}>
            {group.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={`${((x - 54) / 46) * 100}%`} cy={`${y}%`} r={r} fill="currentColor" opacity={0.45} />
            ))}
          </svg>
        ))}
      </div>}

      {/* Copy veil: static gradient that quiets the moving layers behind the text */}
      <div className="absolute inset-0" style={{ backgroundImage: copyVeil }} />

      {/* 2 · Coordinate grid and 5 · survey markers — static, so their mask is rasterised once */}
      <div className="absolute inset-0" style={{ maskImage: fadeFromCopy, WebkitMaskImage: fadeFromCopy }}>
        <svg className="absolute inset-0 size-full text-on-dark">
          <defs>
            <pattern id={`${gid}-grid`} width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M64 0H0V64" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.06" />
            </pattern>
            <pattern id={`${gid}-grid-major`} width="256" height="256" patternUnits="userSpaceOnUse">
              <path d="M256 0H0V256" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.07" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gid}-grid)`} />
          <rect width="100%" height="100%" fill={`url(#${gid}-grid-major)`} />
        </svg>
        {hero && MARKERS.map((m) => (
          <span key={`${m.left}-${m.top}`} className="absolute hidden size-1.5 -translate-1/2 rounded-full bg-sand/70 lg:block" style={{ left: `${m.left}%`, top: `${m.top}%` }}>
            <span className="absolute -inset-2 rounded-full border border-sand/25" />
          </span>
        ))}
      </div>

      {/* 4 · Graticule ticks (edges only, away from the copy) */}
      {hero && <>
      <div className="absolute inset-x-0 bottom-3 hidden justify-around pl-[45%] font-mono text-[10px] tracking-wider text-on-dark-muted/35 lg:flex">
        {TICKS_X.map((t) => (
          <span key={t} className="flex items-center gap-1.5">
            <span className="h-2 w-px bg-current" />
            {t}
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 right-2 hidden flex-col justify-around py-[10%] font-mono text-[10px] tracking-wider text-on-dark-muted/35 xl:flex">
        {TICKS_Y.map((t) => (
          <span key={t} className="flex items-center gap-1.5 [writing-mode:vertical-rl]">
            <span className="h-2 w-px rotate-90 bg-current" />
            {t}
          </span>
        ))}
      </div>
      </>}

      {/* Pointer light: a section-sized layer whose centre follows the pointer (transform only) */}
      {pointer && ambient && (
        <motion.div
          data-pointer-light
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            x: lightX,
            y: lightY,
            opacity: lightOn ? 1 : 0,
            backgroundImage: 'radial-gradient(520px circle at 50% 50%, var(--color-sand-glow), transparent 70%)',
          }}
        />
      )}

      {/* 6 · Grain (normal blending: a blend mode over moving layers is the costliest effect measured) */}
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: NOISE }} />

      {/* Edge hairline: lower edge of the hero, upper edge of the bookend */}
      <div className={cn('absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-sand/25 to-transparent', hero ? 'bottom-0' : 'top-0')} />
    </div>
  )
}

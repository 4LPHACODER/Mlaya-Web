/**
 * MLAYA motion system — the Framer Motion mirror of the CSS motion tokens in
 * src/shared/styles/tokens.css. Change a value in both places.
 * Rules: animate transform and opacity only; respect useReducedMotion(); never block interaction.
 */

export const ease = {
  /** --ease-out-strong: entrances, hovers */
  out: [0.23, 1, 0.32, 1],
  /** --ease-in-out-strong: ambient loops */
  inOut: [0.65, 0, 0.35, 1],
  /** --ease-emphasized: headline and device reveals */
  emphasized: [0.2, 0, 0, 1],
} as const

/** Seconds (Framer Motion units). Matches --duration-* in milliseconds. */
export const duration = {
  instant: 0.1,
  fast: 0.15,
  base: 0.24,
  slow: 0.45,
  hero: 0.7,
} as const

/** --stagger */
export const stagger = 0.08

export const spring = {
  /** Pointer tilt and parallax: settles without overshoot. */
  soft: { stiffness: 120, damping: 20, mass: 1 },
  /** Press feedback. */
  press: { stiffness: 600, damping: 30, mass: 1 },
} as const

/** Restrained ranges for interactive depth (§6.2 of the enhancement blueprint). */
export const range = {
  tiltDeg: 4,
  frontTranslatePx: 6,
  rearParallax: 0.4,
  backgroundParallax: 0.15,
  floatPx: 6,
  scrollDriftPx: 40,
} as const

/** Once-only scroll reveal: opacity plus a short vertical move. */
export const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: duration.slow, ease: ease.out },
} as const

/** Opacity-only reveal for sections whose descendants must keep stable geometry (e.g. tourism planning devices). */
export const revealOpacity = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: duration.slow, ease: ease.out },
} as const

/**
 * Entrance timeline for the homepage hero, in seconds from first paint (§5.4). Total ≤ 1.8 s.
 * primaryDevice starts at 0.1 s (blueprint draft: 0.4 s): Chrome reports LCP for a faded element
 * when its first non-zero-opacity frame paints, so a late start delays LCP one-for-one.
 */
export const heroTimeline = {
  header: 0,
  background: 0,
  eyebrow: 0.06,
  headlineStart: 0.12,
  lead: 0.52,
  actions: 0.62,
  primaryDevice: 0.1,
  rearDevices: 0.52,
  callouts: 0.9,
} as const

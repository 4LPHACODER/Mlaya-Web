import React from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { duration, ease, reveal, revealOpacity, stagger as staggerStep } from '../../config/motion'

/**
 * Once-only scroll reveals (§11.2 of the enhancement blueprint).
 *
 * - `lift` (default): opacity plus a 16px rise. `fade`: opacity only, for sections whose
 *   descendants must keep stable geometry (Tourism Planning devices).
 * - Native scrolling only: an IntersectionObserver (Framer `whileInView`) starts each reveal once.
 * - Reduced motion renders the plain element with no initial hidden state.
 * - Framer leaves `transform: none` when a lift settles, so no lasting containing block is created.
 * - Never use on content above the fold on load: a fade delays LCP (see heroTimeline in motion.ts).
 * - `data-reveal` lets print CSS force everything visible.
 */

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'aside' | 'header'

type BaseProps = {
  as?: Tag
  className?: string
  children?: React.ReactNode
  id?: string
} & Omit<React.HTMLAttributes<HTMLElement>, 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'> &
  Record<`data-${string}`, string | undefined>

export function Reveal({ as = 'div', variant = 'lift', delay = 0, children, ...rest }: BaseProps & { variant?: 'lift' | 'fade'; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return React.createElement(as, rest, children)
  const M = motion[as] as React.ElementType
  const preset = variant === 'fade' ? revealOpacity : reveal
  return (
    <M
      data-reveal={variant}
      initial={preset.initial}
      whileInView={preset.whileInView}
      viewport={preset.viewport}
      transition={{ ...preset.transition, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

const groupVariants = (delay: number): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: staggerStep, delayChildren: delay } },
})

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
}

/** A list whose items (RevealItem) rise in sequence, 80ms apart, the first time the list scrolls into view. */
export function RevealGroup({ as = 'ul', delay = 0, children, ...rest }: BaseProps & { delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return React.createElement(as, rest, children)
  const M = motion[as] as React.ElementType
  return (
    <M data-reveal="group" initial="hidden" whileInView="shown" viewport={reveal.viewport} variants={groupVariants(delay)} {...rest}>
      {children}
    </M>
  )
}

/** One staggered child of RevealGroup. Must be a direct motion descendant of the group. */
export function RevealItem({ as = 'li', children, ...rest }: BaseProps) {
  const reduce = useReducedMotion()
  if (reduce) return React.createElement(as, rest, children)
  const M = motion[as] as React.ElementType
  return (
    <M data-reveal="item" variants={itemVariants} {...rest}>
      {children}
    </M>
  )
}

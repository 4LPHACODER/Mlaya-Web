import React from 'react'
import { motion } from 'framer-motion'
import { ease, heroTimeline, stagger } from '../../../shared/config/motion'
import { heroCopy } from './heroContent'

/**
 * The hero <h1>. Real words in real text: assistive technology reads one heading,
 * "Explore with confidence. Plan with intelligence." Desktop sets it on four editorial
 * lines; small screens let it wrap naturally.
 *
 * `overflow-wrap: anywhere` breaks a word only when it alone is wider than the line, which never
 * happens at default text settings (tested at 320–2560px). It keeps the headline on screen when a
 * reader widens letter spacing (WCAG 1.4.12) on a 320px phone instead of clipping it.
 *
 * Entrance: each word rises from behind a mask (transform only — never opacity, so the
 * text is painted, and counted for LCP, from its first frame). `animate={false}` renders
 * the final state (reduced motion).
 */
export function HeroHeadline({ animate }: { animate: boolean }) {
  let index = 0
  const word = (text: string) => {
    const i = index++
    if (!animate) return <React.Fragment key={i}>{text}</React.Fragment>
    return (
      <span key={i} className="-mx-[0.04em] -mb-[0.14em] inline-block overflow-hidden px-[0.04em] pb-[0.14em] align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.52, ease: ease.emphasized, delay: heroTimeline.headlineStart + i * stagger }}
        >
          {text}
        </motion.span>
      </span>
    )
  }
  const words = (text: string) =>
    text.split(' ').flatMap((w, i, all) => (i < all.length - 1 ? [word(w), ' '] : [word(w)]))

  return (
    <h1 id="hero-title" className="text-hero text-balance text-on-dark [overflow-wrap:anywhere]">
      {heroCopy.headline.map((line, i) => (
        <span key={line.key} className="block">
          <span className="font-medium text-on-dark-muted lg:block">{words(line.lead)}</span>{' '}
          <span className={i === heroCopy.headline.length - 1 ? 'text-sand lg:block' : 'lg:block'}>{words(line.key)}</span>
          {i < heroCopy.headline.length - 1 && ' '}
        </span>
      ))}
    </h1>
  )
}


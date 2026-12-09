import React from 'react'
import { ArrowRight } from 'lucide-react'
import { capabilities } from '../../shared/data/home'
import { Link } from '../../shared/router/Router'

/**
 * Capability bar (§11.1 of the enhancement blueprint): four equal linked cards that rise 48px over
 * the bottom of the hero (the hero reserves that space below its caption). One row from 80rem and
 * 2 × 2 from 40rem: four across at 64rem left each card 262px tall and cramped.
 * Copy and links are unchanged. The border glow follows a fine pointer (CSS `pointer-border`,
 * fed --mx/--my here); touch and keyboard get the static card, the lift and the icon fill.
 * Not scroll-revealed: it overlaps the hero, so a fade would show a hole in the hero's edge.
 */
export function CapabilityStrip() {
  const track = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section
      id="capabilities"
      aria-label="What MLAYA does"
      data-capability-bar
      className="relative z-10 -mt-12 scroll-mt-24 border-b border-stone bg-[linear-gradient(to_bottom,transparent_3rem,var(--color-surface)_3rem)] pb-10 md:pb-12"
    >
      <ul className="container-wide grid grid-cols-1 gap-3 sm:auto-rows-fr sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {capabilities.map((c) => (
          <li key={c.name} className="flex">
            <Link
              to={c.href}
              onPointerMove={track}
              className="pointer-border group flex w-full flex-col rounded-card border border-stone bg-surface-raised p-5 shadow-lift transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5 hover:border-stone-strong focus-visible:-translate-y-0.5 focus-visible:outline-offset-[-4px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-control bg-sage-soft text-forest transition-colors duration-150 group-hover:bg-forest group-hover:text-white group-focus-visible:bg-forest group-focus-visible:text-white">
                  <c.icon aria-hidden strokeWidth={1.75} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold text-ink group-hover:text-forest">{c.name}</span>
                  <span className="mt-1 block text-small text-muted">{c.summary}</span>
                </span>
              </span>
              <span aria-hidden className="mt-auto flex items-center gap-1.5 pl-14 pt-3 sm:pt-4 text-small font-semibold text-forest">
                Explore
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

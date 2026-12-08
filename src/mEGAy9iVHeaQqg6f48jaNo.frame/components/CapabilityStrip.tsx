import React from 'react'
import { capabilities } from '../../shared/data/home'
import { Link } from '../../shared/router/Router'

/** Four capabilities in one quiet strip — dividers, not cards. Links jump to each showcase below. */
export function CapabilityStrip() {
  return (
    <section aria-label="What MLAYA does" className="border-y border-stone bg-surface">
      <ul className="container-site grid grid-cols-1 divide-y divide-stone sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {capabilities.map((c, i) => (
          <li key={c.name} className={`sm:border-stone ${i < 2 ? 'sm:border-b lg:border-b-0' : ''} ${i % 2 === 0 ? 'sm:border-r lg:border-r-0' : ''}`}>
            <Link
              to={c.href}
              className="group flex h-full gap-4 py-6 transition-colors duration-150 hover:bg-ivory/50 sm:px-5 lg:px-6 lg:first:pl-0"
            >
              <c.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-6 shrink-0 text-forest" />
              <span>
                <span className="block font-display font-semibold text-ink group-hover:text-forest">{c.name}</span>
                <span className="mt-1 block text-small text-muted">{c.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

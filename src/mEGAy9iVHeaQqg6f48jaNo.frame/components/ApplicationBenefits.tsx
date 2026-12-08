import React from 'react'
import { benefits, technicalNote } from '../../shared/data/home'

/** Editorial benefits list: hairline rows in two columns, with the research note set apart as a footnote. */
export function ApplicationBenefits() {
  return (
    <section aria-labelledby="benefits-title" className="section-y bg-surface">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 id="benefits-title" className="text-h2 text-forest-dark lg:sticky lg:top-28">
            Built for more informed decisions.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <ul className="grid border-t border-stone sm:grid-cols-2 sm:gap-x-10">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-4 border-b border-stone py-6">
                <b.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-forest" />
                <div>
                  <h3 className="font-display text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1 text-small text-muted">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <aside aria-labelledby="tech-note" className="mt-10 flex gap-4 rounded-[var(--radius-card)] bg-ivory p-5 sm:p-6">
            <technicalNote.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-earth" />
            <div>
              <h3 id="tech-note" className="text-small font-semibold text-earth">
                {technicalNote.title}
              </h3>
              <p className="mt-1 text-small text-muted">{technicalNote.body}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

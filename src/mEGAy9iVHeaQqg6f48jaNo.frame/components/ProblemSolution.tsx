import React from 'react'
import { CornerDownRight } from 'lucide-react'
import { challenges } from '../../shared/data/home'
import { Reveal, RevealGroup, RevealItem } from '../../shared/components/motion/Reveal'

/** Challenge and response, read across each row: the need on the left, the documented MLAYA answer on the right. */
export function ProblemSolution() {
  return (
    <section aria-labelledby="problems-title" className="section-y bg-surface">
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-12">
          <h2 id="problems-title" className="text-h2 text-forest-dark lg:col-span-6">
            Tourism planning should be more informed.
          </h2>
          <p className="text-lead text-muted lg:col-span-5 lg:col-start-8 lg:pt-2">
            Four everyday planning problems — and the MLAYA capability documented to help with each. None of them removes the need for judgement or
            official advisories.
          </p>
        </Reveal>

        <div className="mt-12 hidden grid-cols-12 gap-8 pb-3 text-caption text-muted md:grid">
          <span className="col-span-5">The challenge</span>
          <span className="col-span-6 col-start-7">How MLAYA responds</span>
        </div>
        <RevealGroup as="ol" className="border-t border-stone-strong md:mt-0 mt-10">
          {challenges.map((c) => (
            <RevealItem key={c.challenge} className="grid gap-4 border-b border-stone py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-5">
                <h3 className="text-h4">{c.challenge}</h3>
                <p className="mt-2 text-muted">{c.body}</p>
              </div>
              <div className="flex gap-3 md:col-span-6 md:col-start-7">
                <CornerDownRight aria-hidden className="mt-1 size-5 shrink-0 text-sunset md:hidden" />
                <div>
                  <p className="flex items-center gap-2 text-small font-semibold text-forest">
                    <c.icon aria-hidden strokeWidth={1.75} className="size-4" />
                    {c.feature}
                  </p>
                  <p className="mt-1.5 text-ink">{c.response}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

import React from 'react'
import type { DocStep } from '../../data/documentation'

/** Ordered procedure. Numbering is meaningful here — the manual's steps are sequential. */
export function StepInstruction({ steps }: { steps: DocStep[] }) {
  return (
    <ol className="relative flex flex-col">
      {steps.map((s, i) => (
        <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-8 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden className="absolute left-5 top-11 bottom-1 w-px bg-stone-strong" />}
          <span className="relative inline-flex size-10 items-center justify-center rounded-full bg-forest font-display text-small font-bold text-surface">
            {i + 1}
          </span>
          <div className="pt-1.5">
            <h3 className="text-h4">{s.title}</h3>
            <p className="measure mt-1.5 text-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

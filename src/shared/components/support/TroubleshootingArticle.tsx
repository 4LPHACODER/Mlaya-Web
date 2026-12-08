import React from 'react'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import type { Issue } from '../../data/troubleshooting'
import { Link } from '../../router/Router'

/** One troubleshooting article: symptoms, possible causes, steps, considerations, related, escalation. */
export function TroubleshootingArticle({ issue: i }: { issue: Issue }) {
  return (
    <article id={i.id} aria-labelledby={`${i.id}-h`} className="scroll-mt-24 border-t border-stone py-10">
      <h3 id={`${i.id}-h`} className="text-h3">
        {i.title}
      </h3>
      <p className="mt-2 text-muted">{i.description}</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <h4 className="text-small font-semibold">Common symptoms</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-small text-muted">
            {i.symptoms.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h4 className="mt-5 text-small font-semibold">Possible causes</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-small text-muted">
            {i.causes.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-small font-semibold">What to try</h4>
          <ol className="mt-2 flex flex-col gap-2">
            {i.steps.map((s, k) => (
              <li key={s} className="grid grid-cols-[1.5rem_1fr] gap-2 text-small">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-forest text-caption text-surface">{k + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {i.considerations && (
        <ul className="mt-6 flex flex-col gap-2">
          {i.considerations.map((c) => (
            <li key={c} className="flex gap-2 rounded-[var(--radius-control)] bg-warning-soft p-3 text-small text-ink">
              <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
              {c}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
        {i.related.map((r) => (
          <Link key={r.to} to={r.to} className="inline-flex min-h-10 items-center gap-1 text-small font-semibold text-forest hover:underline">
            {r.label} <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        ))}
        <Link to="/help#report" className="inline-flex min-h-10 items-center text-small text-muted hover:text-ink">
          Still not fixed? Prepare an issue report
        </Link>
      </div>
    </article>
  )
}

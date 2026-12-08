import React from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from '../../router/Router'
import type { Article } from '../../data/docs/articles'
import { articles } from '../../data/docs/articles'
import { Callout } from '../ui/Callout'
import { AnnotatedScreenshot } from '../features/AnnotatedScreenshot'
import { ArrivalForecastChart } from '../features/ArrivalForecastChart'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { DocumentationFeedback } from './DocumentationFeedback'

/** Renders a documentation Article from data: header, sections, related links, prev/next and feedback. */
export function ArticleView({ article: a }: { article: Article }) {
  const i = articles.findIndex((x) => x.id === a.id)
  const prev = articles[i - 1]
  const next = articles[i + 1]

  return (
    <div className="max-w-[46rem]">
      <p className="mt-6 text-small font-semibold text-sunset-text">{a.category}</p>
      <h1 className="mt-2 text-h1">{a.title}</h1>
      <p className="mt-4 text-lead text-muted">{a.description}</p>
      {a.conditional && (
        <Callout tone="note" title="Availability" className="mt-6">
          {a.conditional}
        </Callout>
      )}

      {a.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-12 scroll-mt-24">
          <h2 id={`${s.id}-h`} className="text-h3">
            {s.heading}
          </h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="mt-3 text-ink">
              {p}
            </p>
          ))}
          {s.steps && (
            <ol className="mt-4 flex flex-col gap-2.5">
              {s.steps.map((st, k) => (
                <li key={st} className="grid grid-cols-[1.75rem_1fr] gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-forest text-caption font-bold text-surface">{k + 1}</span>
                  <span className="pt-0.5">{st}</span>
                </li>
              ))}
            </ol>
          )}
          {s.bullets && (
            <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-sage">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.table && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-small">
                {s.table.caption && <caption className="pb-2 text-left text-caption font-normal text-muted">{s.table.caption}</caption>}
                <thead>
                  <tr className="border-b-2 border-stone-strong">
                    {s.table.head.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-stone align-top">
                      <th scope="row" className="py-2.5 pr-4 font-medium">
                        {r[0]}
                      </th>
                      {r.slice(1).map((c) => (
                        <td key={c} className="py-2.5 pr-4 text-muted">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.callout && (
            <Callout tone={s.callout.tone} title={s.callout.title} className="mt-5">
              {s.callout.body}
            </Callout>
          )}
          {s.screenshot && s.hotspots && (
            <div className="mt-6">
              <AnnotatedScreenshot screenshot={s.screenshot} hotspots={s.hotspots} caption={`Actual screenshot: ${s.screenshot.title}`} phoneClassName="w-[64%] max-w-[260px] sm:w-[46%] lg:w-full" />
            </div>
          )}
          {s.screenshot && !s.hotspots && (
            <figure className="mt-6 w-[56%] max-w-[230px]">
              <PhoneMockup>
                <ApplicationScreenshot screenshot={s.screenshot} />
              </PhoneMockup>
              <figcaption className="mt-2 text-caption font-normal text-muted">Actual screenshot: {s.screenshot.title}</figcaption>
            </figure>
          )}
          {s.embed === 'arrival-chart' && (
            <div className="mt-6">
              <ArrivalForecastChart />
            </div>
          )}
          {s.links && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              {s.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-10 items-center gap-1 text-small font-semibold text-forest underline-offset-4 hover:underline">
                    {l.label} <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {(a.related.length > 0 || a.feature) && (
        <aside aria-label="Related" className="mt-14 border-t border-stone pt-6">
          <h2 className="text-caption font-semibold uppercase tracking-[0.08em] text-muted">Related</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {a.related.map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="inline-flex min-h-10 items-center text-small font-semibold text-forest hover:underline">
                  {r.label}
                </Link>
              </li>
            ))}
            {a.feature && (
              <li>
                <Link to={a.feature.to} className="inline-flex min-h-10 items-center gap-1 text-small font-semibold text-forest hover:underline">
                  {a.feature.label} <ExternalLink aria-hidden className="size-3.5" />
                </Link>
              </li>
            )}
          </ul>
        </aside>
      )}

      <DocumentationFeedback />

      <nav aria-label="Article navigation" className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link to={prev.path} className="flex flex-col rounded-[var(--radius-card)] border border-stone p-4 hover:border-forest">
            <span className="flex items-center gap-1 text-caption text-muted">
              <ArrowLeft aria-hidden className="size-3.5" /> Previous
            </span>
            <span className="mt-1 font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={next.path} className="flex flex-col rounded-[var(--radius-card)] border border-stone p-4 text-right hover:border-forest">
            <span className="flex items-center justify-end gap-1 text-caption text-muted">
              Next <ArrowRight aria-hidden className="size-3.5" />
            </span>
            <span className="mt-1 font-semibold">{next.title}</span>
          </Link>
        )}
      </nav>
    </div>
  )
}

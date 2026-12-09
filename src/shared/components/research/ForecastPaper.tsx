import React, { useState } from 'react'
import { ArrowRight, Download, FileText } from 'lucide-react'
import { authors, paperMeta, authorProfilesApproved, researchAnswers, threats } from '../../data/research/forecastPaper'
import { ARRIVALS_SOURCE, monthLabel, monthlyArrivals } from '../../data/research/tandagArrivals'
import { ResearchFigures } from './ResearchFigures'

const pipeline = [
  ['Data acquisition', 'Jan 2025–Jun 2026'], ['Validation', '18 months and SHA-256'],
  ['Causal features', 'Lags 1–3; cyclical month features'], ['Model library', '12 families; 29 configurations'],
  ['Development', '7 expanding origins'], ['Selection and freeze', '3 common origins'],
  ['Final test', 'Apr–Jun 2026 held out'], ['Reporting', 'Accuracy, ablations and cost'],
] as const

const findings = [
  ['12', 'Forecasting families benchmarked', 'Abstract'],
  ['3.74%', 'Lowest test MAPE, from calendar ridge', 'Table V'],
  ['45%', 'Lower test MAE than the naïve baseline', 'Table V'],
  ['≈1,000×', 'Maximum neural ensemble training time relative to ridge', 'Table VI'],
] as const

const abstract = 'The study compares 12 forecasting families on 18 monthly Tandag City arrival records. Models were tuned over seven expanding-window origins, frozen, and evaluated on a separate three-month window. Calendar ridge had the lowest observed test error, while the neural ensembles took substantially longer to train. The short test window makes the rankings preliminary.'

function PaperCitation() {
  const [status, setStatus] = useState('')
  const apa = `${authors.map((author) => author[2]).join(', ')} (2026). ${paperMeta.title} [Accepted manuscript]. ${paperMeta.venue}.`
  const ieee = `C. E. C. T. Rebosura et al., “${paperMeta.title},” ${paperMeta.venue}, 2026, accepted manuscript.`
  async function copy(citation: string, format: string) {
    try {
      await navigator.clipboard.writeText(citation)
      setStatus(`${format} citation copied.`)
    } catch {
      setStatus('Clipboard unavailable. Select the citation text to copy it.')
    }
  }
  return (
    <details className="mt-3 text-small">
      <summary className="cursor-pointer font-semibold text-forest">Cite</summary>
      {[['APA', apa], ['IEEE', ieee]].map(([format, citation]) => (
        <div key={format} className="mt-3 rounded-lg border border-stone bg-ivory p-3">
          <h4 className="font-semibold">{format}</h4>
          <p className="mt-1">{citation}</p>
          <button type="button" onClick={() => void copy(citation, format)} className="mt-2 min-h-9 rounded border border-stone px-3 font-semibold text-forest">Copy {format}</button>
        </div>
      ))}
      <p className="mt-2" role="status">{status}</p>
    </details>
  )
}

export function ForecastPaper() {
  return (
    <section id="paper" aria-labelledby="paper-title" className="section-y scroll-mt-24 bg-ivory">
      <div className="container-site">
        <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="flex items-center gap-2 text-small font-semibold tracking-[0.06em] text-sunset-text"><FileText aria-hidden="true" className="size-4" /> PUBLISHABLE RESEARCH PAPER</p>
            <span className="rounded-full bg-sunset-soft px-3 py-1 text-caption font-semibold text-sunset-text">Accepted manuscript · ICMLDE 2026 / Procedia Computer Science</span>
          </div>
          <h2 id="paper-title" className="mt-4 max-w-4xl text-h2 text-forest-dark">{paperMeta.title}</h2>
          <p className="mt-4 text-muted">{authors.map(([name]) => name).join(' · ')} ({paperMeta.year})</p>
          <p className="mt-1 text-small text-muted">{paperMeta.affiliation}</p>
          <p className="mt-1 text-small text-muted">{paperMeta.venue} · <a className="underline" href="https://creativecommons.org/licenses/by-nc-nd/4.0/">{paperMeta.license}</a></p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Keywords">
            {paperMeta.keywords.map((keyword) => <li key={keyword} className="rounded-full border border-stone px-2.5 py-1 text-caption">{keyword}</li>)}
          </ul>
          <a href={paperMeta.pdf} download className="mt-4 inline-flex min-h-11 items-center gap-2 rounded bg-forest px-4 text-small font-semibold text-surface hover:bg-forest-dark">
            <Download aria-hidden="true" className="size-4" /> Download PDF
          </a>
          {authorProfilesApproved && (
            <details className="mt-3 text-small">
              <summary className="cursor-pointer font-semibold text-forest">Author ORCID profiles</summary>
              <ul className="mt-2 grid gap-1">{authors.map(([name, id]) => <li key={id}><a className="underline" href={`https://orcid.org/${id}`}>{name}</a></li>)}</ul>
            </details>
          )}
          <PaperCitation />
          <details className="mt-2 border-t border-stone pt-3">
            <summary className="cursor-pointer text-small font-semibold text-forest">Abstract summary</summary>
            <p className="measure mt-2 text-muted">{abstract}</p>
          </details>
        </div>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {findings.map(([value, label, source]) => (
            <div key={label} className="rounded-[var(--radius-card)] border border-stone bg-surface p-4">
              <dt className="text-small text-muted">{label}</dt>
              <dd className="mt-1 text-h3 text-forest">{value}</dd>
              <dd className="mt-1 text-caption text-muted">Rebosura et al. (2026), {source}</dd>
            </div>
          ))}
        </dl>

        <ResearchFigures />

        <section aria-labelledby="research-questions" className="mt-10">
          <h3 id="research-questions" className="text-h3 text-forest-dark">Research questions answered</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {researchAnswers.map(([question, answer], index) => (
              <article key={question} className="rounded-[var(--radius-card)] border border-stone bg-surface p-4">
                <h4 className="font-semibold text-forest-dark">RQ{index + 1} · {question}</h4>
                <p className="mt-2 text-small text-muted">{answer}</p>
              </article>
            ))}
          </div>
          <p className="mt-2 text-caption text-muted">Rebosura et al. (2026), Table VIII.</p>
        </section>

        <section aria-labelledby="research-method" className="mt-10">
          <h3 id="research-method" className="text-h3 text-forest-dark">Method at a glance</h3>
          <ol className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-8">
            {pipeline.map(([label, detail], index) => (
              <li key={label} className="rounded-lg border border-stone bg-surface p-3 text-small">
                <div className="flex items-center justify-between text-forest"><span className="font-semibold">{index + 1}</span>{index < pipeline.length - 1 && <ArrowRight aria-hidden="true" className="size-3" />}</div>
                <p className="font-semibold">{label}</p><p className="text-caption text-muted">{detail}</p>
              </li>
            ))}
          </ol>
          <ol className="mt-4 grid grid-cols-6 gap-1 sm:grid-cols-9 xl:grid-cols-[repeat(18,minmax(0,1fr))]" aria-label="Monthly evaluation timeline">
            {monthlyArrivals.map(({ month }, i) => {
              const [label, style] = i < 8 ? ['Training', 'bg-stone text-ink'] : i < 15 ? ['Development', 'bg-sand-soft text-earth'] : ['Test', 'bg-forest text-surface']
              return <li key={month} title={`${monthLabel(month)} · ${label}`} className={`rounded p-1 text-center text-[11px] ${style}`}>{monthLabel(month)}<span className="block">{label === 'Development' ? 'Dev' : label}</span></li>
            })}
          </ol>
          <p className="mt-2 text-caption text-muted">{ARRIVALS_SOURCE} Figures 1 and 3.</p>
        </section>

        <section aria-labelledby="research-limitations" className="mt-10">
          <h3 id="research-limitations" className="text-h3 text-forest-dark">Limitations and future work</h3>
          <ul className="mt-3 grid gap-2">
            {threats.map(([risk, finding]) => <li key={finding} className="flex items-start gap-2 text-small"><span className="rounded-full bg-sand-soft px-2 py-0.5 font-semibold text-earth">{risk}</span><span>{finding}</span></li>)}
          </ul>
          <p className="mt-4 max-w-3xl text-muted">The paper recommends collecting three to four years of data, evaluating inputs such as festivals and school calendars, testing probabilistic forecasts, and pooling data across neighbouring municipalities.</p>
          <p className="mt-2 max-w-3xl text-muted">For operations, the authors recommend refitting naïve and ridge models monthly and switching only once a model beats naïve over at least 12 one-step origins. July–December 2026 figures in the paper are unobserved projections.</p>
          <p className="mt-2 text-caption text-muted">Rebosura et al. (2026), Table IX and sections III-H, IV-F and IV-H.</p>
        </section>
      </div>
    </section>
  )
}

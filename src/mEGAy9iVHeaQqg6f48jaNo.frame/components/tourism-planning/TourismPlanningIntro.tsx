import React from 'react'
import { Link } from '../../../shared/router/Router'
import { formatCount } from './tourismPlanningModel'

export function TourismPlanningIntro({
  titleId,
  observationCount,
  totalRecorded,
  familyCount,
  coverage,
}: {
  titleId: string
  observationCount: number
  totalRecorded: number
  familyCount: number
  coverage: string
}) {
  const proof = [
    [formatCount(totalRecorded), 'recorded arrivals'],
    [String(observationCount), 'monthly observations'],
    [String(familyCount), 'forecasting families benchmarked'],
  ] as const
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
      <div className="lg:col-span-7">
        <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">INTELLIGENT TOURISM PLANNING</p>
        <h2 id={titleId} className="mt-3 text-h2 text-forest-dark">
          Anticipate Visitor Demand. Plan with Intelligence.
        </h2>
        <p className="mt-4 max-w-[66ch] text-lead text-muted">
          Explore how historical Tandag City visitor counts and forecasting research can help tourism operators prepare staffing, accommodation,
          supplies, and facilities for changing demand.
        </p>
      </div>
      <div className="lg:col-span-5">
        <dl className="grid grid-cols-1 divide-y divide-stone-strong/70 border-y border-stone-strong/70 min-[30rem]:grid-cols-3 min-[30rem]:divide-x min-[30rem]:divide-y-0">
          {proof.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1 py-4 min-[30rem]:px-4 min-[30rem]:first:pl-0">
              <dt className="text-small text-muted">{label}</dt>
              <dd className="font-display text-[1.75rem] font-bold leading-none tabular-nums text-forest-dark">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-caption font-normal text-muted">
          Tandag City study record · {coverage} ·{' '}
          <Link to="/about/research#paper" data-research-link className="font-semibold text-forest underline underline-offset-2 hover:text-forest-hover">
            Read the research paper
          </Link>
        </p>
      </div>
    </div>
  )
}

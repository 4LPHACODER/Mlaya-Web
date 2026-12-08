import React from 'react'
import { Breadcrumbs } from './Breadcrumbs'

/** Interior page header: breadcrumbs, title, lead and optional actions. */
export function PageHero({
  path,
  eyebrow,
  title,
  lead,
  actions,
  aside,
}: {
  path: string
  eyebrow?: string
  title: string
  lead?: string
  actions?: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="border-b border-stone bg-ivory">
      <div className="container-site grid gap-10 pb-12 pt-8 md:pb-16 md:pt-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Breadcrumbs path={path} />
          {eyebrow && <p className="mt-8 text-small font-semibold text-sunset-text">{eyebrow}</p>}
          <h1 className={`${eyebrow ? 'mt-2' : 'mt-8'} text-h1`}>{title}</h1>
          {lead && <p className="measure mt-5 text-lead text-muted">{lead}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  )
}

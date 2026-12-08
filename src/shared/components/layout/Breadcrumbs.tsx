import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from '../../router/Router'
import { trailFor } from '../../config/routes'

/** Breadcrumb trail derived from the route table. */
export function Breadcrumbs({ path }: { path: string }) {
  const trail = trailFor(path)
  if (trail.length < 2) return null
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-caption font-medium text-muted">
        {trail.map((r, i) => {
          const last = i === trail.length - 1
          return (
            <li key={r.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="text-ink">
                  {r.title}
                </span>
              ) : (
                <>
                  <Link to={r.path} className="rounded-sm hover:text-forest hover:underline underline-offset-4">
                    {r.title}
                  </Link>
                  <ChevronRight aria-hidden className="size-3.5" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

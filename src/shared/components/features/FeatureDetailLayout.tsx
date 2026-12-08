import React from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Download, LayoutGrid } from 'lucide-react'
import { Link, useRouter } from '../../router/Router'
import { Breadcrumbs } from '../layout/Breadcrumbs'
import { SiteLayout } from '../layout/SiteLayout'
import { Button } from '../ui/Button'
import { featureCategories, featurePages, type FeatureCategoryId } from '../../data/featureRegistry'
import { cn } from '../../utils/cn'

/**
 * Template for every feature detail page: breadcrumbs + category bar, a hero
 * (text + optional visual), the page body, then related links, previous /
 * next feature and the shared closing call to action.
 */
export function FeatureDetailLayout({
  path,
  category,
  eyebrow,
  title,
  lead,
  visual,
  children,
  related = [],
}: {
  path: string
  category: FeatureCategoryId
  eyebrow: string
  title: string
  lead: string
  visual?: React.ReactNode
  children: React.ReactNode
  related?: { label: string; to: string; kind: 'feature' | 'doc' }[]
}) {
  const i = featurePages.findIndex((p) => p.path === path)
  const prev = i > 0 ? featurePages[i - 1] : null
  const next = i >= 0 && i < featurePages.length - 1 ? featurePages[i + 1] : null

  return (
    <SiteLayout>
      <div className="border-b border-stone bg-surface">
        <div className="container-site flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <Breadcrumbs path={path} />
          <FeatureCategoryNav active={category} compact />
        </div>
      </div>

      <section className="border-b border-stone bg-ivory">
        <div className={cn('container-site grid items-center gap-10 py-12 md:py-16', visual && 'lg:grid-cols-12 lg:gap-8')}>
          <div className={visual ? 'lg:col-span-6' : 'max-w-3xl'}>
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">{eyebrow}</p>
            <h1 className="mt-3 text-h1 text-forest-dark">{title}</h1>
            <p className="measure mt-5 text-lead text-muted">{lead}</p>
          </div>
          {visual && <div className="lg:col-span-5 lg:col-start-8">{visual}</div>}
        </div>
      </section>

      {children}

      <section aria-label="Next steps" className="border-t border-stone bg-surface">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-12">
          {related.length > 0 && (
            <nav aria-label="Related" className="lg:col-span-5">
              <h2 className="text-caption font-semibold uppercase tracking-[0.08em] text-muted">Related</h2>
              <ul className="mt-3 flex flex-col">
                {related.map((r) => (
                  <li key={r.to + r.label}>
                    <Link to={r.to} className="group flex min-h-11 items-center gap-2 text-forest hover:underline underline-offset-4">
                      {r.kind === 'doc' ? <BookOpen aria-hidden className="size-4" /> : <ArrowRight aria-hidden className="size-4" />}
                      <span className="font-medium">{r.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <nav aria-label="Feature pages" className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {prev ? (
              <Link to={prev.path} className="group flex flex-col rounded-[var(--radius-card)] border border-stone p-4 transition-colors duration-150 hover:border-forest">
                <span className="flex items-center gap-1 text-caption text-muted">
                  <ArrowLeft aria-hidden className="size-3.5" /> Previous
                </span>
                <span className="mt-1 font-semibold text-ink">{prev.title}</span>
              </Link>
            ) : (
              <Link to="/features" className="group flex flex-col rounded-[var(--radius-card)] border border-stone p-4 transition-colors duration-150 hover:border-forest">
                <span className="flex items-center gap-1 text-caption text-muted">
                  <LayoutGrid aria-hidden className="size-3.5" /> Back to
                </span>
                <span className="mt-1 font-semibold text-ink">All features</span>
              </Link>
            )}
            {next && (
              <Link to={next.path} className="group flex flex-col rounded-[var(--radius-card)] border border-stone p-4 text-right transition-colors duration-150 hover:border-forest">
                <span className="flex items-center justify-end gap-1 text-caption text-muted">
                  Next <ArrowRight aria-hidden className="size-3.5" />
                </span>
                <span className="mt-1 font-semibold text-ink">{next.title}</span>
              </Link>
            )}
          </nav>
        </div>
      </section>

      <FeatureCallToAction />
    </SiteLayout>
  )
}

/** Category bar shared by the overview and detail pages. */
export function FeatureCategoryNav({ active, compact }: { active?: FeatureCategoryId; compact?: boolean }) {
  const { path } = useRouter()
  return (
    <nav aria-label="Feature categories" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:px-0">
      <ul className="flex gap-1">
        {featureCategories.map((c) => {
          const current = c.id === active || path === c.path
          return (
            <li key={c.id} className="shrink-0">
              <Link
                to={c.path}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] px-3 text-small transition-colors duration-150',
                  current ? 'bg-forest font-semibold text-surface' : 'text-muted hover:bg-sage-soft/60 hover:text-ink',
                  !compact && 'min-h-11',
                )}
              >
                <c.icon aria-hidden className="size-4" />
                {c.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function FeatureCallToAction() {
  return (
    <section aria-labelledby="feature-cta" className="bg-forest-dark">
      <div className="container-site flex flex-col gap-8 border-b border-on-dark-line py-16 md:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="feature-cta" className="text-h2 text-on-dark">
            Ready to experience MLAYA?
          </h2>
          <p className="mt-3 text-lead text-on-dark-muted">
            Explore destinations, understand available weather conditions, and prepare for more informed tourism experiences.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/download" variant="inverse" size="lg" iconLeft={<Download aria-hidden className="size-5" />}>
            Download MLAYA for Android
          </Button>
          <Button to="/docs" variant="inverse-outline" size="lg" iconLeft={<BookOpen aria-hidden className="size-4" />}>
            Read the User Manual
          </Button>
        </div>
      </div>
    </section>
  )
}

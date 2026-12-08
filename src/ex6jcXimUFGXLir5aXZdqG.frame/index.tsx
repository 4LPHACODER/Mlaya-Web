import React, { useMemo } from 'react'
import { BookOpen, Home, LayoutGrid, LifeBuoy } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { Button } from '../shared/components/ui/Button'
import { DocumentationSearch } from '../shared/components/documentation/DocumentationSearch'
import { usePageMeta } from '../shared/config/seo'

type Props = Partial<typeof args>

/**
 * Custom 404. In this single-page preview it renders for any unknown route;
 * the hosting config (see DEPLOYMENT.md) must also return HTTP 404 status
 * for unknown paths — the SPA cannot set status codes itself.
 */
export default function NotFound(props: Props) {
  const { requestedPath } = { ...args, ...props }
  usePageMeta(useMemo(() => ({ title: 'Page not found — MLAYA', description: 'This page could not be found.', path: requestedPath, noindex: true }), [requestedPath]))
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ivory">
        <TrailMap />
        <div className="container-site relative grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-small font-bold text-sunset-text">404 · PAGE NOT FOUND</p>
            <h1 className="mt-3 text-h1 text-forest-dark">Looks like you’ve taken a different route.</h1>
            <p className="measure mt-4 text-lead text-muted">
              The page you’re looking for may have moved, been updated, or is no longer available. We couldn’t find{' '}
              <code className="break-all rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{requestedPath}</code>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/" iconLeft={<Home aria-hidden className="size-4" />}>
                Return Home
              </Button>
              <Button to="/features" variant="outline" iconLeft={<LayoutGrid aria-hidden className="size-4" />}>
                Explore Features
              </Button>
              <Button to="/docs" variant="outline" iconLeft={<BookOpen aria-hidden className="size-4" />}>
                Open User Manual
              </Button>
              <Button to="/help" variant="ghost" iconLeft={<LifeBuoy aria-hidden className="size-4" />}>
                Visit Help Center
              </Button>
            </div>
            <DocumentationSearch className="mt-10 max-w-xl" shortcut={false} placeholder="Search the site's guides and help..." />
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

export const args = {
  requestedPath: '/destinations/unknown',
}

export const argTypes = {
  requestedPath: { control: 'text' },
}

/** Dashed trail that wanders off the map to a marker — the only illustration on the page. */
function TrailMap() {
  return (
    <svg aria-hidden viewBox="0 0 600 400" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[55%] lg:block">
      <g fill="none" stroke="var(--color-sage)" strokeWidth="1" opacity="0.45">
        <path d="M80 360 C 180 330, 220 260, 320 270 S 500 300, 620 220" />
        <path d="M60 320 C 170 290, 230 220, 330 230 S 500 250, 620 170" />
        <path d="M40 280 C 160 250, 240 180, 340 190 S 500 200, 620 120" />
      </g>
      <path d="M120 380 C 200 320, 260 300, 300 240 S 360 160, 430 150" fill="none" stroke="var(--color-earth)" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
      <g transform="translate(430 150)">
        <path d="M0 -38 C -16 -38 -24 -26 -24 -15 C -24 2 0 18 0 18 C 0 18 24 2 24 -15 C 24 -26 16 -38 0 -38 Z" fill="var(--color-sunset)" />
        <circle cy="-16" r="8" fill="var(--color-surface)" />
      </g>
      <text x="456" y="190" fontSize="44" fontWeight="700" fill="var(--color-forest)" opacity="0.18" fontFamily="var(--font-display)">?</text>
    </svg>
  )
}

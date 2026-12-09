import React, { useState } from 'react'
import { ArrowRight, BookOpen, ZoomIn } from 'lucide-react'
import { Link } from '../../shared/router/Router'
import { docSections } from '../../shared/data/documentation'
import { assets } from '../../shared/config/assets'
import { Button } from '../../shared/components/ui/Button'
import { Lightbox } from '../../shared/components/ui/Lightbox'
import { ManualDownloadButton } from '../../shared/components/product/ManualDownloadButton'

const spreads = [
  {
    id: 'spread-1',
    title: 'User manual — About, Help & Offline, Cover',
    src: assets.manual.spreadOne,
    alt: 'MLAYA user manual, first side: About MLAYA with who it is for and key features; Help and offline access with quick troubleshooting; and the cover with the MLAYA logo and quick start.',
  },
  {
    id: 'spread-2',
    title: 'User manual — Getting Started, Tourist Guide, Resort Owner Guide',
    src: assets.manual.spreadTwo,
    alt: 'MLAYA user manual, second side: Get started steps, Explore with MLAYA tourist steps, and Plan with MLAYA resort owner steps.',
  },
]

const links = [...docSections.map((s) => ({ title: s.title, intro: s.intro, to: s.path })), { title: 'Troubleshooting', intro: 'Sign-in, location and owner-feature issues.', to: '/help/troubleshooting' }]

/** The official manual, shown as itself (both printed sides, zoomable) beside quick links into the web manual. */
export function ManualPreview() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section aria-labelledby="manual-title" className="section-y bg-ivory">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">LEARN AND EXPLORE</p>
            <h2 id="manual-title" className="mt-3 text-h2 text-forest-dark">
              Everything you need to get started.
            </h2>
          </div>
          <p className="text-lead text-muted lg:col-span-5 lg:pt-10">
            Step-by-step instructions for accessing MLAYA, reading weather information, discovering destinations, reviewing arrival estimates and using
            offline features.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-5 lg:col-span-7">
            {spreads.map((s, i) => (
              <figure key={s.id}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Enlarge ${s.title}`}
                  className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] border border-stone-strong bg-surface shadow-[var(--shadow-raise)]"
                >
                  <img src={s.src} alt={s.alt} width={assets.manual.width} height={assets.manual.height} loading="lazy" decoding="async" className="w-full" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[var(--radius-control)] bg-forest-dark/90 px-2.5 py-1.5 text-caption text-on-dark opacity-90 transition-opacity duration-150 group-hover:opacity-100">
                    <ZoomIn aria-hidden className="size-3.5" /> Enlarge
                  </span>
                </button>
                <figcaption className="mt-2 text-caption font-normal text-muted">Official MLAYA user manual, as published.</figcaption>
              </figure>
            ))}
          </div>

          <div className="lg:col-span-5">
            <ul className="border-t border-stone-strong/70">
              {links.map((l) => (
                <li key={l.to} className="border-b border-stone-strong/70">
                  <Link to={l.to} className="group flex items-center gap-4 py-4 transition-colors duration-150 hover:bg-surface/60 sm:px-2">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg font-semibold text-ink [overflow-wrap:anywhere]">{l.title}</span>
                      <span className="block text-small text-muted">{l.intro}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-forest transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-start gap-3">
              <Button to="/docs" wrap iconLeft={<BookOpen aria-hidden className="size-4" />}>
                Read the User Manual
              </Button>
              <ManualDownloadButton />
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        label="Manual viewer"
        index={open}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
        items={spreads.map((s) => ({
          id: s.id,
          title: s.title,
          render: () => <img src={s.src} alt={s.alt} className="max-h-full max-w-full rounded-[var(--radius-control)] object-contain" />,
        }))}
      />
    </section>
  )
}

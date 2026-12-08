import React, { useEffect, useState } from 'react'
import { ArrowUp, ChevronDown, Menu } from 'lucide-react'
import { Link, useRouter } from '../../router/Router'
import { docNav } from '../../data/docs/articles'
import { Breadcrumbs } from '../layout/Breadcrumbs'
import { DocumentationSearch } from './DocumentationSearch'
import { cn } from '../../utils/cn'

/**
 * Three-column documentation layout: sidebar (expandable groups, current
 * article marked), article, and "On this page". On smaller screens the
 * sidebar and TOC collapse into disclosure buttons above the article.
 */
export type TocItem = { id: string; label: string }

export function DocumentationLayout({ path, toc = [], children }: { path: string; toc?: TocItem[]; children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false)
  useEffect(() => setNavOpen(false), [path])

  return (
    <div className="container-site pb-20 pt-6">
      <div className="mb-6 lg:hidden">
        <DocumentationSearch shortcut={false} />
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            aria-expanded={navOpen}
            aria-controls="docs-mobile-nav"
            onClick={() => setNavOpen((o) => !o)}
            className="inline-flex min-h-11 flex-1 items-center justify-between gap-2 rounded-[var(--radius-button)] border border-stone-strong px-4 text-small font-semibold"
          >
            <span className="flex items-center gap-2">
              <Menu aria-hidden className="size-4" /> Manual contents
            </span>
            <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-150', navOpen && 'rotate-180')} />
          </button>
        </div>
        {navOpen && (
          <div id="docs-mobile-nav" className="mt-3 rounded-[var(--radius-card)] border border-stone p-3">
            <DocumentationSidebar />
          </div>
        )}
      </div>

      <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_13rem]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-8 pr-2">
            <DocumentationSearch className="mb-6" />
            <DocumentationSidebar />
          </div>
        </aside>
        <article className="min-w-0">
          <Breadcrumbs path={path} />
          {toc.length > 0 && <MobileToc items={toc} />}
          {children}
        </article>
        {toc.length > 0 && (
          <aside className="hidden xl:block">
            <TableOfContents items={toc} />
          </aside>
        )}
      </div>
    </div>
  )
}

export function DocumentationSidebar() {
  const { path } = useRouter()
  const groupFor = (g: (typeof docNav)[number]) => g.items.some((i) => i.to.split('#')[0] === path)
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(docNav.map((g) => [g.group, groupFor(g) || g.group === 'Getting Started'])))

  return (
    <nav aria-label="User manual">
      <Link to="/docs" className={cn('mb-3 flex min-h-10 items-center rounded-[var(--radius-control)] px-2 text-small font-semibold', path === '/docs' ? 'bg-ivory text-forest-dark' : 'text-ink hover:bg-ivory/60')}>
        Documentation home
      </Link>
      <ul className="flex flex-col gap-1">
        {docNav.map((g) => {
          const isOpen = open[g.group]
          const id = `docnav-${g.group.replace(/\s/g, '-').toLowerCase()}`
          return (
            <li key={g.group}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen((o) => ({ ...o, [g.group]: !o[g.group] }))}
                className="flex min-h-10 w-full items-center justify-between rounded-[var(--radius-control)] px-2 text-caption font-semibold uppercase tracking-[0.08em] text-muted hover:text-ink"
              >
                {g.group}
                <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-150', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <ul id={id} className="mb-2 ml-2 border-l border-stone">
                  {g.items.map((i) => {
                    const current = i.to === path
                    return (
                      <li key={i.to}>
                        <Link
                          to={i.to}
                          aria-current={current ? 'page' : undefined}
                          className={cn(
                            '-ml-px flex min-h-9 items-center border-l-2 pl-3 text-small transition-colors duration-150',
                            current ? 'border-forest font-semibold text-forest-dark' : 'border-transparent text-muted hover:text-ink',
                          )}
                        >
                          {i.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** "On this page" with the active section tracked as you scroll. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-90px 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="text-caption font-semibold uppercase tracking-[0.08em] text-muted">On this page</p>
      <ul className="mt-3 flex flex-col border-l border-stone">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'location' : undefined}
              className={cn('-ml-px block border-l-2 py-1.5 pl-3 text-small', active === i.id ? 'border-sunset font-semibold text-ink' : 'border-transparent text-muted hover:text-ink')}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="#main" className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-small text-muted hover:text-ink">
        <ArrowUp aria-hidden className="size-4" /> Back to top
      </a>
    </nav>
  )
}

function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="group mt-4 rounded-[var(--radius-card)] border border-stone xl:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-small font-semibold">
        On this page
        <ChevronDown aria-hidden className="size-4 transition-transform duration-150 group-open:rotate-180" />
      </summary>
      <ul className="border-t border-stone px-4 py-2">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="flex min-h-10 items-center text-small text-muted hover:text-ink">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}

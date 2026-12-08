import React, { useMemo, useState } from 'react'
import { Megaphone, ArrowLeft } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { EmptyState } from '../shared/components/ui/Feedback'
import { Link } from '../shared/router/Router'
import { ReleaseHistory } from '../shared/components/download/ReleaseHistory'
import { usePageMeta } from '../shared/config/seo'
import { releases } from '../shared/config/releases'
import { announcements, updateCategories, type UpdateCategory } from '../shared/data/updates'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>

export default function Updates(props: Props) {
  const { page, slug } = { ...args, ...props }
  const p = ['updates', 'announcements', 'changelog', 'detail'].includes(page) ? page : 'updates'
  const item = p === 'detail' ? announcements.find((a) => a.slug === slug) : undefined
  usePageMeta(
    useMemo(
      () =>
        p === 'changelog'
          ? { title: 'MLAYA Changelog', description: 'Verified MLAYA app releases and changes.', path: '/updates/changelog' }
          : p === 'detail'
            ? { title: `${item?.title ?? 'Announcement not found'} — MLAYA`, description: item?.summary ?? 'This announcement does not exist.', path: `/updates/announcements/${slug}` }
            : { title: "What's New — MLAYA Updates", description: 'Verified releases, announcements and improvements.', path: p === 'announcements' ? '/updates/announcements' : '/updates' },
      [p, item, slug],
    ),
  )

  return (
    <SiteLayout>
      {p === 'changelog' ? (
        <>
          <PageHero path="/updates/changelog" title="Changelog" lead="Every verified MLAYA Android release, newest first. Website changes are not app releases and are not listed here." />
          <section className="section-y bg-surface">
            <div className="container-site">
              <ReleaseHistory />
            </div>
          </section>
        </>
      ) : p === 'detail' ? (
        <Detail slug={slug} />
      ) : (
        <Feed path={p === 'announcements' ? '/updates/announcements' : '/updates'} onlyAnnouncements={p === 'announcements'} />
      )}
    </SiteLayout>
  )
}

export const args = {
  page: 'updates',
  slug: '',
}

export const argTypes = {
  page: { control: 'radio', options: ['updates', 'announcements', 'changelog', 'detail'] },
  slug: { control: 'text' },
}

type FeedItem = { key: string; title: string; category: UpdateCategory; date: string; summary: string; to: string }

function Feed({ path, onlyAnnouncements }: { path: string; onlyAnnouncements: boolean }) {
  const [cat, setCat] = useState<UpdateCategory | 'All'>('All')
  const items: FeedItem[] = [
    ...(onlyAnnouncements ? [] : releases.map((r) => ({ key: `r-${r.versionName}`, title: `MLAYA ${r.versionName}`, category: 'Application Release' as const, date: r.releaseDate, summary: `Android release ${r.versionName}.`, to: '/updates/changelog' }))),
    ...announcements.map((a) => ({ key: a.slug, title: a.title, category: a.category, date: a.date, summary: a.summary, to: `/updates/announcements/${a.slug}` })),
  ]
    .filter((i) => cat === 'All' || i.category === cat)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = releases.length + announcements.length

  return (
    <>
      <PageHero path={path} title={onlyAnnouncements ? 'Announcements' : 'What’s new with MLAYA.'} lead="Verified application releases, project announcements, feature improvements and important updates." />
      <section className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5 lg:flex-col lg:items-stretch">
              {(['All', ...updateCategories] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={cn('min-h-10 rounded-[var(--radius-control)] px-3 text-left text-small', cat === c ? 'bg-forest font-semibold text-surface' : 'bg-ivory text-muted hover:text-ink lg:bg-transparent')}
                >
                  {c}
                </button>
              ))}
            </div>
            <nav className="mt-8 flex flex-col text-small" aria-label="Updates sections">
              <Link to="/updates/changelog" className="min-h-10 py-2 font-semibold text-forest hover:underline">
                Changelog
              </Link>
              <Link to="/download/releases" className="min-h-10 py-2 font-semibold text-forest hover:underline">
                Release history
              </Link>
            </nav>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            {items.length === 0 ? (
              <EmptyState
                icon={Megaphone}
                title={total === 0 ? 'No announcements yet' : 'Nothing in this category'}
                body={total === 0 ? 'Official MLAYA announcements will be published here when available.' : 'Try another category.'}
              />
            ) : (
              <ol className="border-t border-stone">
                {items.map((i) => (
                  <li key={i.key} className="border-b border-stone py-6">
                    <p className="text-caption text-muted">
                      <time dateTime={i.date}>{i.date}</time> · {i.category}
                    </p>
                    <Link to={i.to} className="mt-1 block text-h4 hover:text-forest">
                      {i.title}
                    </Link>
                    <p className="mt-1 text-muted">{i.summary}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function Detail({ slug }: { slug: string }) {
  const a = announcements.find((x) => x.slug === slug)
  return (
    <section className="section-y bg-surface">
      <div className="container-prose">
        <Link to="/updates" className="inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-forest hover:underline">
          <ArrowLeft aria-hidden className="size-4" /> All updates
        </Link>
        {!a ? (
          <EmptyState className="mt-6" icon={Megaphone} title="Announcement not found" body="It may have been removed, or the link is incorrect." />
        ) : (
          <article className="mt-6">
            <p className="text-caption text-muted">
              <time dateTime={a.date}>{a.date}</time> · {a.category}
              {a.version && ` · version ${a.version}`}
            </p>
            <h1 className="mt-2 text-h1">{a.title}</h1>
            {a.image && <img src={a.image.src} alt={a.image.alt} className="mt-8 w-full rounded-[var(--radius-card)]" />}
            {a.body.map((p) => (
              <p key={p} className="mt-4 text-ink">
                {p}
              </p>
            ))}
            {a.links && (
              <ul className="mt-6 flex flex-wrap gap-x-6">
                {a.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="font-semibold text-forest hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </article>
        )}
      </div>
    </section>
  )
}

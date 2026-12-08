import React, { useMemo } from 'react'
import { ArrowRight, BookOpen, Download, FileText, HelpCircle, Images, LifeBuoy, PlayCircle } from 'lucide-react'
import { Link } from '../shared/router/Router'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { DocumentationLayout } from '../shared/components/documentation/DocumentationLayout'
import { DocumentationSearch } from '../shared/components/documentation/DocumentationSearch'
import { ArticleView } from '../shared/components/documentation/ArticleView'
import { usePageMeta } from '../shared/config/seo'
import { articles, getArticle } from '../shared/data/docs/articles'
import { ManualViewer } from './components/ManualViewer'

type Props = Partial<typeof args>

export default function UserManual(props: Props) {
  const { page } = { ...args, ...props }
  const article = page !== 'overview' && page !== 'manual' ? getArticle(`/docs/${page}`) : undefined
  const path = article ? article.path : page === 'manual' ? '/docs/manual' : '/docs'
  const meta = useMemo(
    () =>
      article
        ? { title: `${article.title} — MLAYA User Manual`, description: article.description, path }
        : page === 'manual'
          ? { title: 'Original MLAYA User Manual (PDF & brochure)', description: 'View the official MLAYA user manual brochure and PDF.', path }
          : { title: 'MLAYA User Manual — Official Documentation', description: 'Step-by-step guides for installing and using MLAYA.', path },
    [article, page, path],
  )
  usePageMeta(meta)

  return (
    <SiteLayout>
      {page === 'overview' || (!article && page !== 'manual') ? (
        <DocsHome />
      ) : (
        <DocumentationLayout path={path} toc={article ? article.sections.map((s) => ({ id: s.id, label: s.heading })) : []}>
          {article ? <ArticleView article={article} /> : <ManualViewer />}
        </DocumentationLayout>
      )}
    </SiteLayout>
  )
}

export const args = {
  page: 'overview',
}

export const argTypes = {
  page: {
    control: 'select',
    options: ['overview', 'getting-started', 'account-access', 'permissions', 'tourist-guide', 'weather', 'destinations', 'resort-owner-guide', 'arrival-prediction', 'offline-access', 'notifications', 'settings', 'manual'],
  },
}

const recommended = [
  { label: 'Installing MLAYA', to: '/download/installation' },
  { label: 'Checking weather conditions', to: '/docs/tourist-guide#weather' },
  { label: 'Searching for destinations', to: '/docs/destinations#search' },
  { label: 'Saving tourist spots', to: '/docs/destinations#saved' },
  { label: 'Using the forecast timeline', to: '/docs/weather#timeline' },
  { label: 'Reviewing arrival estimates', to: '/docs/resort-owner-guide#review' },
  { label: 'Using retained information offline', to: '/docs/offline-access' },
]

const resources = [
  { icon: BookOpen, label: 'Interactive user manual', to: '/docs/getting-started' },
  { icon: FileText, label: 'Original manual (PDF & brochure)', to: '/docs/manual' },
  { icon: PlayCircle, label: 'Screenshot tutorials', to: '/docs/weather#dashboard' },
  { icon: HelpCircle, label: 'Frequently asked questions', to: '/help/faq' },
  { icon: LifeBuoy, label: 'Troubleshooting', to: '/help/troubleshooting' },
  { icon: Download, label: 'Download Center', to: '/download' },
]

function DocsHome() {
  return (
    <>
      <section aria-labelledby="docs-title" className="border-b border-stone bg-ivory">
        <div className="container-site py-12 md:py-16">
          <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">MLAYA USER DOCUMENTATION</p>
          <h1 id="docs-title" className="mt-3 max-w-3xl text-h1 text-forest-dark">
            Learn. Explore. Get more from MLAYA.
          </h1>
          <p className="measure mt-4 text-lead text-muted">
            Step-by-step instructions for installing MLAYA, exploring destinations, reviewing weather information, understanding arrival estimates and resolving common
            problems.
          </p>
          <DocumentationSearch size="lg" className="mt-8 max-w-2xl" />
        </div>
      </section>

      <section aria-labelledby="cats" className="section-y bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="cats" className="text-h3">
              Guides
            </h2>
            <ul className="mt-6 grid border-t border-stone sm:grid-cols-2 sm:gap-x-8">
              {articles.map((a) => (
                <li key={a.id} className="border-b border-stone">
                  <Link to={a.path} className="group flex flex-col py-4">
                    <span className="text-caption text-muted">{a.category}</span>
                    <span className="font-display font-semibold text-ink group-hover:text-forest">{a.title}</span>
                    <span className="mt-0.5 text-small text-muted">{a.description}</span>
                  </Link>
                </li>
              ))}
              <li className="border-b border-stone">
                <Link to="/help/troubleshooting" className="group flex flex-col py-4">
                  <span className="text-caption text-muted">Support</span>
                  <span className="font-display font-semibold text-ink group-hover:text-forest">Troubleshooting</span>
                  <span className="mt-0.5 text-small text-muted">Fixes for common problems.</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-12 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="text-h4">Recommended</h2>
              <ul className="mt-4 flex flex-col">
                {recommended.map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="flex min-h-11 items-center gap-2 text-forest hover:underline underline-offset-4">
                      <ArrowRight aria-hidden className="size-4" /> {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-h4">Resources</h2>
              <ul className="mt-4 flex flex-col">
                {resources.map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="flex min-h-11 items-center gap-3 text-ink hover:text-forest">
                      <r.icon aria-hidden strokeWidth={1.75} className="size-5 text-forest" /> {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-2 text-caption font-normal text-muted">
                <Images aria-hidden className="size-4" /> All tutorial screenshots are real captures of the app.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

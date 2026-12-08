import React, { useMemo } from 'react'
import { FileWarning } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { TableOfContents } from '../shared/components/documentation/DocumentationLayout'
import { Link } from '../shared/router/Router'
import { usePageMeta } from '../shared/config/seo'
import { routes } from '../shared/config/routes'
import { privacyPolicy, termsOfUse, type LegalDoc } from '../shared/data/legal'

type Props = Partial<typeof args>
type Page = 'privacy' | 'terms' | 'accessibility' | 'sitemap'

export default function Legal(props: Props) {
  const { page } = { ...args, ...props }
  const p = (['privacy', 'terms', 'accessibility', 'sitemap'].includes(page) ? page : 'privacy') as Page
  usePageMeta(useMemo(() => meta[p], [p]))
  return (
    <SiteLayout>
      {p === 'privacy' && <LegalPage path="/privacy" doc={privacyPolicy} />}
      {p === 'terms' && <LegalPage path="/terms" doc={termsOfUse} />}
      {p === 'accessibility' && <LegalPage path="/accessibility" doc={accessibility} />}
      {p === 'sitemap' && <Sitemap />}
    </SiteLayout>
  )
}

export const args = {
  page: 'privacy',
}

export const argTypes = {
  page: { control: 'radio', options: ['privacy', 'terms', 'accessibility', 'sitemap'] },
}

const meta: Record<Page, { title: string; description: string; path: string }> = {
  privacy: { title: 'Privacy Policy (Draft) — MLAYA', description: 'How the MLAYA website and app handle information.', path: '/privacy' },
  terms: { title: 'Terms of Use (Draft) — MLAYA', description: 'Terms for using the MLAYA app and website.', path: '/terms' },
  accessibility: { title: 'Accessibility Statement — MLAYA', description: 'MLAYA website accessibility goals, known limitations and how to report problems.', path: '/accessibility' },
  sitemap: { title: 'Sitemap — MLAYA', description: 'Every page on the MLAYA website.', path: '/sitemap' },
}

const accessibility: LegalDoc = {
  title: 'Accessibility Statement',
  approved: true,
  effectiveDate: null,
  intro: 'We want the MLAYA website to be usable by as many people as possible. Our target is WCAG 2.2 Level AA. This is a goal: the site has not been formally audited or certified.',
  sections: [
    {
      id: 'built-in',
      heading: 'What we have built in',
      body: [
        'Keyboard access to navigation, menus, tabs, accordions, carousels, dialogs, sliders and forms, with visible focus indicators and a skip link.',
        'Semantic landmarks and headings, labelled form fields with text error messages, and status messages announced to screen readers.',
        'Text alternatives for screenshots, a data table and text summary for the illustrative chart, and HTML versions of every manual instruction.',
        'Responsive layouts from 320px wide, and reduced motion when your device asks for it.',
        'Status is never shown by colour alone — icons and words accompany it.',
      ],
    },
    {
      id: 'limitations',
      heading: 'Known limitations',
      body: [
        'No manual screen-reader testing (NVDA, JAWS, VoiceOver, TalkBack) has been carried out yet.',
        'App screenshots are images of the Android interface; their text is described in alternative text but cannot be resized or read directly.',
        'The original manual brochure is provided as images; the same content is available as HTML guides. The PDF is not yet hosted.',
        'Contrast has been designed against AA ratios but not yet measured across every page with an automated checker.',
      ],
    },
    { id: 'report', heading: 'Reporting a problem', body: ['Use the Report an Issue page and choose “User Interface”, describing the page and what you were trying to do. A public support channel will be listed on the Contact page once published.'] },
  ],
}

function LegalPage({ path, doc }: { path: string; doc: LegalDoc }) {
  return (
    <>
      <PageHero path={path} title={doc.title} lead={doc.intro} />
      {!doc.approved && (
        <div role="note" className="border-b border-stone bg-warning-soft">
          <div className="container-site flex gap-3 py-4">
            <FileWarning aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
            <p className="text-small text-ink">
              <strong className="font-semibold">Draft awaiting approval.</strong> This text has not been reviewed by the project owner or a lawyer and is not yet in effect.
              Sections marked as pending need verified information before publication.
            </p>
          </div>
        </div>
      )}
      <section className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,46rem)_13rem] lg:justify-between">
          <div>
            <p className="text-small text-muted">Effective date: {doc.effectiveDate ?? 'not yet set'}</p>
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-10 scroll-mt-24">
                <h2 className="text-h3">{s.heading}</h2>
                {s.body.map((b) => (
                  <p key={b} className="mt-3 text-ink">
                    {b}
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-12 border-t border-stone pt-6 text-small text-muted">
              Related:{' '}
              <Link to="/privacy" className="font-semibold text-forest underline">
                Privacy
              </Link>{' '}
              ·{' '}
              <Link to="/terms" className="font-semibold text-forest underline">
                Terms
              </Link>{' '}
              ·{' '}
              <Link to="/docs/permissions" className="font-semibold text-forest underline">
                App permissions
              </Link>{' '}
              ·{' '}
              <Link to="/accessibility" className="font-semibold text-forest underline">
                Accessibility
              </Link>
            </p>
          </div>
          <aside className="hidden lg:block">
            <TableOfContents items={doc.sections.map((s) => ({ id: s.id, label: s.heading }))} />
          </aside>
        </div>
      </section>
    </>
  )
}

function Sitemap() {
  const top = routes.filter((r) => !('parent' in r) || !r.parent)
  const children = (p: string) => routes.filter((r) => 'parent' in r && r.parent === p)
  return (
    <>
      <PageHero path="/sitemap" title="Sitemap" lead="Every page on the MLAYA website." />
      <section className="section-y bg-surface">
        <div className="container-site columns-1 gap-10 sm:columns-2 lg:columns-3">
          {top.map((r) => (
            <div key={r.path} className="mb-8 break-inside-avoid">
              <Link to={r.path} className="font-display text-h4 hover:text-forest">
                {r.title}
              </Link>
              <SubList list={children(r.path)} children={children} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function SubList({ list, children }: { list: readonly { path: string; title: string }[]; children: (p: string) => readonly { path: string; title: string }[] }) {
  if (!list.length) return null
  return (
    <ul className="mt-2 border-l border-stone pl-4">
      {list.map((c) => (
        <li key={c.path}>
          <Link to={c.path} className="flex min-h-9 items-center text-small text-muted hover:text-ink">
            {c.title}
          </Link>
          <SubList list={children(c.path)} children={children} />
        </li>
      ))}
    </ul>
  )
}

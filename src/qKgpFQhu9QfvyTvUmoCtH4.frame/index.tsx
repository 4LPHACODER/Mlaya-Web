import React, { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, ChartNoAxesCombined, CloudSun, Download, KeyRound, LifeBuoy, Mail, MapPin, Settings, WifiOff, Wrench, Compass } from 'lucide-react'
import { Link } from '../shared/router/Router'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { Breadcrumbs } from '../shared/components/layout/Breadcrumbs'
import { Button } from '../shared/components/ui/Button'
import { FAQItem } from '../shared/components/ui/Accordion'
import { DocumentationSearch } from '../shared/components/documentation/DocumentationSearch'
import { TroubleshootingArticle } from '../shared/components/support/TroubleshootingArticle'
import { TroubleshootingAssistant } from '../shared/components/support/TroubleshootingAssistant'
import { IssueReportBuilder } from '../shared/components/support/IssueReportBuilder'
import { usePageMeta } from '../shared/config/seo'
import { faqCategories, faqItems, type FaqCategory } from '../shared/data/faq'
import { issues, helpTopicPages } from '../shared/data/troubleshooting'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>
type Page = 'help' | 'faq' | 'troubleshooting' | 'download' | 'account' | 'weather' | 'offline'

export default function HelpCenter(props: Props) {
  const { page } = { ...args, ...props }
  const p = (['help', 'faq', 'troubleshooting', 'download', 'account', 'weather', 'offline'].includes(page) ? page : 'help') as Page
  const meta = useMemo(() => {
    if (p === 'help') return { title: 'MLAYA Help Center', description: 'Answers, troubleshooting and support for MLAYA.', path: '/help' }
    if (p === 'faq') return { title: 'Frequently Asked Questions — MLAYA', description: 'Answers to common questions about MLAYA.', path: '/help/faq' }
    if (p === 'troubleshooting') return { title: 'MLAYA Troubleshooting', description: 'Step-by-step fixes for common MLAYA problems.', path: '/help/troubleshooting' }
    const t = helpTopicPages[p]
    return { title: `${t.title} — MLAYA`, description: t.lead, path: `/help/${p}` }
  }, [p])
  usePageMeta(meta)

  return (
    <SiteLayout>
      {p === 'help' && <HelpHome />}
      {p === 'faq' && <FaqPage />}
      {p === 'troubleshooting' && <TroubleshootingPage />}
      {(p === 'download' || p === 'account' || p === 'weather' || p === 'offline') && <TopicPage topic={p} />}
    </SiteLayout>
  )
}

export const args = {
  page: 'help',
}

export const argTypes = {
  page: { control: 'select', options: ['help', 'faq', 'troubleshooting', 'download', 'account', 'weather', 'offline'] },
}

const categories = [
  { icon: Download, label: 'Download and Installation', to: '/help/download' },
  { icon: KeyRound, label: 'Account and Access', to: '/help/account' },
  { icon: MapPin, label: 'Location and Permissions', to: '/docs/permissions' },
  { icon: CloudSun, label: 'Weather Information', to: '/help/weather' },
  { icon: Compass, label: 'Tourist Destinations', to: '/docs/destinations' },
  { icon: ChartNoAxesCombined, label: 'Tourist Arrival Prediction', to: '/docs/arrival-prediction' },
  { icon: WifiOff, label: 'Offline Access', to: '/help/offline' },
  { icon: Settings, label: 'Notifications and Settings', to: '/docs/settings' },
]

const popular = [
  ['Unable to install the APK', 'install-fails'],
  ['Application does not load', 'app-does-not-load'],
  ['Unable to sign in', 'cannot-sign-in'],
  ['Incorrect current location', 'incorrect-location'],
  ['Weather information appears outdated', 'weather-outdated'],
  ['Resort Owner features are unavailable', 'owner-missing'],
  ['Retained information is unavailable offline', 'offline-missing'],
  ['Unable to submit a destination', 'submission-fails'],
]

function HelpHome() {
  return (
    <>
      <section aria-labelledby="help-title" className="border-b border-stone bg-ivory">
        <div className="container-site py-8 md:pb-16">
          <Breadcrumbs path="/help" />
          <p className="mt-10 text-small font-semibold tracking-[0.06em] text-sunset-text">MLAYA SUPPORT</p>
          <h1 id="help-title" className="mt-3 text-h1 text-forest-dark">
            How can we help you?
          </h1>
          <p className="measure mt-4 text-lead text-muted">
            Find answers to common questions, learn how to resolve application problems, and access the official MLAYA user documentation.
          </p>
          <DocumentationSearch size="lg" placeholder="Search for a problem or question..." className="mt-8 max-w-2xl" />
          <div className="mt-6 flex flex-wrap gap-2">
            <Button to="/download" size="sm" variant="outline" iconLeft={<Download aria-hidden className="size-4" />}>
              Download MLAYA
            </Button>
            <Button to="/docs" size="sm" variant="outline" iconLeft={<BookOpen aria-hidden className="size-4" />}>
              Read the User Manual
            </Button>
            <Button to="/help/troubleshooting" size="sm" variant="outline" iconLeft={<Wrench aria-hidden className="size-4" />}>
              View Troubleshooting
            </Button>
            <Button to="/contact" size="sm" variant="outline" iconLeft={<Mail aria-hidden className="size-4" />}>
              Contact Support
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="cat-title" className="section-y bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="cat-title" className="text-h3">
              Browse by topic
            </h2>
            <ul className="mt-6 grid border-t border-stone sm:grid-cols-2 sm:gap-x-8">
              {categories.map((c) => (
                <li key={c.label} className="border-b border-stone">
                  <Link to={c.to} className="group flex min-h-14 items-center gap-3 py-3 text-ink hover:text-forest">
                    <c.icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0 text-forest" />
                    <span className="font-semibold">{c.label}</span>
                    <ArrowRight aria-hidden className="ml-auto size-4 text-muted transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-h3">Popular topics</h2>
            <ul className="mt-6 flex flex-col">
              {popular.map(([label, id]) => (
                <li key={id}>
                  <Link to={`/help/troubleshooting#${id}`} className="flex min-h-11 items-center gap-2 text-forest hover:underline underline-offset-4">
                    <LifeBuoy aria-hidden className="size-4 shrink-0" /> {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/help/faq" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline">
              All frequently asked questions <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="assist-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site">
          <h2 id="assist-title" className="text-h2">
            Not sure where to start?
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Answer a few questions to get the relevant steps.</p>
          <div className="mt-8">
            <TroubleshootingAssistant />
          </div>
        </div>
      </section>

      <ReportSection />
    </>
  )
}

function ReportSection() {
  return (
    <section id="report" aria-labelledby="report-title" className="section-y scroll-mt-20 bg-surface">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 id="report-title" className="text-h2">
            Prepare an issue report
          </h2>
          <p className="mt-3 text-muted">
            If troubleshooting didn’t help, collect the details the team needs. Your report stays on this device — it is not submitted from here.
          </p>
        </div>
        <div className="lg:col-span-8">
          <IssueReportBuilder />
        </div>
      </div>
    </section>
  )
}

function FaqPage() {
  const [cat, setCat] = useState<FaqCategory | 'All'>('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Set<string>>(new Set())
  const list = faqItems.filter(
    (f) => (cat === 'All' || f.category === cat) && (!q.trim() || `${f.question} ${f.answer}`.toLowerCase().includes(q.trim().toLowerCase())),
  )
  const grouped = faqCategories.map((c) => ({ c, items: list.filter((f) => f.category === c) })).filter((g) => g.items.length)

  return (
    <>
      <PageHero path="/help/faq" title="Frequently asked questions" lead="Answers drawn from the official MLAYA user manual. Where something is not yet known, the answer says so." />
      <section className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <label htmlFor="faq-filter" className="text-small font-semibold">
              Filter questions
            </label>
            <input
              id="faq-filter"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. offline, install"
              className="mt-2 h-11 w-full rounded-[var(--radius-control)] border border-stone-strong bg-surface px-3 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
            <div role="group" aria-label="Categories" className="mt-5 flex flex-wrap gap-1.5 lg:flex-col lg:items-stretch">
              {(['All', ...faqCategories] as const).map((c) => (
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
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p role="status" className="text-small text-muted">
                {list.length} question{list.length === 1 ? '' : 's'}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setOpen(new Set(list.map((f) => f.id)))} className="min-h-10 px-2 text-small font-semibold text-forest hover:underline">
                  Expand all
                </button>
                <button type="button" onClick={() => setOpen(new Set())} className="min-h-10 px-2 text-small font-semibold text-forest hover:underline">
                  Collapse all
                </button>
              </div>
            </div>
            {grouped.length === 0 && <p className="mt-8 text-muted">No questions match. Try the Help Center search or the troubleshooting assistant.</p>}
            {grouped.map((g) => (
              <section key={g.c} aria-labelledby={`faq-${g.c}`} className="mt-8">
                <h2 id={`faq-${g.c}`} className="text-h4">
                  {g.c}
                </h2>
                <div className="mt-3 divide-y divide-stone border-y border-stone">
                  {g.items.map((f) => (
                    <div key={f.id} id={`q-${f.id}`} className="scroll-mt-24">
                      <FAQItem
                        question={f.question}
                        open={open.has(f.id)}
                        onToggle={() =>
                          setOpen((s) => {
                            const n = new Set(s)
                            n.has(f.id) ? n.delete(f.id) : n.add(f.id)
                            return n
                          })
                        }
                        answer={
                          <>
                            <p>{f.answer}</p>
                            {f.link && (
                              <Link to={f.link.to} className="mt-2 inline-flex min-h-10 items-center gap-1 text-small font-semibold text-forest hover:underline">
                                {f.link.label} <ArrowRight aria-hidden className="size-3.5" />
                              </Link>
                            )}
                          </>
                        }
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function TroubleshootingPage() {
  return (
    <>
      <PageHero path="/help/troubleshooting" title="Troubleshooting" lead="Structured fixes for common MLAYA problems. Causes are possibilities — this website can’t inspect your device or account." />
      <section className="section-y bg-ivory">
        <div className="container-site">
          <TroubleshootingAssistant />
        </div>
      </section>
      <section className="section-y bg-surface">
        <div className="container-site">
          <h2 className="text-h2">All troubleshooting articles</h2>
          <nav aria-label="Articles" className="mt-6 flex flex-wrap gap-2">
            {issues.map((i) => (
              <a key={i.id} href={`#${i.id}`} className="min-h-10 rounded-[var(--radius-control)] bg-ivory px-3 py-2 text-small text-ink hover:bg-sage-soft">
                {i.title}
              </a>
            ))}
          </nav>
          <div className="mt-8">
            {issues.map((i) => (
              <TroubleshootingArticle key={i.id} issue={i} />
            ))}
          </div>
        </div>
      </section>
      <ReportSection />
    </>
  )
}

function TopicPage({ topic }: { topic: 'download' | 'account' | 'weather' | 'offline' }) {
  const t = helpTopicPages[topic]
  const list = issues.filter((i) => t.categories.includes(i.category))
  return (
    <>
      <PageHero path={`/help/${topic}`} title={t.title} lead={t.lead} />
      <section className="section-y bg-surface">
        <div className="container-site">
          {list.map((i) => (
            <TroubleshootingArticle key={i.id} issue={i} />
          ))}
          <div className="mt-10 flex flex-wrap gap-3 border-t border-stone pt-8">
            <Button to="/help/troubleshooting" variant="outline">
              All troubleshooting
            </Button>
            <Button to="/help#report" variant="ghost">
              Prepare an issue report
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

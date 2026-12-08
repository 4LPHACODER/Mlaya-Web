import React, { useMemo } from 'react'
import { ArrowRight, Bug, MessageSquareHeart, BookOpen, Wrench, HelpCircle, ListChecks, WifiOff, KeyRound } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { Link } from '../shared/router/Router'
import { PreparedForm, SupportChannels, type FieldDef } from '../shared/components/forms/PreparedForm'
import { IssueReportBuilder } from '../shared/components/support/IssueReportBuilder'
import { usePageMeta } from '../shared/config/seo'
import { supportConfig } from '../shared/config/support'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>
type Page = 'contact' | 'feedback' | 'report-issue'

export default function Contact(props: Props) {
  const { page } = { ...args, ...props }
  const p = (['contact', 'feedback', 'report-issue'].includes(page) ? page : 'contact') as Page
  usePageMeta(useMemo(() => meta[p], [p]))
  return (
    <SiteLayout>
      <PageHero path={meta[p].path} eyebrow={p === 'contact' ? 'GET IN TOUCH' : undefined} title={hero[p].title} lead={hero[p].lead} />
      <nav aria-label="Contact sections" className="border-b border-stone bg-surface">
        <ul className="container-site -mb-px flex gap-1 overflow-x-auto">
          {(['contact', 'feedback', 'report-issue'] as Page[]).map((k) => (
            <li key={k} className="shrink-0">
              <Link to={meta[k].path} className={cn('inline-flex min-h-12 items-center border-b-2 px-3 text-small font-semibold', p === k ? 'border-forest text-forest-dark' : 'border-transparent text-muted hover:text-ink')}>
                {tab[k]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {p === 'contact' && <ContactHome />}
      {p === 'feedback' && <FormSection><PreparedForm formName="Feedback" fields={feedbackFields} fileName="mlaya-feedback.txt" /></FormSection>}
      {p === 'report-issue' && (
        <FormSection aside="Try the troubleshooting guides first — many problems have a quick fix.">
          <IssueReportBuilder />
        </FormSection>
      )}
    </SiteLayout>
  )
}

export const args = {
  page: 'contact',
}

export const argTypes = {
  page: { control: 'radio', options: ['contact', 'feedback', 'report-issue'] },
}

const meta: Record<Page, { title: string; description: string; path: string }> = {
  contact: { title: 'Contact and Support — MLAYA', description: 'Find the right support resource for MLAYA questions, issues and feedback.', path: '/contact' },
  feedback: { title: 'Feedback — MLAYA', description: 'Share your experience and suggest improvements to MLAYA.', path: '/contact/feedback' },
  'report-issue': { title: 'Report an Issue — MLAYA', description: 'Prepare a detailed MLAYA issue report.', path: '/contact/report-issue' },
}
const tab: Record<Page, string> = { contact: 'Contact', feedback: 'Feedback', 'report-issue': 'Report an issue' }
const hero: Record<Page, { title: string; lead: string }> = {
  contact: { title: 'We’re here to help you explore MLAYA.', lead: 'Find the right resource for application questions, technical issues, feedback and project inquiries.' },
  feedback: { title: 'Help improve MLAYA.', lead: 'Share your experience, suggest improvements and help make MLAYA more useful.' },
  'report-issue': { title: 'Report an application issue.', lead: 'Collect the details needed to investigate a problem.' },
}

const selfHelp = [
  { icon: HelpCircle, label: 'FAQ', to: '/help/faq' },
  { icon: Wrench, label: 'Troubleshooting', to: '/help/troubleshooting' },
  { icon: ListChecks, label: 'Installation Guide', to: '/download/installation' },
  { icon: BookOpen, label: 'User Manual', to: '/docs' },
  { icon: WifiOff, label: 'Offline Access Guide', to: '/docs/offline-access' },
  { icon: KeyRound, label: 'Account Access Guide', to: '/docs/account-access' },
]

const contactFields: FieldDef[] = [
  { name: 'name', label: 'Name', type: 'text', half: true, max: 80 },
  { name: 'email', label: 'Email for a reply', type: 'email', half: true, max: 120, hint: 'Only needed if you want a reply.' },
  { name: 'category', label: 'Inquiry category', type: 'select', required: true, options: supportConfig.inquiryTypes },
  { name: 'subject', label: 'Subject', type: 'text', required: true, max: 120 },
  { name: 'message', label: 'Message', type: 'textarea', required: true, max: 2000 },
]

const feedbackFields: FieldDef[] = [
  {
    name: 'category',
    label: 'Feedback about',
    type: 'select',
    required: true,
    half: true,
    options: ['General Experience', 'User Interface', 'Weather Information', 'Destination Discovery', 'Tourist Arrival Prediction', 'Offline Access', 'Performance', 'Reliability', 'Accessibility', 'Feature Suggestion', 'Documentation'],
  },
  { name: 'role', label: 'Your role', type: 'select', half: true, options: ['Tourist', 'Resort Owner'] },
  { name: 'version', label: 'App version, if known', type: 'text', half: true, max: 40 },
  { name: 'rating', label: 'Overall experience (1–5)', type: 'rating', half: true },
  { name: 'feedback', label: 'Your feedback', type: 'textarea', required: true, max: 2000 },
  { name: 'suggestion', label: 'Suggested improvement', type: 'textarea', max: 1000 },
  { name: 'contact', label: 'Contact, if you’d like a reply', type: 'email', max: 120 },
]

function ContactHome() {
  return (
    <>
      <section aria-labelledby="self" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="self" className="text-h3">
              Start with self-service
            </h2>
            <p className="mt-2 text-muted">Most questions are answered in the guides.</p>
            <ul className="mt-6 border-t border-stone">
              {selfHelp.map((s) => (
                <li key={s.to} className="border-b border-stone">
                  <Link to={s.to} className="group flex min-h-13 items-center gap-3 py-3">
                    <s.icon aria-hidden strokeWidth={1.75} className="size-5 text-forest" />
                    <span className="font-semibold group-hover:text-forest">{s.label}</span>
                    <ArrowRight aria-hidden className="ml-auto size-4 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <Link to="/contact/report-issue" className="flex items-center gap-3 rounded-[var(--radius-card)] border border-stone p-4 hover:border-forest">
                <Bug aria-hidden className="size-5 text-forest" /> <span className="font-semibold">Report an issue</span>
              </Link>
              <Link to="/contact/feedback" className="flex items-center gap-3 rounded-[var(--radius-card)] border border-stone p-4 hover:border-forest">
                <MessageSquareHeart aria-hidden className="size-5 text-forest" /> <span className="font-semibold">Share feedback</span>
              </Link>
            </div>
            <div className="mt-10">
              <h2 className="text-h4">Official channels</h2>
              <SupportChannels />
              <p className="mt-3 text-small text-muted">No support hours or response times have been established, so none are promised.</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-h3">Write a message</h2>
            <div className="mt-6">
              <PreparedForm formName="Contact" fields={contactFields} fileName="mlaya-message.txt" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function FormSection({ children, aside }: { children: React.ReactNode; aside?: string }) {
  return (
    <section className="section-y bg-surface">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">{children}</div>
        <aside className="lg:col-span-3 lg:col-start-10">
          {aside && <p className="text-small text-muted">{aside}</p>}
          <ul className="mt-4 flex flex-col">
            {selfHelp.slice(0, 4).map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="flex min-h-11 items-center gap-2 text-small font-semibold text-forest hover:underline">
                  <s.icon aria-hidden className="size-4" /> {s.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-small text-muted">Website feedback is kept separate from any academic research data collection.</p>
        </aside>
      </div>
    </section>
  )
}

import React, { useMemo } from 'react'
import { AlertTriangle, ArrowRight, BookOpen, Check, ListChecks, MapPin, ShieldCheck, Smartphone, Wifi, HardDrive, Camera, Bell } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { Breadcrumbs } from '../shared/components/layout/Breadcrumbs'
import { Button } from '../shared/components/ui/Button'
import { Link } from '../shared/router/Router'
import { usePageMeta } from '../shared/config/seo'
import { ContourField } from '../shared/components/features/ContourField'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { ReleaseInformation } from '../shared/components/product/DownloadAvailability'
import { DownloadButton } from '../shared/components/download/DownloadButton'
import { DownloadQRCode } from '../shared/components/download/DownloadQRCode'
import { APKChecksum, checksumCommands } from '../shared/components/download/APKChecksum'
import { CompatibilityGuide } from '../shared/components/download/CompatibilityGuide'
import { InstallationStepper } from '../shared/components/download/InstallationStepper'
import { ReleaseHistory } from '../shared/components/download/ReleaseHistory'
import { screenshots } from '../shared/data/screenshots'
import { cn } from '../shared/utils/cn'

type Props = Partial<typeof args>
type Page = 'download' | 'installation' | 'requirements' | 'releases' | 'verification'

export default function Download(props: Props) {
  const { page } = { ...args, ...props }
  const p = (meta[page as Page] ? page : 'download') as Page
  usePageMeta(useMemo(() => meta[p], [p]))

  return (
    <SiteLayout>
      {p === 'download' ? <DownloadHome /> : <SubPage page={p} />}
    </SiteLayout>
  )
}

export const args = {
  page: 'download',
}

export const argTypes = {
  page: { control: 'select', options: ['download', 'installation', 'requirements', 'releases', 'verification'] },
}

const meta: Record<Page, { title: string; description: string; path: string }> = {
  download: { title: 'Download MLAYA for Android — Official Download Center', description: 'Get the official MLAYA Android app: release information, requirements, integrity checks and installation help.', path: '/download' },
  installation: { title: 'How to Install MLAYA — Android Installation Guide', description: 'Step-by-step instructions for installing the official MLAYA APK safely on Android.', path: '/download/installation' },
  requirements: { title: 'MLAYA System Requirements', description: 'Android compatibility, storage, connectivity and permissions needed for MLAYA.', path: '/download/requirements' },
  releases: { title: 'MLAYA Release History', description: 'Verified MLAYA Android releases and release notes.', path: '/download/releases' },
  verification: { title: 'Verify the MLAYA APK — Integrity Guide', description: 'How to obtain the authentic MLAYA APK and compare its SHA-256 checksum.', path: '/download/verification' },
}

const subNav: { page: Page; label: string; to: string }[] = [
  { page: 'download', label: 'Download', to: '/download' },
  { page: 'installation', label: 'Installation', to: '/download/installation' },
  { page: 'requirements', label: 'Requirements', to: '/download/requirements' },
  { page: 'verification', label: 'Verify the APK', to: '/download/verification' },
  { page: 'releases', label: 'Releases', to: '/download/releases' },
]

function DownloadNav({ current }: { current: Page }) {
  return (
    <nav aria-label="Download Center" className="border-b border-stone bg-surface">
      <ul className="container-site -mb-px flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {subNav.map((s) => (
          <li key={s.page} className="shrink-0">
            <Link
              to={s.to}
              className={cn(
                'inline-flex min-h-12 items-center border-b-2 px-3 text-small font-semibold transition-colors duration-150',
                current === s.page ? 'border-forest text-forest-dark' : 'border-transparent text-muted hover:text-ink',
              )}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function DownloadHome() {
  return (
    <>
      <section aria-labelledby="dl-title" className="relative overflow-hidden bg-ivory">
        <ContourField className="text-sage" opacity={0.35} />
        <div className="container-site relative grid items-center gap-12 pb-12 pt-8 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          <div className="lg:col-span-6">
            <Breadcrumbs path="/download" />
            <p className="mt-10 text-small font-semibold tracking-[0.06em] text-sunset-text">OFFICIAL MLAYA DOWNLOAD</p>
            <h1 id="dl-title" className="mt-3 text-h1 text-forest-dark">
              Your next adventure starts with MLAYA.
            </h1>
            <p className="measure mt-5 text-lead text-muted">
              Download MLAYA for Android and explore weather information, discover destinations, and access tourism planning tools designed for Tandag City.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
              <DownloadButton />
              <Button to="/download/installation" variant="outline" size="lg" iconLeft={<ListChecks aria-hidden className="size-4" />}>
                View Installation Guide
              </Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-small text-muted">
              <Smartphone aria-hidden className="size-4 text-forest" /> Android only. Google Play, App Store and iOS availability are not confirmed.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:col-start-8">
            <figure className="w-[54%] max-w-[260px] lg:w-[62%]">
              <PhoneMockup>
                <ApplicationScreenshot screenshot={screenshots.dashboard} priority />
              </PhoneMockup>
              <figcaption className="mt-3 text-center text-caption font-normal text-muted">Actual MLAYA weather dashboard</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <DownloadNav current="download" />

      <section aria-labelledby="release-title" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="release-title" className="text-h2">
              Release information
            </h2>
            <p className="mt-4 text-muted">Only verified metadata from the published APK is shown. Anything not yet published says so.</p>
            <ul className="mt-8 flex flex-col gap-3">
              {[
                ['System requirements', '/download/requirements'],
                ['Verify the APK', '/download/verification'],
                ['Release history', '/download/releases'],
                ['Download troubleshooting', '/help/download'],
              ].map(([l, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline underline-offset-4">
                    <ArrowRight aria-hidden className="size-4" /> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ReleaseInformation className="lg:col-span-6 lg:col-start-7" />
        </div>
      </section>

      <section aria-labelledby="qr-title" className="section-y border-t border-stone bg-ivory">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="qr-title" className="text-h2">
              Continue on your Android device.
            </h2>
            <p className="mt-4 text-muted">Scan the QR code with your Android device to open the official MLAYA download page.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <DownloadQRCode />
          </div>
        </div>
      </section>

      <section aria-labelledby="sec-title" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ShieldCheck aria-hidden className="size-8 text-forest" />
            <h2 id="sec-title" className="mt-3 text-h2">
              Download from the official source.
            </h2>
            <p className="mt-4 text-muted">Obtain MLAYA only through the approved MLAYA distribution channel.</p>
            <Link to="/download/verification" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline">
              How to verify the APK <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <SecurityList className="lg:col-span-6 lg:col-start-7" />
        </div>
      </section>
    </>
  )
}

function SecurityList({ className }: { className?: string }) {
  return (
    <ul className={cn('grid gap-x-8 border-t border-stone sm:grid-cols-2', className)}>
      {[
        'Obtain the APK from the approved distribution source.',
        'Read installation prompts before tapping Install.',
        'Keep Android security protections, including Google Play Protect, turned on.',
        'Review the permissions MLAYA requests.',
        'Avoid unofficial or modified application packages.',
        'Never share your login credentials.',
      ].map((t) => (
        <li key={t} className="flex gap-3 border-b border-stone py-4 text-ink">
          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />
          {t}
        </li>
      ))}
    </ul>
  )
}

function SubPage({ page }: { page: Exclude<Page, 'download'> }) {
  const hero = {
    installation: { title: 'Install MLAYA on your Android device.', lead: 'Follow the official installation instructions to prepare your device and begin using MLAYA.' },
    requirements: { title: 'System requirements', lead: 'What your device needs to run MLAYA. Values appear once a verified release is published.' },
    releases: { title: 'Release history', lead: 'Verified MLAYA Android releases and their notes.' },
    verification: { title: 'Verify the MLAYA APK', lead: 'Make sure the file you install is the authentic one.' },
  }[page]
  return (
    <>
      <PageHero path={meta[page].path} title={hero.title} lead={hero.lead} />
      <DownloadNav current={page} />
      <section className="section-y bg-surface">
        <div className="container-site">
          {page === 'installation' && <Installation />}
          {page === 'requirements' && <Requirements />}
          {page === 'releases' && <ReleaseHistory />}
          {page === 'verification' && <Verification />}
        </div>
      </section>
    </>
  )
}

function Installation() {
  return (
    <>
      <InstallationStepper />
      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-stone pt-8">
        <DownloadButton size="md" />
        <Button to="/help/download" variant="ghost" iconLeft={<BookOpen aria-hidden className="size-4" />}>
          Installation troubleshooting
        </Button>
      </div>
    </>
  )
}

function Requirements() {
  const items = [
    { icon: Smartphone, title: 'Android version', body: 'The minimum version comes from the published APK and is not yet available.' },
    { icon: HardDrive, title: 'Storage', body: 'Enough free space for the app — the manual says “enough storage”; the exact size will be listed with the release.' },
    { icon: Wifi, title: 'Internet', body: 'Needed for setup, sign-in, new searches, forecasts and submissions.' },
    { icon: MapPin, title: 'Location services', body: 'For location-based weather and nearby spots.' },
    { icon: Camera, title: 'Camera / photos', body: 'Only when adding a photo to a spot.' },
    { icon: Bell, title: 'Notifications', body: 'Only if you want in-app weather notifications.' },
  ]
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <ul className="grid gap-x-8 border-t border-stone sm:grid-cols-2 lg:col-span-7">
        {items.map((x) => (
          <li key={x.title} className="flex gap-4 border-b border-stone py-5">
            <x.icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-forest" />
            <div>
              <h2 className="font-display font-semibold">{x.title}</h2>
              <p className="mt-1 text-small text-muted">{x.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="lg:col-span-5">
        <h2 className="text-h4">Check your Android version</h2>
        <div className="mt-4">
          <CompatibilityGuide />
        </div>
        <p className="mt-4 text-small text-muted">Platform: Android only. No iOS, Windows or desktop versions are published.</p>
      </div>
    </div>
  )
}

function Verification() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-6">
        <h2 className="text-h3">Published checksum</h2>
        <div className="mt-5">
          <APKChecksum />
        </div>
        <h2 className="mt-12 text-h3">Compare it yourself</h2>
        <p className="mt-3 text-muted">Run one of these on a computer where the APK was saved, then compare the result with the published value. The file name may differ for the actual release.</p>
        <dl className="mt-5 flex flex-col gap-3">
          {checksumCommands.map((c) => (
            <div key={c.os}>
              <dt className="text-caption text-muted">{c.os}</dt>
              <dd>
                <code className="mt-1 block overflow-x-auto whitespace-pre rounded-[var(--radius-control)] bg-forest-dark px-3 py-2.5 font-mono text-small text-on-dark">{c.cmd}</code>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 flex gap-2 text-small text-ink">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />A matching checksum shows the file is the one published; it does not by itself guarantee the file is safe.
        </p>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <h2 className="text-h3">Security guidance</h2>
        <SecurityList className="mt-5 sm:grid-cols-1" />
      </div>
    </div>
  )
}

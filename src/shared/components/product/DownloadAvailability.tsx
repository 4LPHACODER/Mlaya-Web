import React from 'react'
import { Clock, CheckCircle2, FileText } from 'lucide-react'
import { latestRelease, formatBytes } from '../../config/releases'
import { DownloadButton } from '../download/DownloadButton'
import { Logo } from './Logo'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * ReleaseInformation panel (also exported as DownloadAvailability for earlier
 * pages). Shows only verified metadata from shared/config/releases.ts; every
 * missing field reads "Not yet available".
 */
export function ReleaseInformation({ className }: { className?: string }) {
  const r = latestRelease
  const rows: [string, string | null | undefined][] = [
    ['Application', 'MLAYA'],
    ['Platform', 'Android'],
    ['Version', r?.versionName],
    ['Build number', r?.versionCode?.toString()],
    ['Release date', r?.releaseDate],
    ['File size', r ? formatBytes(r.fileSizeBytes) : null],
    ['Minimum Android', r?.minAndroid.label],
    ['Target Android', r?.targetAndroid?.label],
    ['Architecture', r?.architectures?.join(', ')],
    ['Package name', r?.packageName],
    ['Release channel', r?.channel],
  ]
  return (
    <div className={cn('rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:p-8', className)}>
      <div className="flex items-center gap-4">
        <Logo surface="plate" decorative className="w-20 border border-stone p-0.5" />
        <div className="min-w-0">
          <p className="font-display text-h4">MLAYA for Android</p>
          <p className={cn('mt-1 inline-flex items-center gap-1.5 text-small font-semibold', r ? 'text-success' : 'text-warning')}>
            {r ? <CheckCircle2 aria-hidden className="size-4" /> : <Clock aria-hidden className="size-4" />}
            {r ? `Release ${r.versionName} available` : 'Not yet published'}
          </p>
        </div>
      </div>
      {!r && (
        <p className="mt-4 text-small text-muted">
          The official application package has not yet been published through this website. The manual directs users to obtain it from the MLAYA development
          team.
        </p>
      )}
      <dl className="mt-6 divide-y divide-stone border-y border-stone">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5 text-small">
            <dt className="text-muted">{k}</dt>
            <dd className={cn('text-right', v ? 'font-medium text-ink' : 'italic text-muted')}>{v ?? 'Not yet available'}</dd>
          </div>
        ))}
      </dl>
      <DownloadButton className="mt-6" />
      <Link to="/download/releases" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-forest hover:underline">
        <FileText aria-hidden className="size-4" /> Release notes &amp; history
      </Link>
    </div>
  )
}

export const DownloadAvailability = ReleaseInformation

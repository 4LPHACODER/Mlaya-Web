import React from 'react'
import { History } from 'lucide-react'
import { releases, formatBytes, type Release } from '../../config/releases'
import { EmptyState } from '../ui/Feedback'
import { cn } from '../../utils/cn'

/** Release history from the central config. Empty until a verified release exists. Reused by the Updates page in Phase 5. */
export function ReleaseHistory() {
  if (releases.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No verified releases yet"
        body="Releases will be listed here — with notes, checksums and availability — only once a version has been verified and published. No placeholder history is shown."
      />
    )
  }
  return (
    <ol className="flex flex-col gap-6">
      {releases.map((r) => (
        <ReleaseCard key={r.versionName} release={r} />
      ))}
    </ol>
  )
}

const statusLabel = { current: 'Current release', archived: 'Archived', unavailable: 'Unavailable', deprecated: 'Deprecated' }

export function ReleaseCard({ release: r }: { release: Release }) {
  const groups: [string, string[] | undefined][] = [
    ['New features', r.notes?.features],
    ['Improvements', r.notes?.improvements],
    ['Bug fixes', r.notes?.fixes],
    ['Known issues', r.notes?.knownIssues],
    ['Compatibility changes', r.notes?.compatibility],
  ]
  return (
    <li className={cn('rounded-[var(--radius-panel)] border p-6', r.status === 'current' ? 'border-forest bg-surface' : 'border-stone bg-ivory')}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-h4">Version {r.versionName}</h3>
        <span className="text-small text-muted">
          {statusLabel[r.status]}
          {r.channel && ` · ${r.channel}`} · {r.releaseDate} · {formatBytes(r.fileSizeBytes)}
        </span>
      </div>
      {groups.map(([k, items]) =>
        items?.length ? (
          <div key={k} className="mt-4">
            <h4 className="text-small font-semibold">{k}</h4>
            <ul className="mt-1 list-disc pl-5 text-small text-muted">
              {items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ) : null,
      )}
      {r.sha256 && <code className="mt-4 block break-all text-caption text-muted">SHA-256 {r.sha256}</code>}
    </li>
  )
}

import React, { useState } from 'react'
import { Check, Copy, ShieldQuestion } from 'lucide-react'
import { latestRelease } from '../../config/releases'

/** Published SHA-256 for the current release, or an honest "not yet published" state. */
export function APKChecksum() {
  const r = latestRelease
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  if (!r?.sha256) {
    return (
      <div className="flex gap-3 rounded-[var(--radius-card)] border border-dashed border-stone-strong bg-surface p-5">
        <ShieldQuestion aria-hidden className="mt-0.5 size-5 shrink-0 text-muted" />
        <div>
          <p className="font-semibold">Checksum not yet published</p>
          <p className="mt-1 text-small text-muted">A SHA-256 value will be shown here only once it is computed from the exact distributed APK.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-stone bg-surface p-5">
      <p className="text-caption text-muted">SHA-256 · {r.apkFileName} · version {r.versionName}</p>
      <code className="mt-2 block break-all rounded-[var(--radius-control)] bg-ivory p-3 font-mono text-small text-ink">{r.sha256}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(r.sha256!)
            setCopied('ok')
          } catch {
            setCopied('fail')
          }
        }}
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-stone-strong px-4 text-small font-semibold text-forest hover:bg-ivory"
      >
        {copied === 'ok' ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />} Copy checksum
      </button>
      <p role="status" className="mt-2 min-h-5 text-caption font-normal text-muted">
        {copied === 'ok' ? 'Checksum copied.' : copied === 'fail' ? 'Copy failed — select the value and copy it manually.' : ''}
      </p>
    </div>
  )
}

export const checksumCommands = [
  { os: 'Linux', cmd: 'sha256sum MLAYA.apk' },
  { os: 'Windows PowerShell', cmd: 'Get-FileHash MLAYA.apk -Algorithm SHA256' },
  { os: 'macOS', cmd: 'shasum -a 256 MLAYA.apk' },
]

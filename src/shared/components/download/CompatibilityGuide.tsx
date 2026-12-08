import React, { useState } from 'react'
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react'
import { latestRelease } from '../../config/releases'

/**
 * Manual Android-version check against the published minSdk. No user-agent
 * sniffing or device fingerprinting — the visitor picks their version.
 */
const versions = [
  { label: 'Android 8.0 (Oreo)', api: 26 },
  { label: 'Android 8.1', api: 27 },
  { label: 'Android 9 (Pie)', api: 28 },
  { label: 'Android 10', api: 29 },
  { label: 'Android 11', api: 30 },
  { label: 'Android 12', api: 31 },
  { label: 'Android 12L', api: 32 },
  { label: 'Android 13', api: 33 },
  { label: 'Android 14', api: 34 },
  { label: 'Android 15', api: 35 },
  { label: 'Android 16', api: 36 },
]

export function CompatibilityGuide() {
  const [api, setApi] = useState<number | ''>('')
  const min = latestRelease?.minAndroid
  const result = api === '' ? null : !min ? 'unknown' : api >= min.apiLevel ? 'meets' : 'below'

  return (
    <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:p-8">
      <label htmlFor="android-version" className="text-small font-semibold">
        Your Android version
      </label>
      <p className="text-caption font-normal text-muted">Find it in Settings → About phone → Android version.</p>
      <select
        id="android-version"
        value={api}
        onChange={(e) => setApi(e.target.value === '' ? '' : Number(e.target.value))}
        className="mt-3 h-11 w-full max-w-sm rounded-[var(--radius-control)] border border-stone-strong bg-surface px-3 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
      >
        <option value="">Select a version…</option>
        <option value={0}>Older than Android 8.0</option>
        {versions.map((v) => (
          <option key={v.api} value={v.api}>
            {v.label}
          </option>
        ))}
      </select>

      <div role="status" aria-live="polite" className="mt-5 min-h-12">
        {result === 'meets' && (
          <p className="flex gap-2 text-ink">
            <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />
            Meets the documented minimum ({min!.label}). This does not guarantee every feature works on your device.
          </p>
        )}
        {result === 'below' && (
          <p className="flex gap-2 text-ink">
            <XCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-error" />
            Below the documented minimum ({min!.label}). Installation may not be possible.
          </p>
        )}
        {result === 'unknown' && (
          <p className="flex gap-2 text-ink">
            <HelpCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
            Compatibility cannot be determined yet: the minimum Android version will be published with the first verified release.
          </p>
        )}
      </div>
    </div>
  )
}

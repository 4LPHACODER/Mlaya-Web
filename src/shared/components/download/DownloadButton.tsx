import React, { useState } from 'react'
import { Download, Info } from 'lucide-react'
import { validateRelease, releaseProblemText, formatBytes, type ReleaseValidation } from '../../config/releases'
import { Button, type ButtonSize, type ButtonVariant } from '../ui/Button'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * The one "Download APK" control. With a validated release it is a plain
 * link to the approved HTTPS file (cross-origin hosts may ignore the
 * `download` attribute, so we never rely on it) and, after a click, shows
 * guidance — never a "download complete" claim. Without one it is disabled
 * and says why.
 */
export function DownloadButton({
  size = 'lg',
  variant = 'primary',
  showStatus = true,
  className,
}: {
  size?: ButtonSize
  variant?: ButtonVariant
  showStatus?: boolean
  className?: string
}) {
  const v = validateRelease()
  const [clicked, setClicked] = useState(false)

  if (!v.ok) {
    return (
      <div className={cn('flex flex-col gap-2', className)}>
        <Button size={size} variant={variant} disabled iconLeft={<Download aria-hidden className="size-5" />} aria-describedby="dl-unavailable">
          Download APK
        </Button>
        {showStatus && (
          <p id="dl-unavailable" className="flex max-w-sm gap-1.5 text-caption font-normal text-muted">
            <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            Unavailable — {releaseProblemText[(v as Extract<ReleaseValidation, { ok: false }>).reason]}
          </p>
        )}
      </div>
    )
  }

  const r = (v as Extract<ReleaseValidation, { ok: true }>).release
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <a
        href={r.apkUrl}
        rel="noopener"
        onClick={() => setClicked(true)}
        className="inline-flex h-13 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-forest px-6 font-semibold text-surface transition-colors duration-150 hover:bg-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <Download aria-hidden className="size-5" />
        Download APK · {r.versionName} · {formatBytes(r.fileSizeBytes)}
      </a>
      {showStatus && clicked && (
        <p role="status" className="max-w-sm text-caption font-normal text-muted">
          Your browser should now start the download or ask where to save it. If nothing happens, see{' '}
          <Link to="/help/download" className="font-semibold text-forest underline">
            Download help
          </Link>
          . Next: the{' '}
          <Link to="/download/installation" className="font-semibold text-forest underline">
            Installation Guide
          </Link>
          .
        </p>
      )}
    </div>
  )
}

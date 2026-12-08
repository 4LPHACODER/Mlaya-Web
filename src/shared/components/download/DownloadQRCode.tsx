import React, { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Check, Copy, ExternalLink, Settings2 } from 'lucide-react'
import { downloadPageUrl } from '../../config/site'
import { Link } from '../../router/Router'

/**
 * QR code for the Download Center (not a direct APK URL). Generated only from
 * the verified website URL in siteConfig; without it, a configuration-required
 * state is shown instead of a placeholder-domain QR.
 */
export function DownloadQRCode() {
  const url = downloadPageUrl()
  const [copy, setCopy] = useState<'idle' | 'ok' | 'fail'>('idle')

  if (!url) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[var(--radius-panel)] border border-dashed border-stone-strong bg-surface p-6">
        <Settings2 aria-hidden className="size-6 text-muted" />
        <p className="font-semibold">QR code needs the official website address</p>
        <p className="text-small text-muted">
          No verified HTTPS website URL is configured yet, so no QR code is generated — a code pointing at a placeholder domain would mislead. It appears automatically
          once the address is set.
        </p>
      </div>
    )
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopy('ok')
    } catch {
      setCopy('fail')
    }
  }

  return (
    <div className="flex flex-col gap-6 rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:flex-row sm:items-center">
      <div className="shrink-0 rounded-[var(--radius-card)] bg-white p-4">
        <QRCodeSVG value={url} size={168} marginSize={2} fgColor="#203C30" bgColor="#FFFFFF" role="img" aria-label={`QR code linking to ${url}`} />
      </div>
      <div className="min-w-0">
        <p className="break-all font-mono text-small text-ink">{url}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-stone-strong px-4 text-small font-semibold text-forest hover:bg-ivory"
          >
            {copy === 'ok' ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            Copy link
          </button>
          <Link to={url} className="inline-flex min-h-11 items-center gap-2 px-2 text-small font-semibold text-forest hover:underline">
            <ExternalLink aria-hidden className="size-4" /> Open download page
          </Link>
        </div>
        <p role="status" className="mt-2 min-h-5 text-caption font-normal text-muted">
          {copy === 'ok' ? 'Link copied to clipboard.' : copy === 'fail' ? 'Copy failed — select the address above and copy it manually.' : ''}
        </p>
      </div>
    </div>
  )
}

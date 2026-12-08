import React from 'react'
import { FileDown } from 'lucide-react'
import { siteConfig, isManualPdfAvailable } from '../../config/site'
import { Button, type ButtonVariant } from '../ui/Button'

/** "Download PDF" — enabled only when siteConfig.manual.pdfUrl is set. */
export function ManualDownloadButton({ variant = 'outline' }: { variant?: ButtonVariant }) {
  if (isManualPdfAvailable()) {
    return (
      <Button to={siteConfig.manual.pdfUrl!} variant={variant} iconLeft={<FileDown aria-hidden className="size-4" />}>
        Download PDF
      </Button>
    )
  }
  return (
    <span className="inline-flex flex-col gap-1.5">
      <Button variant={variant} disabled iconLeft={<FileDown aria-hidden className="size-4" />} aria-describedby="manual-pdf-status">
        Download PDF
      </Button>
      <span id="manual-pdf-status" className="text-caption font-normal text-muted">
        PDF not yet published
      </span>
    </span>
  )
}

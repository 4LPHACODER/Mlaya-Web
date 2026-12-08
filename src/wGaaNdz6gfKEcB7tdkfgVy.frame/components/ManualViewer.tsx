import React, { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, ExternalLink, FileDown, FileWarning, Maximize, Minus, Plus, ZoomIn } from 'lucide-react'
import { siteConfig } from '../../shared/config/site'
import { assets } from '../../shared/config/assets'
import { Logo } from '../../shared/components/product/Logo'
import { Lightbox } from '../../shared/components/ui/Lightbox'
import { Link } from '../../shared/router/Router'

/**
 * Original manual: a native-browser PDF viewer (no PDF library) when the PDF
 * is hosted, otherwise an explicit missing-asset state; plus the two supplied
 * brochure sides with zoom and a full-screen gallery.
 */
const sides = [
  { id: 'side-1', title: 'Side 1 — About, Help & Offline Access, Cover', src: assets.manual.spreadOne, alt: 'MLAYA user manual side 1: About MLAYA, Help and offline access with quick troubleshooting, and the cover with the MLAYA logo.' },
  { id: 'side-2', title: 'Side 2 — Getting Started, Tourist Guide, Resort Owner Guide', src: assets.manual.spreadTwo, alt: 'MLAYA user manual side 2: Get started, Explore with MLAYA, and Plan with MLAYA steps.' },
]

export function ManualViewer() {
  const { pdfUrl, pageCount } = siteConfig.manual
  const [side, setSide] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <div className="max-w-[52rem]">
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <Logo surface="plate" decorative className="w-24 border border-stone p-0.5" />
        <div>
          <h1 className="text-h1">MLAYA User Manual</h1>
          <p className="mt-1 text-muted">Explore. Forecast. Plan. — the official printed guide.</p>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-stone py-4 text-small sm:grid-cols-4">
        <div>
          <dt className="text-muted">Format</dt>
          <dd className="font-semibold">Tri-fold brochure · PDF</dd>
        </div>
        <div>
          <dt className="text-muted">PDF pages</dt>
          <dd className={pageCount ? 'font-semibold' : 'italic text-muted'}>{pageCount ?? 'Not yet available'}</dd>
        </div>
        <div>
          <dt className="text-muted">Brochure sides</dt>
          <dd className="font-semibold">2</dd>
        </div>
        <div>
          <dt className="text-muted">Version / date</dt>
          <dd className="italic text-muted">Not published</dd>
        </div>
      </dl>

      <section aria-labelledby="pdf-h" className="mt-10">
        <h2 id="pdf-h" className="text-h3">
          PDF manual
        </h2>
        {pdfUrl ? <PdfViewer url={pdfUrl} pageCount={pageCount} /> : <PdfMissing />}
      </section>

      <section aria-labelledby="brochure-h" className="mt-12">
        <h2 id="brochure-h" className="text-h3">
          Brochure
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Brochure side" className="inline-flex rounded-[var(--radius-button)] border border-stone-strong p-1">
            {sides.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={side === i}
                onClick={() => setSide(i)}
                className={`min-h-9 rounded-[var(--radius-control)] px-3 text-small font-semibold ${side === i ? 'bg-forest text-surface' : 'text-muted hover:text-ink'}`}
              >
                Side {i + 1}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-1">
            <IconBtn label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} disabled={zoom <= 1} icon={Minus} />
            <span className="w-12 text-center text-small tabular-nums">{Math.round(zoom * 100)}%</span>
            <IconBtn label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.5))} disabled={zoom >= 3} icon={Plus} />
            <IconBtn label="View full screen" onClick={() => setLightbox(side)} icon={Expand} />
          </div>
        </div>
        <div className="mt-3 overflow-auto rounded-[var(--radius-card)] border border-stone bg-ivory" style={{ maxHeight: 640 }} tabIndex={0} aria-label="Brochure image, scrollable when zoomed">
          <img src={sides[side].src} alt={sides[side].alt} width={assets.manual.width} height={assets.manual.height} style={{ width: `${zoom * 100}%`, maxWidth: 'none' }} className="block" />
        </div>
        <p className="mt-2 text-caption font-normal text-muted">{sides[side].title}. The interactive guides contain the same instructions as text.</p>
      </section>

      <Lightbox
        label="Manual viewer"
        index={lightbox}
        onIndexChange={(i) => {
          setLightbox(i)
          setSide(i)
        }}
        onClose={() => setLightbox(null)}
        items={sides.map((s) => ({ id: s.id, title: s.title, render: () => <img src={s.src} alt={s.alt} className="max-h-full max-w-full object-contain" /> }))}
      />
    </div>
  )
}

function PdfMissing() {
  return (
    <div className="mt-4 flex gap-3 rounded-[var(--radius-card)] border border-dashed border-stone-strong bg-surface p-5">
      <FileWarning aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
      <div>
        <p className="font-semibold">PDF not yet available on this website</p>
        <p className="mt-1 text-small text-muted">
          MLAYA-USER-MANUAL.pdf has not been added as a hosted website file, so it can’t be shown or downloaded here. The brochure below and the{' '}
          <Link to="/docs/getting-started" className="font-semibold text-forest underline">
            interactive guides
          </Link>{' '}
          cover the same content.
        </p>
      </div>
    </div>
  )
}

function PdfViewer({ url, pageCount }: { url: string; pageCount: number | null }) {
  const [page, setPage] = useState(1)
  const [zoom, setZoom] = useState<'page-width' | number>('page-width')
  const frameRef = useRef<HTMLIFrameElement>(null)
  const src = `${url}#page=${page}&zoom=${zoom}`
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-1 rounded-t-[var(--radius-card)] border border-b-0 border-stone bg-ivory p-2">
        <IconBtn label="Previous page" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} icon={ChevronLeft} />
        <span className="px-2 text-small tabular-nums">
          Page {page}
          {pageCount ? ` of ${pageCount}` : ''}
        </span>
        <IconBtn label="Next page" onClick={() => setPage((p) => (pageCount ? Math.min(pageCount, p + 1) : p + 1))} disabled={!!pageCount && page >= pageCount} icon={ChevronRight} />
        <span className="mx-2 h-6 w-px bg-stone" />
        <IconBtn label="Zoom out" onClick={() => setZoom((z) => Math.max(50, (z === 'page-width' ? 100 : z) - 25))} icon={Minus} />
        <IconBtn label="Zoom in" onClick={() => setZoom((z) => Math.min(300, (z === 'page-width' ? 100 : z) + 25))} icon={ZoomIn} />
        <button type="button" onClick={() => setZoom('page-width')} className="min-h-10 rounded-md px-2 text-small font-semibold text-forest hover:bg-surface">
          Fit width
        </button>
        <IconBtn label="Full screen" onClick={() => frameRef.current?.requestFullscreen?.()} icon={Maximize} />
        <div className="ml-auto flex gap-1">
          <a href={url} download className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-small font-semibold text-forest hover:bg-surface">
            <FileDown aria-hidden className="size-4" /> Download PDF
          </a>
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-small font-semibold text-forest hover:bg-surface">
            <ExternalLink aria-hidden className="size-4" /> Open original
          </a>
        </div>
      </div>
      <iframe ref={frameRef} key={src} src={src} title="MLAYA user manual PDF" className="h-[70vh] w-full rounded-b-[var(--radius-card)] border border-stone bg-white" />
      <p className="mt-2 text-caption font-normal text-muted">If the PDF doesn’t display on your device, use Open original or Download PDF.</p>
    </div>
  )
}

function IconBtn({ label, onClick, icon: Icon, disabled }: { label: string; onClick: () => void; icon: typeof Plus; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} disabled={disabled} className="inline-flex size-10 items-center justify-center rounded-md text-forest hover:bg-surface disabled:opacity-40">
      <Icon aria-hidden className="size-4" />
    </button>
  )
}

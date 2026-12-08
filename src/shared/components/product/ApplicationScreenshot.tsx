import React, { useState } from 'react'
import { ImageOff } from 'lucide-react'
import type { Screenshot } from '../../data/screenshots'
import { cn } from '../../utils/cn'

/**
 * A real MLAYA application screenshot, filling its container at its native
 * aspect ratio. Shows a quiet skeleton while loading, an honest message if the
 * file fails, and a "Screenshot pending" state when none exists. `masks` cover
 * personal data with a neutral block.
 */
export function ApplicationScreenshot({
  screenshot,
  priority,
  className,
}: {
  screenshot?: Screenshot | null
  priority?: boolean
  className?: string
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  if (!screenshot) {
    return (
      <div className={cn('flex size-full flex-col items-center justify-center gap-2 bg-sage-soft p-6 text-center', className)}>
        <ImageOff aria-hidden className="size-6 text-muted" />
        <p className="text-caption text-muted">Screenshot pending</p>
      </div>
    )
  }

  return (
    <div className={cn('relative size-full bg-[#eef1f5]', className)}>
      {status === 'loading' && <span aria-hidden className="absolute inset-0 animate-pulse bg-stone/60" />}
      {status === 'error' ? (
        <div role="img" aria-label={screenshot.alt} className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageOff aria-hidden className="size-6 text-muted" />
          <p className="text-caption text-muted">Screenshot couldn’t load</p>
        </div>
      ) : (
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          // @ts-expect-error fetchpriority is valid HTML, not yet in React 18 types
          fetchpriority={priority ? 'high' : undefined}
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn('size-full object-cover transition-opacity duration-200', status === 'loaded' ? 'opacity-100' : 'opacity-0')}
        />
      )}
      {status === 'loaded' &&
        screenshot.masks?.map((m, i) => (
          <span
            key={i}
            className="absolute flex items-center rounded-sm bg-white pl-[1%] text-[clamp(6px,1.6cqw,11px)] font-medium text-[#8a9096]"
            style={{ left: `${m.left}%`, top: `${m.top}%`, width: `${m.width}%`, height: `${m.height}%` }}
          >
            <span className="h-[38%] w-[62%] rounded-full bg-[#e5e8ec]" aria-hidden />
          </span>
        ))}
    </div>
  )
}

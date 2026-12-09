import React from 'react'
import { cn } from '../../../shared/utils/cn'

/**
 * Fixed-proportion device frames shared by all four features.
 *
 * Exterior size depends only on the width the layout gives the frame:
 *   • laptop screen: aspect-ratio 16 / 10
 *   • smartphone:    aspect-ratio 9 / 19.5
 * Dashboard content is positioned inside a fixed box and scrolls there when it is taller,
 * so switching features can never resize or move either device.
 * Hardware details are decorative and hidden from assistive technology.
 */

export function ConceptLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-caption font-semibold uppercase tracking-[0.08em] text-sunset-text">{children}</p>
}

/** Premium ultrabook: thin bezel, centred webcam, hinge, keyboard chassis with an opening notch. */
export function LaptopMockup({ children, label, contentKey }: { children: React.ReactNode; label: string; contentKey?: string }) {
  return (
    <div className="w-full min-w-0">
      {/* Lid */}
      <div className="relative rounded-[14px] bg-[#161b18] px-[8px] pb-[8px] pt-[14px] shadow-[var(--shadow-device)] ring-1 ring-black/50">
        <span aria-hidden className="absolute left-1/2 top-[5px] size-[5px] -translate-x-1/2 rounded-full bg-[#2c3530] ring-1 ring-[#3a453f]" />
        {/* Screen: fixed 16:10 */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-surface">
          <div
            key={contentKey}
            role="region"
            aria-label={label}
            tabIndex={0}
            className="@container absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-color:var(--color-stone-strong)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
          >
            {children}
          </div>
        </div>
      </div>
      {/* Hinge + keyboard chassis (decorative). Width stays within the column: no page overflow. */}
      <div aria-hidden>
        <div className="mx-auto h-[5px] w-[96%] rounded-b-[3px] bg-gradient-to-b from-[#0e1210] to-[#3d4540]" />
        <div className="relative mx-auto h-[12px] w-full rounded-b-[16px] bg-gradient-to-b from-[#d9ddd6] via-[#c3c9c0] to-[#9aa298] shadow-[0_10px_18px_-10px_rgb(23_45_35/0.55)]">
          <span className="absolute left-1/2 top-0 h-[5px] w-[15%] -translate-x-1/2 rounded-b-[6px] bg-[#a8b0a5]" />
        </div>
      </div>
    </div>
  )
}

/** Modern smartphone: consistent bezel, radius, Dynamic Island, status bar and home indicator. */
export function SmartphoneMockup({ children, label, contentKey, className }: { children: React.ReactNode; label: string; contentKey?: string; className?: string }) {
  return (
    <div className={cn('relative mx-auto aspect-[9/19.5] w-full shrink-0 rounded-[38px] bg-[#161b18] p-[7px] shadow-[var(--shadow-device)] ring-1 ring-black/50', className)}>
      <span aria-hidden className="absolute -right-[3px] top-[22%] h-[9%] w-[3px] rounded-r bg-[#2a332e]" />
      <span aria-hidden className="absolute -left-[3px] top-[18%] h-[5%] w-[3px] rounded-l bg-[#2a332e]" />
      <span aria-hidden className="absolute -left-[3px] top-[26%] h-[7%] w-[3px] rounded-l bg-[#2a332e]" />
      <div className="relative flex size-full flex-col overflow-hidden rounded-[31px] bg-surface">
        {/* Status bar + Dynamic Island */}
        <div aria-hidden className="relative flex h-9 shrink-0 items-center justify-between bg-forest-dark px-6 text-[11px] font-semibold text-on-dark">
          <span>9:41</span>
          <span className="absolute left-1/2 top-[7px] h-[20px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-[2px] bg-on-dark/80" />
            <span className="h-2.5 w-5 rounded-[3px] border border-on-dark/80" />
          </span>
        </div>
        <div key={contentKey} role="region" aria-label={label} className="flex min-h-0 flex-1 flex-col">
          {children}
        </div>
        {/* Home indicator */}
        <div aria-hidden className="flex h-5 shrink-0 items-center justify-center bg-surface">
          <span className="h-1 w-[36%] rounded-full bg-ink/25" />
        </div>
      </div>
    </div>
  )
}

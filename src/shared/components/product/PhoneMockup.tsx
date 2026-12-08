import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Neutral Android-style handset. The screen keeps the exact aspect ratio of
 * the supplied captures (1080 × 2460) so screenshots are never cropped.
 */
export function PhoneMockup({
  children,
  className,
  screenAspect = '1080 / 2460',
}: {
  children: React.ReactNode
  className?: string
  screenAspect?: string
}) {
  return (
    <div
      className={cn(
        'relative w-full rounded-[13%/6%] bg-[#151c18] p-[3.2%] shadow-[var(--shadow-device)] ring-1 ring-black/40',
        className,
      )}
    >
      <span aria-hidden className="absolute -right-[3px] top-[20%] h-[8%] w-[3px] rounded-r bg-[#2a332e]" />
      <span aria-hidden className="absolute -right-[3px] top-[31%] h-[5%] w-[3px] rounded-r bg-[#2a332e]" />
      <div className="relative w-full overflow-hidden rounded-[11%/5%] bg-black" style={{ aspectRatio: screenAspect }}>
        {children}
      </div>
    </div>
  )
}

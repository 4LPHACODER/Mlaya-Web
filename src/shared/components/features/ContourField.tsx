import React from 'react'

/** Topographic contour lines used as a restrained map-inspired ground. Colour comes from `currentColor`. */
export function ContourField({ className = '', opacity = 0.4 }: { className?: string; opacity?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 size-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1" opacity={opacity}>
        <path d="M-10 330 C 60 310, 90 260, 150 265 S 260 310, 300 260 S 360 180, 420 190" />
        <path d="M-10 300 C 50 280, 95 230, 150 235 S 255 280, 295 230 S 355 150, 420 160" />
        <path d="M-10 270 C 45 250, 100 200, 155 205 S 250 250, 290 200 S 350 120, 420 130" />
        <path d="M-10 240 C 40 220, 105 170, 160 175 S 245 220, 285 170 S 345 90, 420 100" />
        <path d="M-10 210 C 35 190, 110 140, 165 145 S 240 190, 280 140 S 340 60, 420 70" />
        <path d="M-10 130 C 60 120, 120 80, 190 90 S 300 50, 420 30" opacity="0.6" />
        <path d="M60 40 C 100 60, 150 30, 200 50 S 280 70, 320 40" opacity="0.5" />
      </g>
    </svg>
  )
}

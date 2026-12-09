import React from 'react'
import { assets } from '../../config/assets'
import { cn } from '../../utils/cn'

/**
 * The official MLAYA logo, untouched. The supplied file is a square with
 * generous white margins, so the frame crops to the oval emblem without
 * scaling or recolouring it. `surface="light"` multiplies away the white
 * ground on ivory backgrounds; `surface="plate"` seats it on a white plate
 * for dark backgrounds; `surface="ivory"` does the same on an ivory plate (the
 * white ground multiplied to ivory, as `light` does on ivory sections) so it sits
 * more quietly on the dark homepage header (Phase 5, finding F18).
 */
export function Logo({
  className,
  surface = 'light',
  decorative,
}: {
  className?: string
  surface?: 'light' | 'plate' | 'ivory'
  decorative?: boolean
}) {
  return (
    <span
      className={cn(
        'relative block aspect-[1.92/1] overflow-hidden',
        surface === 'plate' && 'rounded-[var(--radius-control)] bg-white',
        surface === 'ivory' && 'isolate rounded-[var(--radius-control)] bg-ivory',
        className,
      )}
    >
      <picture>
        <source type="image/webp" srcSet={assets.branding.logoWebp} />
      <img
        src={assets.branding.logo}
        width={512}
        height={512}
        decoding="async"
        alt={decorative ? '' : 'MLAYA'}
        className={cn('absolute inset-0 size-full object-cover object-[50%_39%]', surface !== 'plate' && 'mix-blend-multiply')}
        draggable={false}
      />
      </picture>
    </span>
  )
}

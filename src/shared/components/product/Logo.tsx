import React from 'react'
import { assets } from '../../config/assets'
import { cn } from '../../utils/cn'

/**
 * The official MLAYA logo, untouched. The supplied file is a square with
 * generous white margins, so the frame crops to the oval emblem without
 * scaling or recolouring it. `surface="light"` multiplies away the white
 * ground on ivory backgrounds; `surface="plate"` seats it on an ivory plate
 * for dark backgrounds.
 */
export function Logo({
  className,
  surface = 'light',
  decorative,
}: {
  className?: string
  surface?: 'light' | 'plate'
  decorative?: boolean
}) {
  return (
    <span
      className={cn(
        'relative block aspect-[1.92/1] overflow-hidden',
        surface === 'plate' && 'rounded-[var(--radius-control)] bg-white',
        className,
      )}
    >
      <img
        src={assets.branding.logo}
        alt={decorative ? '' : 'MLAYA'}
        className={cn('absolute inset-0 size-full object-cover object-[50%_39%]', surface === 'light' && 'mix-blend-multiply')}
        draggable={false}
      />
    </span>
  )
}

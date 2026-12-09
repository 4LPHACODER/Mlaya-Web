import React from 'react'
import { ArrowRight } from 'lucide-react'
import { AndroidIcon } from '../../../shared/components/ui/AndroidIcon'
import { Button } from '../../../shared/components/ui/Button'
import { heroCopy } from './heroContent'

/**
 * Primary download (Android) and secondary features link. Destinations are unchanged.
 * Labels may wrap (`wrap`) so enlarged text never overflows a phone.
 */
export function HeroActions() {
  const { primaryCta, secondaryCta } = heroCopy
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      <Button to={primaryCta.to} size="lg" variant="inverse" elevated wrap iconLeft={<AndroidIcon className="size-5 text-forest" />} className="sm:px-7">
        {primaryCta.label}
      </Button>
      <Button
        to={secondaryCta.to}
        size="lg"
        variant="inverse-outline"
        elevated
        wrap
        iconRight={<ArrowRight aria-hidden className="size-4 transition-transform duration-150 ease-[var(--ease-out-strong)] group-hover:translate-x-0.5" />}
        className="sm:px-7"
      >
        {secondaryCta.label}
      </Button>
    </div>
  )
}

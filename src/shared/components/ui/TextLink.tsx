import React from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/** Inline or standalone text link. `arrow` adds a trailing arrow that nudges on hover. */
export function TextLink({
  to,
  children,
  arrow,
  tone = 'default',
  className,
}: {
  to: string
  children: React.ReactNode
  arrow?: boolean
  tone?: 'default' | 'inverse'
  className?: string
}) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-1.5 font-semibold underline-offset-4 decoration-1 hover:underline',
        tone === 'default' ? 'text-forest' : 'text-sand',
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-150 ease-[var(--ease-out-strong)] group-hover:translate-x-0.5"
        />
      )}
    </Link>
  )
}

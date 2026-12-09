import React from 'react'
import { Loader2 } from 'lucide-react'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * The one button for the whole site. Variants:
 *  primary   — forest fill; the single main action in a region
 *  secondary — sand fill; tourism-flavoured supporting action
 *  outline   — bordered; secondary action beside a primary
 *  ghost     — text-weight action in dense UI
 *  inverse   — ivory fill for use on forest-dark sections
 *  inverse-outline — bordered, for use on forest-dark sections
 * Pass `to` to render a navigating link; otherwise a <button>.
 * `elevated` (opt-in) adds a 1px hover lift, a soft shadow and press-scale
 * feedback; it also makes the button a `group` so icons can react to hover.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse' | 'inverse-outline'
export type ButtonSize = 'sm' | 'md' | 'lg'

type CommonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  fullWidth?: boolean
  elevated?: boolean
  /**
   * Opt-in: the label may wrap and the height becomes a minimum. Identical on one line; when the
   * reader enlarges text (200%) the label wraps inside the button instead of overflowing a phone.
   */
  wrap?: boolean
  className?: string
  children: React.ReactNode
}

type ButtonAsButton = CommonProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { to?: undefined }
type ButtonAsLink = CommonProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & { to: string }

export type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', loading, iconLeft, iconRight, fullWidth, elevated, wrap, className, children, ...rest } = props
  const classes = cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-button)] font-sans font-semibold select-none',
    // Windows High Contrast / forced colours drops backgrounds: keep every button's shape visible.
    'forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[var(--ease-out-strong)]',
    // Focus colour follows --focus-ring-color (set by `focus-scope-dark` on dark sections), else the default focus token.
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring-color,var(--color-focus))]',
    elevated
      ? 'group hover:-translate-y-px hover:shadow-[var(--shadow-lift)] active:translate-y-0 active:scale-[0.98] active:duration-100 motion-reduce:hover:translate-y-0'
      : 'active:translate-y-px',
    sizes[size],
    wrap && cn('h-auto whitespace-normal py-1 text-center', minHeights[size]),
    variants[variant],
    fullWidth && 'w-full',
    'aria-disabled:pointer-events-none aria-disabled:bg-disabled-soft aria-disabled:text-muted aria-disabled:border-stone aria-disabled:shadow-none',
    className,
  )
  const content = (
    <>
      {loading ? <Loader2 aria-hidden className="size-4 animate-spin" /> : iconLeft}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  )

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...anchor } = rest as ButtonAsLink
    return (
      <Link to={to} className={classes} {...anchor}>
        {content}
      </Link>
    )
  }
  const { disabled, type = 'button', ...button } = rest as ButtonAsButton
  return (
    <button
      type={type}
      className={classes}
      aria-disabled={disabled || loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled}
      {...button}
    >
      {content}
    </button>
  )
}

const minHeights: Record<ButtonSize, string> = { sm: 'min-h-10', md: 'min-h-11', lg: 'min-h-13' }

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-3.5 text-small',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-13 px-6 text-base',
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-forest text-surface hover:bg-forest-hover active:bg-forest-dark shadow-[var(--shadow-raise)]',
  secondary: 'bg-sand text-forest-ink hover:bg-[#cf964a] active:bg-[#c48b40]',
  outline: 'border border-stone-strong bg-surface text-forest hover:border-forest hover:bg-sage-soft/50 active:bg-sage-soft',
  ghost: 'text-forest hover:bg-sage-soft/60 active:bg-sage-soft px-3',
  inverse: 'bg-ivory text-forest-dark hover:bg-white active:bg-sand-soft',
  'inverse-outline': 'border border-on-dark-line text-on-dark hover:border-on-dark-muted hover:bg-white/5 active:bg-white/10',
}

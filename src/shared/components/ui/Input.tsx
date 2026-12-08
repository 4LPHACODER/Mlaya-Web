import React, { useId } from 'react'
import { cn } from '../../utils/cn'

/** Labelled text field with hint and error text wired via aria-describedby. */
export function TextField({
  label,
  hint,
  error,
  className,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-small font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-11 rounded-[var(--radius-control)] border bg-surface px-3.5 text-body text-ink placeholder:text-muted/70',
          'transition-[border-color,box-shadow] duration-150',
          'focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20',
          'disabled:cursor-not-allowed disabled:bg-disabled-soft disabled:text-muted',
          error ? 'border-error' : 'border-stone-strong hover:border-muted',
        )}
        {...input}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-caption font-normal text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-caption text-error">
          {error}
        </p>
      )}
    </div>
  )
}

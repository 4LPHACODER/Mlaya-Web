import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Full-screen modal viewer. Traps focus, closes on Escape or backdrop click,
 * restores focus to the opener, ←/→ move between items, page scroll locked.
 */
export type LightboxItem = { id: string; title: string; description?: string; render: () => React.ReactNode }

export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  label = 'Image viewer',
}: {
  items: LightboxItem[]
  index: number | null
  onIndexChange: (i: number) => void
  onClose: () => void
  label?: string
}) {
  const open = index !== null
  const dialogRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus())
    return () => {
      document.body.style.overflow = prev
      returnFocus.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && items.length > 1) onIndexChange(((index ?? 0) + 1) % items.length)
      else if (e.key === 'ArrowLeft' && items.length > 1) onIndexChange(((index ?? 0) - 1 + items.length) % items.length)
      else if (e.key === 'Tab' && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])'))
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onClose, onIndexChange])

  const item = index !== null ? items[index] : null

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${label}: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex flex-col bg-forest-ink/95 text-on-dark"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="min-w-0 truncate text-small">
              <span className="font-semibold">{item.title}</span>
              {items.length > 1 && (
                <span className="ml-2 text-on-dark-muted">
                  {index! + 1} / {items.length}
                </span>
              )}
            </p>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              aria-label="Close viewer"
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] transition-colors duration-150 hover:bg-white/10"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <motion.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex h-full max-h-full w-full items-center justify-center"
            >
              {item.render()}
            </motion.div>
            {items.length > 1 && (
              <>
                <NavButton dir="prev" onClick={() => onIndexChange((index! - 1 + items.length) % items.length)} />
                <NavButton dir="next" onClick={() => onIndexChange((index! + 1) % items.length)} />
              </>
            )}
          </div>
          {item.description && <p className="mx-auto max-w-2xl shrink-0 px-6 pb-6 text-center text-small text-on-dark-muted">{item.description}</p>}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function NavButton({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous' : 'Next'}
      className={`absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 hover:bg-white/20 ${dir === 'prev' ? 'left-2 sm:left-5' : 'right-2 sm:right-5'}`}
    >
      <Icon aria-hidden className="size-6" />
    </button>
  )
}

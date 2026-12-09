import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { Link, useRouter } from '../../router/Router'
import { primaryNav, isActive } from '../../config/navigation'
import { siteConfig } from '../../config/site'
import { Logo } from '../product/Logo'
import { AndroidIcon } from '../ui/AndroidIcon'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

/**
 * Full-height mobile menu as a modal dialog: locks page scroll, traps focus,
 * closes on Escape, on backdrop tap and on any navigation.
 */
export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { path } = useRouter()
  const panelRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [expanded, setExpanded] = useState<string | null>(null)
  const lastPath = useRef(path)

  // Close when the route changes.
  useEffect(() => {
    if (open && lastPath.current !== path) onClose()
    lastPath.current = path
  }, [path, open, onClose])

  // Scroll lock, Escape, focus trap.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const group = primaryNav.find((i) => i.kind === 'group' && isActive(i, path))
    setExpanded(group?.label ?? null)
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus())

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ).filter((n) => n.offsetParent !== null)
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
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            aria-hidden
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-forest-ink/40"
          />
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-stone px-4 sm:px-6">
              <Link to="/" aria-label="MLAYA home">
                <Logo decorative className="w-24" />
              </Link>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] text-forest-dark transition-colors duration-150 hover:bg-sage-soft/60"
              >
                <X aria-hidden className="size-6" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
              <ul className="flex flex-col">
                {primaryNav.map((item) => {
                  const active = isActive(item, path)
                  if (item.kind === 'link') {
                    return (
                      <li key={item.label} className="border-b border-stone/70">
                        <Link
                          to={item.href}
                          className={cn(
                            'flex min-h-14 items-center font-display text-lg font-semibold',
                            active ? 'text-forest' : 'text-ink',
                          )}
                        >
                          {active && <span aria-hidden className="mr-3 h-5 w-0.5 rounded-full bg-sunset" />}
                          {item.label}
                        </Link>
                      </li>
                    )
                  }
                  const isOpen = expanded === item.label
                  const panelId = `mnav-${item.label.replace(/\s/g, '-').toLowerCase()}`
                  return (
                    <li key={item.label} className="border-b border-stone/70">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className={cn(
                          'flex min-h-14 w-full items-center justify-between text-left font-display text-lg font-semibold',
                          active ? 'text-forest' : 'text-ink',
                        )}
                      >
                        <span className="flex items-center">
                          {active && <span aria-hidden className="mr-3 h-5 w-0.5 rounded-full bg-sunset" />}
                          {item.label}
                        </span>
                        <ChevronDown
                          aria-hidden
                          className={cn('size-5 text-muted transition-transform duration-200', isOpen && 'rotate-180')}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
                            className="overflow-hidden"
                          >
                            {[{ label: item.label === 'User Manual' ? 'Manual overview' : 'Support overview', href: item.href }, ...item.items].map(
                              (sub) => (
                                <li key={sub.href}>
                                  <Link
                                    to={sub.href}
                                    className={cn(
                                      'flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-[0.9375rem]',
                                      path === sub.href ? 'bg-ivory font-semibold text-forest-dark' : 'text-muted hover:text-ink',
                                    )}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ),
                            )}
                            <li aria-hidden className="h-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-stone bg-ivory px-4 py-4 sm:px-6">
              <Button to="/download" fullWidth size="lg" iconLeft={<AndroidIcon className="size-5" />}>
                Download for Android
              </Button>
              <p className="mt-3 text-center text-caption text-muted">{siteConfig.tagline}</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

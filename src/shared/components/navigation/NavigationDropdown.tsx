import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Link, useRouter } from '../../router/Router'
import type { NavLink } from '../../config/navigation'
import { cn } from '../../utils/cn'

/**
 * Disclosure-style dropdown for the desktop header. Opens on click, Enter,
 * Space or ArrowDown, and on hover for pointer users. Escape closes and returns
 * focus to the trigger; Arrow keys move between items; outside click closes.
 */
export function NavigationDropdown({
  label,
  items,
  active,
  overview,
}: {
  label: string
  items: NavLink[]
  active: boolean
  overview: NavLink
}) {
  const [open, setOpen] = useState(false)
  const { path } = useRouter()
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef<number>()
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  useEffect(() => setOpen(false), [path])

  const focusItem = (dir: 1 | -1 | 'first') => {
    const links = Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>('[data-menu-item]') ?? [])
    if (!links.length) return
    const i = links.indexOf(document.activeElement as HTMLAnchorElement)
    const next = dir === 'first' ? 0 : (i + dir + links.length) % links.length
    links[next]?.focus()
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(hoverTimer.current)
        setOpen(true)
      }}
      onMouseLeave={() => {
        hoverTimer.current = window.setTimeout(() => setOpen(false), 120)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          triggerRef.current?.focus()
        } else if (e.key === 'ArrowDown') {
          e.preventDefault()
          if (!open) setOpen(true)
          requestAnimationFrame(() => focusItem(open ? 1 : 'first'))
        } else if (e.key === 'ArrowUp' && open) {
          e.preventDefault()
          focusItem(-1)
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'relative inline-flex h-11 items-center gap-1 rounded-[var(--radius-control)] px-3 text-[0.9375rem] font-medium',
          'transition-colors duration-150 hover:bg-sage-soft/60 hover:text-forest-dark',
          active ? 'text-forest-dark' : 'text-muted',
          // Dark header tone (homepage hero): set by <header data-tone="dark" class="group/header">
          'group-data-[tone=dark]/header:hover:bg-white/5 group-data-[tone=dark]/header:hover:text-on-dark',
          active ? 'group-data-[tone=dark]/header:text-on-dark' : 'group-data-[tone=dark]/header:text-on-dark-muted',
        )}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn('size-4 transition-transform duration-200 ease-[var(--ease-out-strong)]', open && 'rotate-180')}
        />
        {active && <ActiveBar />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: reduce ? 0 : -4, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'top left' }}
            className="absolute left-0 top-full z-50 pt-2"
          >
            <div className="w-80 rounded-[var(--radius-card)] border border-stone bg-surface p-2 shadow-[var(--shadow-float)]">
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      data-menu-item
                      className={cn(
                        'block rounded-[var(--radius-control)] px-3 py-2.5 transition-colors duration-150 hover:bg-ivory focus-visible:bg-ivory',
                        path === item.href && 'bg-ivory',
                      )}
                    >
                      <span className="block text-small font-semibold text-ink">{item.label}</span>
                      {item.description && <span className="block text-caption font-normal text-muted">{item.description}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-1 border-t border-stone px-3 pb-1 pt-2.5">
                <Link to={overview.href} data-menu-item className="text-caption font-semibold text-forest hover:underline">
                  {overview.label} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * Where the last active bar was on screen. Every route remounts the page (and so the header),
 * which leaves Framer's layoutId nothing to animate from; this module-level record lets the next
 * bar FLIP in from the previous one instead.
 */
let lastBar: { left: number; width: number; top: number } | null = null

/**
 * Active-page indicator under a primary nav item: sunset on the light header, sand on the dark
 * homepage header. Slides and resizes from the previously active item (transform only, 300 ms);
 * with reduced motion it only fades in.
 */
export function ActiveBar() {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => {
      const r = el.getBoundingClientRect()
      return { left: r.left, width: r.width, top: r.top }
    }
    const now = read()
    const prev = lastBar
    lastBar = now
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Animate only between items of the same nav row (the header may have been compacted or resized).
    if (prev && now.width > 0 && Math.abs(prev.left - now.left) > 1 && Math.abs(prev.top - now.top) < 24) {
      // Web Animations API: native, so no extra bundle cost for a one-off transition.
      const anim = reduce
        ? el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 })
        : el.animate(
            [{ transform: `translateX(${prev.left - now.left}px) scaleX(${prev.width / now.width})` }, { transform: 'none' }],
            { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
          )
      return () => {
        lastBar = read()
        anim.cancel()
      }
    }
    return () => {
      lastBar = read()
    }
  }, [])
  return (
    <span
      ref={ref}
      aria-hidden
      data-active-bar
      className="absolute inset-x-3 -bottom-[3px] h-0.5 origin-left rounded-full bg-sunset group-data-[tone=dark]/header:bg-sand"
    />
  )
}

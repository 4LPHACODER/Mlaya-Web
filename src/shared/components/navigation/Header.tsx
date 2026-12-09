import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { Link, useRouter } from '../../router/Router'
import { primaryNav, isActive } from '../../config/navigation'
import { Logo } from '../product/Logo'
import { AndroidIcon } from '../ui/AndroidIcon'
import { Button } from '../ui/Button'
import { NavigationDropdown, ActiveBar } from './NavigationDropdown'
import { MobileNavigation } from './MobileNavigation'
import { cn } from '../../utils/cn'

/**
 * Global sticky header. Compacts from 80px to 64px once the page scrolls. The compaction never
 * moves the page: a sticky slot of constant height holds the place in the flow, and the header
 * sits at its top, so the 16px it gives up simply shows the content scrolling beneath (Phase 5,
 * finding F20: it used to shift content and trigger scroll anchoring).
 * On the homepage it takes a dark tone while the dark hero is beneath it (same height, so no
 * layout shift); every other page, and the homepage below the hero, keeps the light tone.
 */
const HERO_SELECTOR = 'section[aria-labelledby="hero-title"]'

export function Header() {
  const { path } = useRouter()
  const [compact, setCompact] = useState(false)
  const [onDark, setOnDark] = useState(() => path === '/')
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('header[data-site-header]')
    const onScroll = () => {
      setCompact(window.scrollY > 12)
      if (path !== '/') return setOnDark(false)
      const hero = document.querySelector(HERO_SELECTOR)
      // Dark while the hero still extends below the header's bottom edge.
      setOnDark(!!hero && hero.getBoundingClientRect().bottom > (header?.offsetHeight ?? 64))
    }
    onScroll()
    const raf = requestAnimationFrame(onScroll) // the hero mounts in the same commit; re-check after layout
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [path])

  return (
    <>
    <div data-header-slot className="pointer-events-none sticky top-0 z-40 h-[calc(4rem+1px)] lg:h-[calc(5rem+1px)]">
    <header
      data-site-header
      data-tone={onDark ? 'dark' : 'light'}
      className={cn(
        'group/header pointer-events-auto absolute inset-x-0 top-0 border-b backdrop-blur-sm',
        'transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)]',
        onDark
          ? 'focus-scope-dark border-on-dark-line/50 bg-forest-night/95'
          : cn('bg-surface/95', compact ? 'border-stone shadow-[0_1px_0_rgb(32_40_32/0.03)]' : 'border-stone/70'),
      )}
    >
      <div
        className={cn(
          'container-site flex items-center justify-between gap-4 lg:gap-6 transition-[height] duration-200 ease-[var(--ease-out-strong)]',
          compact ? 'h-16' : 'h-16 lg:h-20',
        )}
      >
        <Link to="/" aria-label="MLAYA home" className="shrink-0 rounded-[var(--radius-control)]">
          <Logo
            decorative
            surface={onDark ? 'ivory' : 'light'}
            // Constant layout width; compaction scales the logo (transform) so the nav never moves.
            className={cn(
              // px, not rem: the logo is artwork and need not grow with the reader's text size (200% text at 320px).
              'w-[96px] origin-left transition-transform duration-200 ease-[var(--ease-out-strong)] lg:w-[112px]',
              compact && 'lg:scale-[0.857]',
              onDark && 'p-0.5',
            )}
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(item, path)
              return (
                <li key={item.label}>
                  {item.kind === 'link' ? (
                    <Link
                      to={item.href}
                      className={cn(
                        'relative inline-flex h-11 items-center rounded-[var(--radius-control)] px-3 text-[0.9375rem] font-medium',
                        'transition-colors duration-150',
                        onDark
                          ? cn('hover:bg-white/5 hover:text-on-dark', active ? 'text-on-dark' : 'text-on-dark-muted')
                          : cn('hover:bg-sage-soft/60 hover:text-forest-dark', active ? 'text-forest-dark' : 'text-muted'),
                      )}
                    >
                      {item.label}
                      {active && <ActiveBar />}
                    </Link>
                  ) : (
                    <NavigationDropdown
                      label={item.label}
                      items={item.items}
                      active={active}
                      overview={{ label: item.label === 'User Manual' ? 'Manual overview' : 'Support overview', href: item.href }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            to="/download"
            size="sm"
            variant={onDark ? 'inverse' : 'primary'}
            iconLeft={<AndroidIcon className={cn('size-4', onDark && 'text-forest')} />}
            // 44px on touch screens (tablets show it from 640px); 40px for mouse users, as before.
            className="hidden pointer-coarse:h-11 sm:inline-flex"
          >
            Download App
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className={cn(
              'inline-flex size-[44px] items-center justify-center rounded-[var(--radius-control)] transition-colors duration-150 lg:hidden',
              onDark ? 'text-on-dark hover:bg-white/5' : 'text-forest-dark hover:bg-sage-soft/60',
            )}
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>
    </header>
    </div>
    {/* Rendered outside the header: its backdrop-filter would otherwise contain the fixed overlay. */}
    <MobileNavigation open={menuOpen} onClose={closeMenu} />
    </>
  )
}

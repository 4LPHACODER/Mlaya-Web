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

/** Global sticky header. Compacts from 80px to 64px once the page scrolls. */
export function Header() {
  const { path } = useRouter()
  const [compact, setCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-surface/95 backdrop-blur-sm',
        'transition-[border-color,box-shadow] duration-200',
        compact ? 'border-stone shadow-[0_1px_0_rgb(32_40_32/0.03)]' : 'border-stone/70',
      )}
    >
      <div
        className={cn(
          'container-site flex items-center justify-between gap-6 transition-[height] duration-200 ease-[var(--ease-out-strong)]',
          compact ? 'h-16' : 'h-16 lg:h-20',
        )}
      >
        <Link to="/" aria-label="MLAYA home" className="shrink-0 rounded-[var(--radius-control)]">
          <Logo decorative className={cn('transition-[width] duration-200', compact ? 'w-24' : 'w-24 lg:w-28')} />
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
                        'transition-colors duration-150 hover:bg-sage-soft/60 hover:text-forest-dark',
                        active ? 'text-forest-dark' : 'text-muted',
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
          <Button to="/download" size="sm" iconLeft={<AndroidIcon className="size-4" />} className="hidden sm:inline-flex">
            Download App
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] text-forest-dark transition-colors duration-150 hover:bg-sage-soft/60 lg:hidden"
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>
    </header>
    {/* Rendered outside the header: its backdrop-filter would otherwise contain the fixed overlay. */}
    <MobileNavigation open={menuOpen} onClose={closeMenu} />
    </>
  )
}

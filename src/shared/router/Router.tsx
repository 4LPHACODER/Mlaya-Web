import React, { createContext, useContext } from 'react'

/**
 * A tiny in-memory router. The MLAYA prototype owns the current path and
 * provides it here; every `Link` reads it to navigate and to mark itself
 * active. Opened alone, a frame gets the default (path "/", no-op navigate),
 * so links still render as real anchors with real hrefs.
 *
 * When the site moves to a deployed build, swap this provider for
 * react-router-dom's BrowserRouter — `Link` keeps the same props.
 */
type RouterValue = {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

export function RouterProvider({ value, children }: { value: RouterValue; children: React.ReactNode }) {
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { path, navigate } = useRouter()
  const external = /^https?:|^mailto:/.test(to)
  // A same-page "#anchor" link keeps native behaviour; a "/route#anchor" link goes through navigate.
  if (to.startsWith('#')) {
    return (
      <a href={to} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <a
      href={to}
      aria-current={!external && path === to ? 'page' : undefined}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      onClick={(e) => {
        onClick?.(e)
        if (external || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

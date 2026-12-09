import React, { Suspense, lazy, startTransition, useCallback, useEffect, useMemo, useState, type ComponentType } from 'react'
import { RouterProvider } from '../shared/router/Router'

// The homepage is in the main bundle (it is the landing page and its LCP must not wait for a second
// request). Every other page is its own chunk, loaded when a visitor shows intent to open it
// (hover, focus, touch) or when the browser is idle, and otherwise on navigation (ENHANCING_UI&UX Phase 7).
import Home from '../mEGAy9iVHeaQqg6f48jaNo.frame'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function page<P = any>(load: () => Promise<{ default: ComponentType<P> }>) {
  let pending: Promise<{ default: ComponentType<P> }> | undefined
  const preload = () => (pending ??= load())
  return Object.assign(lazy(preload), { preload })
}

const Features = page(() => import('../qKB8fuVzsgN4fotJqNWeeT.frame'))
const WeatherIntelligence = page(() => import('../v1aN71DcqHYr3Qt6dfp1HX.frame'))
const DestinationDiscovery = page(() => import('../g1aE7jHMxWkvoN7y7bA5eY.frame'))
const ArrivalPrediction = page(() => import('../jdTzHrZVAuiaSNByGvCMHB.frame'))
const OfflineFeature = page(() => import('../cFWYG1J5xvxgDqybLxsf6H.frame'))
const NotificationsSettings = page(() => import('../iEbeT5A7VDVnj7vHqc4GBk.frame'))
const Technology = page(() => import('../aP1yYPQPTq67hLGpaxgbX9.frame'))
const Download = page(() => import('../uCccjPTjH8pd8FrqfW6A72.frame'))
const UserManual = page(() => import('../wGaaNdz6gfKEcB7tdkfgVy.frame'))
const HelpCenter = page(() => import('../qKgpFQhu9QfvyTvUmoCtH4.frame'))
const About = page(() => import('../uK6h8RLHpdeGDTVz78J3Rw.frame'))
const Updates = page(() => import('../eSGh4z8r1iQXZxaqoU4J7W.frame'))
const Contact = page(() => import('../pEmJuY2nQX81BCbQAa1jm2.frame'))
const Legal = page(() => import('../qMCqDCdNeBhKbeZgRH1Mbh.frame'))
const NotFound = page(() => import('../ex6jcXimUFGXLir5aXZdqG.frame'))

/** Path prefix → page chunk, most specific first (for preloading; `renderRoute` decides what renders). */
const chunks: [string, { preload: () => unknown }][] = [
  ['/features/weather', WeatherIntelligence],
  ['/features/destinations', DestinationDiscovery],
  ['/features/arrival-prediction', ArrivalPrediction],
  ['/features/offline', OfflineFeature],
  ['/features/notifications-settings', NotificationsSettings],
  ['/features/technology', Technology],
  ['/features', Features],
  ['/download', Download],
  ['/docs', UserManual],
  ['/help', HelpCenter],
  ['/about', About],
  ['/updates', Updates],
  ['/contact', Contact],
  ['/privacy', Legal],
  ['/terms', Legal],
  ['/accessibility', Legal],
  ['/sitemap', Legal],
]

function preloadPath(path: string) {
  if (path === '/') return
  const hit = chunks.find(([prefix]) => path === prefix || path.startsWith(prefix + '/'))
  ;(hit ? hit[1] : NotFound).preload()
}

/** Preload a page's chunk as soon as a visitor points at, focuses or touches a link to it. */
function usePreloadOnIntent() {
  useEffect(() => {
    const onIntent = (event: Event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== window.location.origin) return
      preloadPath(anchor.pathname)
    }
    const opts = { passive: true, capture: true }
    for (const type of ['pointerover', 'focusin', 'touchstart']) document.addEventListener(type, onIntent, opts)
    // Then, once the page has settled, the rest, unless the visitor asked to save data or is on a slow link.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    const frugal = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? '')
    const idle = (fn: () => void) => ('requestIdleCallback' in window ? window.requestIdleCallback(fn, { timeout: 8000 }) : window.setTimeout(fn, 3000))
    let timer = 0
    const afterLoad = () => {
      // 6 s: after the homepage entrance and the hero's frame-rate check (useFrameBudget samples from
      // 1.9 s, up to ~4.5 s on slow devices), so preloading never competes with either.
      timer = window.setTimeout(() => idle(() => chunks.forEach(([, c]) => c.preload())), 6000)
    }
    if (!frugal) {
      if (document.readyState === 'complete') afterLoad()
      else window.addEventListener('load', afterLoad, { once: true })
    }
    return () => {
      for (const type of ['pointerover', 'focusin', 'touchstart']) document.removeEventListener(type, onIntent, opts)
      window.removeEventListener('load', afterLoad)
      window.clearTimeout(timer)
    }
  }, [])
}

/** Shown only on a first visit straight to a page whose chunk is still downloading. */
function PageLoading() {
  return <div aria-busy="true" aria-label="Loading page" className="min-h-screen bg-surface" />
}

/**
 * Scrolls to the top, or to the section the address names, once the page has rendered. It sits inside
 * the Suspense boundary, so it waits for a page chunk instead of scrolling an empty fallback.
 */
function ScrollToLocation({ location }: { location: { path: string; hash: string } }) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const section = location.hash && document.getElementById(location.hash)
      if (section) section.scrollIntoView({ block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location])
  return null
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const folders = [
  { id: 'marketing', name: 'Marketing', frames: ['mEGAy9iVHeaQqg6f48jaNo', 'uCccjPTjH8pd8FrqfW6A72'] },
  {
    id: 'features',
    name: 'Features',
    frames: [
      'qKB8fuVzsgN4fotJqNWeeT',
      'v1aN71DcqHYr3Qt6dfp1HX',
      'g1aE7jHMxWkvoN7y7bA5eY',
      'jdTzHrZVAuiaSNByGvCMHB',
      'cFWYG1J5xvxgDqybLxsf6H',
      'iEbeT5A7VDVnj7vHqc4GBk',
      'aP1yYPQPTq67hLGpaxgbX9',
    ],
  },
  { id: 'docs-support', name: 'Docs & Support', frames: ['wGaaNdz6gfKEcB7tdkfgVy', 'qKgpFQhu9QfvyTvUmoCtH4', 'pEmJuY2nQX81BCbQAa1jm2'] },
  {
    id: 'company',
    name: 'Company & Legal',
    frames: ['uK6h8RLHpdeGDTVz78J3Rw', 'eSGh4z8r1iQXZxaqoU4J7W', 'qMCqDCdNeBhKbeZgRH1Mbh', 'ex6jcXimUFGXLir5aXZdqG'],
  },
]

type Props = { start?: string }

/** Where the prototype opens when the canvas starts it on a frame. */
const FRAME_START_PATH: Record<string, string> = {
  mEGAy9iVHeaQqg6f48jaNo: '/',
  qKB8fuVzsgN4fotJqNWeeT: '/features',
  v1aN71DcqHYr3Qt6dfp1HX: '/features/weather',
  g1aE7jHMxWkvoN7y7bA5eY: '/features/destinations',
  jdTzHrZVAuiaSNByGvCMHB: '/features/arrival-prediction',
  cFWYG1J5xvxgDqybLxsf6H: '/features/offline',
  iEbeT5A7VDVnj7vHqc4GBk: '/features/notifications-settings',
  aP1yYPQPTq67hLGpaxgbX9: '/features/technology',
  uCccjPTjH8pd8FrqfW6A72: '/download',
  wGaaNdz6gfKEcB7tdkfgVy: '/docs',
  qKgpFQhu9QfvyTvUmoCtH4: '/help',
  uK6h8RLHpdeGDTVz78J3Rw: '/about',
  eSGh4z8r1iQXZxaqoU4J7W: '/updates',
  pEmJuY2nQX81BCbQAa1jm2: '/contact',
  qMCqDCdNeBhKbeZgRH1Mbh: '/privacy',
  ex6jcXimUFGXLir5aXZdqG: '/not-a-real-page',
}

export default function MlayaWebsite({ start }: Props) {
  const canvasPath = /^\/(?:frames|prototypes)\//.test(window.location.pathname)
  const address = () => ({
    path: window.location.pathname,
    hash: window.location.hash.slice(1),
  })
  const [location, setLocation] = useState(() => canvasPath || start
    ? { path: (start && FRAME_START_PATH[start]) || '/', hash: '' }
    : address())

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin)
    if (!canvasPath && url.href !== window.location.href) {
      window.history.pushState(null, '', url.pathname + url.search + url.hash)
    }
    // A transition: the current page stays on screen (no blank flash) until the next one's chunk is ready.
    startTransition(() => setLocation({ path: url.pathname, hash: url.hash.slice(1) }))
  }, [canvasPath])

  useEffect(() => {
    if (canvasPath) return
    const sync = () => startTransition(() => setLocation(address()))
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [canvasPath])

  usePreloadOnIntent()

  const { path } = location
  const router = useMemo(() => ({ path, navigate }), [path, navigate])
  return (
    <RouterProvider value={router}>
      <Suspense fallback={<PageLoading />}>
        {renderRoute(path)}
        <ScrollToLocation location={location} />
      </Suspense>
    </RouterProvider>
  )
}

/** Route table → screen. Every path in shared/config/routes.ts resolves here; anything else is the 404. */
function renderRoute(path: string) {
  switch (path) {
    case '/':
      return <Home />
    case '/features':
      return <Features />
    case '/features/weather':
      return <WeatherIntelligence page="overview" />
    case '/features/weather/radar':
      return <WeatherIntelligence page="radar" />
    case '/features/weather/wind':
      return <WeatherIntelligence page="wind" />
    case '/features/weather/waves':
      return <WeatherIntelligence page="waves" />
    case '/features/weather/cloud-cover':
      return <WeatherIntelligence page="cloud" />
    case '/features/destinations':
      return <DestinationDiscovery />
    case '/features/arrival-prediction':
      return <ArrivalPrediction />
    case '/features/offline':
      return <OfflineFeature />
    case '/features/notifications-settings':
      return <NotificationsSettings />
    case '/features/technology':
      return <Technology />
    case '/download':
      return <Download page="download" />
    case '/download/installation':
    case '/download/requirements':
    case '/download/releases':
    case '/download/verification':
      return <Download page={path.split('/')[2]} />
    case '/docs':
      return <UserManual page="overview" />
    case '/docs/getting-started':
    case '/docs/account-access':
    case '/docs/permissions':
    case '/docs/tourist-guide':
    case '/docs/weather':
    case '/docs/destinations':
    case '/docs/resort-owner-guide':
    case '/docs/arrival-prediction':
    case '/docs/offline-access':
    case '/docs/notifications':
    case '/docs/settings':
    case '/docs/manual':
      return <UserManual page={path.split('/')[2]} />
    case '/help':
      return <HelpCenter page="help" />
    case '/help/faq':
    case '/help/troubleshooting':
    case '/help/download':
    case '/help/account':
    case '/help/weather':
    case '/help/offline':
      return <HelpCenter page={path.split('/')[2]} />
    case '/about':
      return <About page="about" />
    case '/about/project':
    case '/about/team':
    case '/about/research':
      return <About page={path.split('/')[2]} />
    case '/updates':
      return <Updates page="updates" />
    case '/updates/announcements':
    case '/updates/changelog':
      return <Updates page={path.split('/')[2]} />
    case '/contact':
      return <Contact page="contact" />
    case '/contact/feedback':
    case '/contact/report-issue':
      return <Contact page={path.split('/')[2]} />
    case '/privacy':
    case '/terms':
    case '/accessibility':
    case '/sitemap':
      return <Legal page={path.slice(1)} />
    default:
      // Announcement detail pages: /updates/announcements/<slug>
      if (path.startsWith('/updates/announcements/')) return <Updates page="detail" slug={path.split('/')[3]} />
      return <NotFound requestedPath={path} />
  }
}

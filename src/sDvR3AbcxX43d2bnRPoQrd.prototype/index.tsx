import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { RouterProvider } from '../shared/router/Router'

import Home from '../mEGAy9iVHeaQqg6f48jaNo.frame'
import Features from '../qKB8fuVzsgN4fotJqNWeeT.frame'
import WeatherIntelligence from '../v1aN71DcqHYr3Qt6dfp1HX.frame'
import DestinationDiscovery from '../g1aE7jHMxWkvoN7y7bA5eY.frame'
import ArrivalPrediction from '../jdTzHrZVAuiaSNByGvCMHB.frame'
import OfflineFeature from '../cFWYG1J5xvxgDqybLxsf6H.frame'
import NotificationsSettings from '../iEbeT5A7VDVnj7vHqc4GBk.frame'
import Technology from '../aP1yYPQPTq67hLGpaxgbX9.frame'
import Download from '../uCccjPTjH8pd8FrqfW6A72.frame'
import UserManual from '../wGaaNdz6gfKEcB7tdkfgVy.frame'
import HelpCenter from '../qKgpFQhu9QfvyTvUmoCtH4.frame'
import About from '../uK6h8RLHpdeGDTVz78J3Rw.frame'
import Updates from '../eSGh4z8r1iQXZxaqoU4J7W.frame'
import Contact from '../pEmJuY2nQX81BCbQAa1jm2.frame'
import Legal from '../qMCqDCdNeBhKbeZgRH1Mbh.frame'
import NotFound from '../ex6jcXimUFGXLir5aXZdqG.frame'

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
    setLocation({ path: url.pathname, hash: url.hash.slice(1) })
  }, [canvasPath])

  useEffect(() => {
    if (canvasPath) return
    const sync = () => setLocation(address())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [canvasPath])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const section = location.hash && document.getElementById(location.hash)
      if (section) section.scrollIntoView({ block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location])

  const { path } = location
  const router = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterProvider value={router}>{renderRoute(path)}</RouterProvider>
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

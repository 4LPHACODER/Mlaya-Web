/**
 * Every route on the MLAYA website. Navigation, breadcrumbs and the router
 * read from this list, so a link can only point at a route that exists.
 */
export type RouteStatus = 'foundation' | 'complete' | 'pending-content'

export type RouteDef = {
  path: string
  title: string
  /** Phase in which the page is completed. */
  phase: number
  status: RouteStatus
  parent?: string
}

export const routes = [
  { path: '/', title: 'Home', phase: 2, status: 'foundation' },
  { path: '/features', title: 'Features', phase: 3, status: 'foundation' },
  { path: '/features/weather', title: 'Weather Intelligence', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/features/weather/radar', title: 'Weather Radar', phase: 3, status: 'foundation', parent: '/features/weather' },
  { path: '/features/weather/wind', title: 'Wind Forecast', phase: 3, status: 'foundation', parent: '/features/weather' },
  { path: '/features/weather/waves', title: 'Wave Forecast', phase: 3, status: 'foundation', parent: '/features/weather' },
  { path: '/features/weather/cloud-cover', title: 'Cloud Cover', phase: 3, status: 'foundation', parent: '/features/weather' },
  { path: '/features/destinations', title: 'Destination Discovery', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/features/arrival-prediction', title: 'Tourist Arrival Prediction', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/features/offline', title: 'Offline Access', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/features/notifications-settings', title: 'Notifications & Settings', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/features/technology', title: 'Technology & Research', phase: 3, status: 'foundation', parent: '/features' },
  { path: '/download', title: 'Download', phase: 4, status: 'foundation' },
  { path: '/download/installation', title: 'Installation Guide', phase: 4, status: 'foundation', parent: '/download' },
  { path: '/download/requirements', title: 'System Requirements', phase: 4, status: 'foundation', parent: '/download' },
  { path: '/download/releases', title: 'Release History', phase: 4, status: 'foundation', parent: '/download' },
  { path: '/download/verification', title: 'APK Integrity', phase: 4, status: 'foundation', parent: '/download' },
  { path: '/docs', title: 'User Manual', phase: 4, status: 'foundation' },
  { path: '/docs/getting-started', title: 'Getting Started', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/account-access', title: 'Account Access', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/permissions', title: 'Application Permissions', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/tourist-guide', title: 'Tourist Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/weather', title: 'Weather Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/destinations', title: 'Destination Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/resort-owner-guide', title: 'Resort Owner Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/arrival-prediction', title: 'Arrival Prediction Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/offline-access', title: 'Offline Access Guide', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/notifications', title: 'Notifications', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/settings', title: 'Settings', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/docs/manual', title: 'PDF User Manual', phase: 4, status: 'foundation', parent: '/docs' },
  { path: '/help', title: 'Help Center', phase: 4, status: 'foundation' },
  { path: '/help/faq', title: 'FAQ', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/help/troubleshooting', title: 'Troubleshooting', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/help/download', title: 'Download Help', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/help/account', title: 'Account Help', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/help/weather', title: 'Weather Help', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/help/offline', title: 'Offline Help', phase: 4, status: 'foundation', parent: '/help' },
  { path: '/about', title: 'About MLAYA', phase: 5, status: 'complete' },
  { path: '/about/project', title: 'Project Background', phase: 5, status: 'complete', parent: '/about' },
  { path: '/about/team', title: 'Development Team', phase: 5, status: 'pending-content', parent: '/about' },
  { path: '/about/research', title: 'Research and Technology', phase: 5, status: 'pending-content', parent: '/about' },
  { path: '/updates', title: 'Updates', phase: 5, status: 'complete' },
  { path: '/updates/announcements', title: 'Announcements', phase: 5, status: 'complete', parent: '/updates' },
  { path: '/updates/changelog', title: 'Changelog', phase: 5, status: 'complete', parent: '/updates' },
  { path: '/contact', title: 'Contact', phase: 5, status: 'complete' },
  { path: '/contact/feedback', title: 'Feedback', phase: 5, status: 'complete', parent: '/contact' },
  { path: '/contact/report-issue', title: 'Report an Issue', phase: 5, status: 'complete', parent: '/contact' },
  { path: '/privacy', title: 'Privacy Policy', phase: 5, status: 'pending-content' },
  { path: '/terms', title: 'Terms of Use', phase: 5, status: 'pending-content' },
  { path: '/accessibility', title: 'Accessibility Statement', phase: 5, status: 'complete' },
  { path: '/sitemap', title: 'Sitemap', phase: 5, status: 'complete' },
] as const satisfies readonly RouteDef[]

export type RoutePath = (typeof routes)[number]['path']

export const findRoute = (path: string): RouteDef | undefined =>
  (routes as readonly RouteDef[]).find((r) => r.path === path)

/** Breadcrumb trail for a path, e.g. Home › User Manual › Tourist Guide. */
export const trailFor = (path: string): RouteDef[] => {
  const trail: RouteDef[] = []
  let current = findRoute(path)
  while (current) {
    trail.unshift(current)
    current = current.parent ? findRoute(current.parent) : undefined
  }
  if (path !== '/') trail.unshift(findRoute('/')!)
  return trail
}

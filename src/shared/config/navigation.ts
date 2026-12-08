import type { RoutePath } from './routes'

export type NavLink = { label: string; href: RoutePath; description?: string }
export type NavItem =
  | { kind: 'link'; label: string; href: RoutePath }
  | { kind: 'group'; label: string; href: RoutePath; match: string[]; items: NavLink[] }

/** Primary header navigation. */
export const primaryNav: NavItem[] = [
  { kind: 'link', label: 'Home', href: '/' },
  { kind: 'link', label: 'Features', href: '/features' },
  {
    kind: 'group',
    label: 'User Manual',
    href: '/docs',
    match: ['/docs'],
    items: [
      { label: 'Getting Started', href: '/docs/getting-started', description: 'Install, sign in and choose your role' },
      { label: 'Tourist Guide', href: '/docs/tourist-guide', description: 'Weather, destinations and saved spots' },
      { label: 'Resort Owner Guide', href: '/docs/resort-owner-guide', description: 'Arrival estimates for planning' },
      { label: 'Weather Guide', href: '/docs/weather', description: 'Radar, layers, timeline and freshness' },
      { label: 'Offline Access', href: '/docs/offline-access', description: 'Using retained data without signal' },
      { label: 'Original PDF manual', href: '/docs/manual', description: 'The printed brochure and PDF' },
    ],
  },
  {
    kind: 'group',
    label: 'About',
    href: '/about',
    match: ['/about'],
    items: [
      { label: 'About MLAYA', href: '/about', description: 'Why MLAYA exists and what it offers' },
      { label: 'Project Background', href: '/about/project', description: 'Context and objectives' },
      { label: 'Research and Technology', href: '/about/research', description: 'Caching, prediction and evaluation' },
      { label: 'Development Team', href: '/about/team', description: 'The people behind MLAYA' },
    ],
  },
  {
    kind: 'group',
    label: 'Support',
    href: '/help',
    match: ['/help', '/contact', '/updates'],
    items: [
      { label: 'Help Center', href: '/help', description: 'Search, topics and the troubleshooting assistant' },
      { label: 'FAQ', href: '/help/faq', description: 'Answers to common questions' },
      { label: 'Troubleshooting', href: '/help/troubleshooting', description: 'Install, sign-in, location and offline issues' },
      { label: 'Installation Guide', href: '/download/installation', description: 'Install the APK safely' },
      { label: 'Contact & Feedback', href: '/contact', description: 'Questions, feedback and issue reports' },
      { label: 'Updates', href: '/updates', description: 'Announcements and releases' },
    ],
  },
]

/** Footer columns. */
export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Download', href: '/download' },
      { label: 'Installation Guide', href: '/download/installation' },
      { label: 'Release History', href: '/download/releases' },
      { label: 'Application Updates', href: '/updates' },
      { label: 'Changelog', href: '/updates/changelog' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'User Manual', href: '/docs' },
      { label: 'Getting Started', href: '/docs/getting-started' },
      { label: 'Tourist Guide', href: '/docs/tourist-guide' },
      { label: 'Resort Owner Guide', href: '/docs/resort-owner-guide' },
      { label: 'Offline Access', href: '/docs/offline-access' },
      { label: 'PDF Manual', href: '/docs/manual' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'FAQ', href: '/help/faq' },
      { label: 'Troubleshooting', href: '/help/troubleshooting' },
      { label: 'Contact', href: '/contact' },
      { label: 'Report an Issue', href: '/contact/report-issue' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Sitemap', href: '/sitemap' },
    ],
  },
]

/** True when `path` belongs to a nav item (exact for links, prefix for groups). */
export const isActive = (item: NavItem, path: string) => {
  if (item.kind === 'link') return item.href === '/' ? path === '/' : path === item.href || path.startsWith(item.href + '/')
  return item.match.some((m) => path === m || path.startsWith(m + '/'))
}

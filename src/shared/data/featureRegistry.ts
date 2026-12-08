import {
  CloudSun, Wind, Waves, Cloud, ChartLine, MapPin, Bookmark, MapPinPlus, Camera, ChartNoAxesCombined, WifiOff, Bell, Settings, Cpu,
  type LucideIcon,
} from 'lucide-react'
import { screenshots, type Screenshot } from './screenshots'

/**
 * Single source of truth for every MLAYA capability shown on the website.
 *
 * `evidence` records what the supplied materials actually prove:
 *  verified    — the screen or control appears in a supplied app screenshot
 *  documented  — described in the official manual; no screenshot of it yet
 *  conditional — documented, but depends on role, build, permissions or connectivity
 *  research    — a research subject; deployment in the current build is not verified
 */
export type Evidence = 'verified' | 'documented' | 'conditional' | 'research'
export type FeatureCategoryId = 'weather' | 'destinations' | 'arrivals' | 'offline' | 'shared' | 'technology'

export type FeatureCategory = { id: FeatureCategoryId; name: string; path: string; icon: LucideIcon; summary: string }

export const featureCategories: FeatureCategory[] = [
  { id: 'weather', name: 'Weather Intelligence', path: '/features/weather', icon: CloudSun, summary: 'Radar, wind, waves, cloud cover and the forecast timeline.' },
  { id: 'destinations', name: 'Destination Discovery', path: '/features/destinations', icon: MapPin, summary: 'Search, explore, save, route and add spots.' },
  { id: 'arrivals', name: 'Tourist Arrival Prediction', path: '/features/arrival-prediction', icon: ChartNoAxesCombined, summary: 'Visitor-demand estimates for authorised resort owners.' },
  { id: 'offline', name: 'Offline Access', path: '/features/offline', icon: WifiOff, summary: 'Reopen retained information when signal is limited.' },
  { id: 'shared', name: 'Notifications & Settings', path: '/features/notifications-settings', icon: Settings, summary: 'Messages, map style, notifications and units.' },
  { id: 'technology', name: 'Technology & Research', path: '/features/technology', icon: Cpu, summary: 'TTL caching and Random Forest cache-hit prediction research.' },
]

export type FeatureDef = {
  id: string
  name: string
  category: FeatureCategoryId
  /** Route of the page that presents it (with an optional #anchor). */
  path: string
  icon: LucideIcon
  summary: string
  evidence: Evidence
  evidenceNote: string
  users: ('Tourists' | 'Resort Owners')[]
  screenshots: Screenshot[]
  docs: { label: string; to: string }[]
  disclaimer?: string
}

const tourist = { label: 'Tourist Guide', to: '/docs/tourist-guide' }
const owner = { label: 'Resort Owner Guide', to: '/docs/resort-owner-guide' }
const offlineDoc = { label: 'Offline Access guide', to: '/docs/offline-access' }
const weatherDisclaimer = 'Weather information is advisory. Consult official weather and safety advisories before outdoor or marine activities.'

export const featureRegistry: FeatureDef[] = [
  {
    id: 'radar',
    name: 'Weather Radar',
    category: 'weather',
    path: '/features/weather/radar',
    icon: CloudSun,
    summary: 'Precipitation and temperature for a location, with last-update and forecast times, over a map.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied weather dashboard screenshot.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.dashboard],
    docs: [tourist],
    disclaimer: weatherDisclaimer,
  },
  {
    id: 'wind',
    name: 'Wind Forecast',
    category: 'weather',
    path: '/features/weather/wind',
    icon: Wind,
    summary: 'Review available wind conditions at selected forecast times.',
    evidence: 'documented',
    evidenceNote: 'The layer is listed in the Map layers screenshot and wind speed (m/s) appears on the timeline; the wind overlay itself has not been captured.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.layers, screenshots.timeline],
    docs: [tourist],
    disclaimer: 'Wind information is advisory. Consult official weather and safety advisories before undertaking outdoor or marine activities.',
  },
  {
    id: 'waves',
    name: 'Wave Forecast',
    category: 'weather',
    path: '/features/weather/waves',
    icon: Waves,
    summary: 'Inspect available marine wave conditions before coastal plans.',
    evidence: 'documented',
    evidenceNote: 'The layer is listed in the Map layers screenshot; the wave overlay and its parameters have not been captured.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.layers],
    docs: [tourist],
    disclaimer:
      'Wave information is for planning and information only. Always follow official marine weather advisories, local authorities and applicable safety restrictions. MLAYA does not authorise swimming, boating or other marine activities.',
  },
  {
    id: 'cloud',
    name: 'Cloud Cover',
    category: 'weather',
    path: '/features/weather/cloud-cover',
    icon: Cloud,
    summary: 'Cloud cover as a map layer, where supported.',
    evidence: 'documented',
    evidenceNote: 'The layer is listed in the Map layers screenshot; the cloud overlay has not been captured.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.layers],
    docs: [tourist],
    disclaimer: weatherDisclaimer,
  },
  {
    id: 'timeline',
    name: 'Forecast Timeline',
    category: 'weather',
    path: '/features/weather#timeline',
    icon: ChartLine,
    summary: 'Step through available forecast times with a slider.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied Forecast timeline screenshot.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.timeline],
    docs: [tourist],
  },
  {
    id: 'spots',
    name: 'Tourist Spots',
    category: 'destinations',
    path: '/features/destinations#spots',
    icon: MapPin,
    summary: 'Filter spots by activity and read distance, category and conditions.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied Outdoor Spots and Search location screenshots.',
    users: ['Tourists'],
    screenshots: [screenshots.search, screenshots.spots],
    docs: [tourist],
  },
  {
    id: 'saved',
    name: 'Saved Locations',
    category: 'destinations',
    path: '/features/destinations#spots',
    icon: Bookmark,
    summary: 'Revisit or delete the places you saved.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied Saved locations screenshot.',
    users: ['Tourists'],
    screenshots: [screenshots.saved],
    docs: [tourist],
  },
  {
    id: 'add-spot',
    name: 'Add Spot',
    category: 'destinations',
    path: '/features/destinations#add-spot',
    icon: MapPinPlus,
    summary: 'Submit a destination with a category, description, location and photo.',
    evidence: 'verified',
    evidenceNote: 'Form shown in the supplied Add Spot screenshot. Review or publication steps after submission are not documented.',
    users: ['Tourists'],
    screenshots: [screenshots.addSpot],
    docs: [tourist],
  },
  {
    id: 'capture',
    name: 'Capture Moment',
    category: 'destinations',
    path: '/features/destinations#add-spot',
    icon: Camera,
    summary: 'A dashboard shortcut; its detailed workflow awaits confirmation.',
    evidence: 'conditional',
    evidenceNote: 'The button appears on the dashboard screenshot; what it does has not been documented or captured.',
    users: ['Tourists'],
    screenshots: [],
    docs: [tourist],
  },
  {
    id: 'arrivals',
    name: 'Tourist Arrival Prediction',
    category: 'arrivals',
    path: '/features/arrival-prediction',
    icon: ChartNoAxesCombined,
    summary: 'Visitor-demand estimates to support resort planning.',
    evidence: 'conditional',
    evidenceNote: 'Documented in the manual for authorised Resort Owner accounts. No owner screen or forecast output has been supplied.',
    users: ['Resort Owners'],
    screenshots: [],
    docs: [owner],
    disclaimer:
      'Estimates are not reservations or guaranteed visitor counts. City-wide estimates do not represent an individual resort unless resort-level forecasts are specifically supported.',
  },
  {
    id: 'offline',
    name: 'Offline Access',
    category: 'offline',
    path: '/features/offline',
    icon: WifiOff,
    summary: 'Reopen previously retained information when supported.',
    evidence: 'conditional',
    evidenceNote: 'Documented in the manual; depends on the build and on what was retained while online. Not independently verified.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [],
    docs: [offlineDoc, { label: 'Troubleshooting', to: '/help/troubleshooting' }],
    disclaimer: 'Offline is not live. New searches, forecasts, map information and submissions may require internet access.',
  },
  {
    id: 'notifications',
    name: 'Notifications',
    category: 'shared',
    path: '/features/notifications-settings',
    icon: Bell,
    summary: 'Read in-app messages; mark all as read or clear.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied Notifications screenshot.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.notifications],
    docs: [{ label: 'User Manual', to: '/docs' }],
  },
  {
    id: 'settings',
    name: 'Settings',
    category: 'shared',
    path: '/features/notifications-settings#settings',
    icon: Settings,
    summary: 'Map style, weather notifications and measurement units.',
    evidence: 'verified',
    evidenceNote: 'Shown in the supplied Settings screenshot.',
    users: ['Tourists', 'Resort Owners'],
    screenshots: [screenshots.settings],
    docs: [{ label: 'User Manual', to: '/docs' }],
  },
]

export const getFeature = (id: string) => featureRegistry.find((f) => f.id === id)!
export const featuresIn = (category: FeatureCategoryId) => featureRegistry.filter((f) => f.category === category)

export const evidenceLabel: Record<Evidence, string> = {
  verified: 'Seen in app screenshots',
  documented: 'Documented in manual',
  conditional: 'Conditional availability',
  research: 'Research subject',
}

/** Ordered list of feature detail pages, for previous / next navigation. */
export const featurePages: { path: string; title: string }[] = [
  { path: '/features/weather', title: 'Weather Intelligence' },
  { path: '/features/weather/radar', title: 'Weather Radar' },
  { path: '/features/weather/wind', title: 'Wind Forecast' },
  { path: '/features/weather/waves', title: 'Wave Forecast' },
  { path: '/features/weather/cloud-cover', title: 'Cloud Cover' },
  { path: '/features/destinations', title: 'Destination Discovery' },
  { path: '/features/arrival-prediction', title: 'Tourist Arrival Prediction' },
  { path: '/features/offline', title: 'Offline Access' },
  { path: '/features/notifications-settings', title: 'Notifications & Settings' },
  { path: '/features/technology', title: 'Technology & Research' },
]

import {
  CloudSun, Wind, Waves, Cloud, ChartLine, MapPin, Search, Compass, Bookmark, Navigation, MapPinPlus,
  ChartNoAxesCombined, WifiOff, Users, Package, Building2, CalendarRange, ClipboardList, RefreshCw,
  Download, UserRound, ShieldCheck, LayoutDashboard, Map, Clock, Server, type LucideIcon,
} from 'lucide-react'
import { screenshots, type Screenshot } from './screenshots'

/**
 * Homepage content models. Every sentence is grounded in the official user
 * manual; reused by the Features page (Phase 3) and the manual (Phase 5).
 */

/* ── Capability strip ── */
export const capabilities: { name: string; icon: LucideIcon; summary: string; href: string }[] = [
  { name: 'Weather Intelligence', icon: CloudSun, summary: 'Understand available conditions through map-based visualizations and forecasts.', href: '/features/weather' },
  { name: 'Destination Discovery', icon: MapPin, summary: 'Explore and save tourist destinations.', href: '/features/destinations' },
  { name: 'Arrival Forecasting', icon: ChartNoAxesCombined, summary: 'Review visitor-demand estimates for operational planning.', href: '/features/arrival-prediction' },
  { name: 'Offline Access', icon: WifiOff, summary: 'Reopen previously retained information when available.', href: '/features/offline' },
]

/* ── Challenge → response ── */
export const challenges: { challenge: string; body: string; response: string; feature: string; icon: LucideIcon }[] = [
  {
    challenge: 'Changing weather conditions',
    body: 'Outdoor and coastal activities may be affected by changing conditions, so timely information helps with preparation.',
    response: 'Weather Radar, Wind and Wave Forecasts and a forecast timeline show available conditions for the times you choose.',
    feature: 'Weather layers',
    icon: CloudSun,
  },
  {
    challenge: 'Fragmented destination information',
    body: 'Visitors may need separate sources to find a place and to check its conditions.',
    response: 'Outdoor Spots shows a destination’s distance, category and current conditions together, with Visit, Save and Route.',
    feature: 'Outdoor Spots',
    icon: MapPin,
  },
  {
    challenge: 'Visitor-demand uncertainty',
    body: 'Resort owners may benefit from demand estimates when planning staffing, supplies and facilities.',
    response: 'Tourist Arrival Prediction gives authorised owners estimates to weigh alongside their own booking and visitor records.',
    feature: 'Arrival estimates',
    icon: ChartNoAxesCombined,
  },
  {
    challenge: 'Limited connectivity',
    body: 'Signal can be limited on the road or at the coast.',
    response: 'Information retained while online can be reopened when supported — clearly marked with its last update time.',
    feature: 'Offline access',
    icon: WifiOff,
  },
]

/* ── Weather showcase tabs ── */
export type WeatherLayer = {
  id: string
  name: string
  icon: LucideIcon
  heading: string
  body: string
  labels: string[]
  screenshot: Screenshot
  /** True when the screenshot shows this exact view; false when it shows where to find it. */
  exact: boolean
  pendingNote?: string
}

export const weatherLayers: WeatherLayer[] = [
  {
    id: 'radar',
    name: 'Weather Radar',
    icon: CloudSun,
    heading: 'Precipitation and temperature on the map.',
    body: 'The Weather Radar panel reads out precipitation and temperature for your current location, with the Last Update and Forecast Time beside them. Tap Refresh when you need newer data.',
    labels: ['Precipitation', 'Temperature', 'Last Update', 'Forecast Time'],
    screenshot: screenshots.dashboard,
    exact: true,
  },
  {
    id: 'wind',
    name: 'Wind Forecast',
    icon: Wind,
    heading: 'Wind at the times you select.',
    body: 'Open Layers and choose Wind Forecast to review available wind conditions, then use the Timeline to move through forecast times.',
    labels: ['Layers → Wind Forecast', 'Timeline'],
    screenshot: screenshots.layers,
    exact: false,
    pendingNote: 'A capture of the wind overlay is not yet available — shown here is where you select it.',
  },
  {
    id: 'wave',
    name: 'Wave Forecast',
    icon: Waves,
    heading: 'Marine conditions before coastal plans.',
    body: 'Choose Wave Forecast in Layers to inspect available wave conditions before swimming, surfing or boat trips.',
    labels: ['Layers → Wave Forecast'],
    screenshot: screenshots.layers,
    exact: false,
    pendingNote: 'A capture of the wave overlay is not yet available — shown here is where you select it.',
  },
  {
    id: 'cloud',
    name: 'Cloud Cover',
    icon: Cloud,
    heading: 'Cloud cover across the area.',
    body: 'Cloud Cover is available as a map layer where supported by your app version.',
    labels: ['Layers → Cloud Cover'],
    screenshot: screenshots.layers,
    exact: false,
    pendingNote: 'A capture of the cloud overlay is not yet available — shown here is where you select it.',
  },
  {
    id: 'timeline',
    name: 'Forecast Timeline',
    icon: ChartLine,
    heading: 'Step through forecast times.',
    body: 'Tap Timeline and move the slider. The selected time and its temperature and wind summary update as you go.',
    labels: ['Selected time', 'Temp · Wind summary', 'Play'],
    screenshot: screenshots.timeline,
    exact: true,
  },
]

/* ── Destination workflow ── */
export const destinationSteps: { id: string; name: string; icon: LucideIcon; body: string; screenshot: Screenshot; note?: string }[] = [
  { id: 'search', name: 'Search', icon: Search, body: 'Tap the search icon, enter a place name and select the correct location.', screenshot: screenshots.search },
  { id: 'explore', name: 'Explore', icon: Compass, body: 'Open Spots, filter by activity, and read each spot’s distance, category and conditions.', screenshot: screenshots.spots },
  { id: 'save', name: 'Save', icon: Bookmark, body: 'Tap Save to keep a spot. Open Saved to revisit or delete it later.', screenshot: screenshots.saved },
  {
    id: 'route',
    name: 'Route',
    icon: Navigation,
    body: 'Tap Route on a spot for directions.',
    screenshot: screenshots.spots,
    note: 'The directions view itself has not been captured yet.',
  },
]

export const destinationExtras: { icon: LucideIcon; text: string }[] = [
  { icon: MapPinPlus, text: 'Add Spot — submit a destination with a photo from Gallery or Camera (online).' },
  { icon: Bookmark, text: 'Saved — revisit preferred locations any time.' },
]

/* ── Arrival forecasting ── */
export const planningUses: { icon: LucideIcon; text: string }[] = [
  { icon: Users, text: 'Staffing preparation' },
  { icon: Package, text: 'Supply planning' },
  { icon: Building2, text: 'Facility readiness' },
  { icon: ChartNoAxesCombined, text: 'Visitor-demand awareness' },
  { icon: CalendarRange, text: 'Seasonal preparation' },
  { icon: ClipboardList, text: 'Comparison with booking and visitor records' },
]

/* ── Audiences ── */
export const audiences = {
  tourist: {
    heading: 'Explore with confidence.',
    benefits: [
      'Review available weather conditions.',
      'Explore tourist destinations.',
      'Review wind and wave information.',
      'Save preferred locations.',
      'Prepare for outdoor activities.',
      'Access retained information when available.',
    ],
    cta: { label: 'Explore the Tourist Guide', to: '/docs/tourist-guide' },
  },
  owner: {
    heading: 'Prepare with better insights.',
    benefits: [
      'Review tourist arrival estimates.',
      'Anticipate potential visitor-demand changes.',
      'Prepare staffing requirements.',
      'Plan supplies and facilities.',
      'Compare estimates with existing operational records.',
      'Refresh information before making decisions.',
    ],
    cta: { label: 'Explore the Resort Owner Guide', to: '/docs/resort-owner-guide' },
  },
}

/* ── How it works ── */
export const onboardingSteps: { title: string; body: string; icon: LucideIcon }[] = [
  { title: 'Download and install', body: 'Obtain the official Android package and install MLAYA on a compatible device.', icon: Download },
  { title: 'Access your account', body: 'Sign in or follow the available registration instructions.', icon: UserRound },
  { title: 'Enable permissions', body: 'Allow location and other permissions only when needed for relevant features.', icon: ShieldCheck },
  { title: 'Access your role', body: 'Use the Tourist or Resort Owner experience, as supported by your build and account.', icon: LayoutDashboard },
  { title: 'Explore and plan', body: 'Open weather information, destinations, forecasts and planning features.', icon: Map },
  { title: 'Stay informed', body: 'Check data freshness and refresh when you are connected.', icon: RefreshCw },
]

/* ── Benefits ── */
export const benefits: { title: string; body: string; icon: LucideIcon }[] = [
  { title: 'Better travel preparation', body: 'Review available weather conditions before visiting destinations.', icon: CloudSun },
  { title: 'Convenient destination exploration', body: 'Discovery and weather information within one app.', icon: Compass },
  { title: 'Operational planning support', body: 'Use available arrival estimates to inform resort preparation.', icon: ChartNoAxesCombined },
  { title: 'Connectivity awareness', body: 'Review previously retained information when supported.', icon: WifiOff },
  { title: 'Local tourism focus', body: 'Designed around the tourism context of Tandag City.', icon: MapPin },
  { title: 'Data freshness awareness', body: 'Update timestamps are shown so you know when to refresh.', icon: Clock },
]

export const technicalNote = {
  icon: Server,
  title: 'Research-oriented API optimisation',
  body: 'The project evaluates TTL-based caching and Random Forest cache-hit prediction for API optimisation. These are subjects of evaluation, not a claim of deployed performance gains.',
}

export const arrivalSteps = [
  { id: 'demand', tab: 'Demand', name: 'Visitor-demand awareness', body: 'See how arrivals rise and fall each month and where the latest recorded month sits against the average.', icon: ChartNoAxesCombined },
  { id: 'estimate', tab: 'Estimate', name: 'Read the estimate', body: 'Past records, the forecast boundary and how far estimates typically miss.', icon: ChartLine },
  { id: 'season', tab: 'Season', name: 'Compare the season', body: 'This year against last year, month by month.', icon: CalendarRange },
  { id: 'plan', tab: 'Plan', name: 'Plan operations', body: 'Turn quieter, typical and busier months into staffing, supply and facility prompts.', icon: ClipboardList },
] as const

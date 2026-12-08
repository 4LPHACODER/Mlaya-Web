import type { Hotspot } from '../../components/features/AnnotatedScreenshot'
import { screenshots, type Screenshot } from '../screenshots'
import { dashboardHotspots, dashboardShortcutHotspots, timelineHotspots, layersHotspots } from '../annotations'
import { docSections } from '../documentation'

/**
 * Interactive user manual. Every instruction is taken from — or a direct
 * expansion of — the official MLAYA user manual and the supplied app
 * screenshots. Where the manual is silent, the article says so instead of
 * inventing behaviour. Documentation version / last-updated dates are not
 * verified and therefore not shown.
 */
export type Callout = { tone: 'info' | 'warning' | 'note'; title: string; body: string }

export type ArticleSection = {
  id: string
  heading: string
  paragraphs?: string[]
  steps?: string[]
  bullets?: string[]
  callout?: Callout
  table?: { head: string[]; rows: string[][]; caption?: string }
  screenshot?: Screenshot
  hotspots?: Hotspot[]
  /** Built-in interactive block. */
  embed?: 'arrival-chart'
  links?: { label: string; to: string }[]
}

export type DocCategory = 'Getting Started' | 'Tourist Guide' | 'Resort Owner Guide' | 'Shared Features'

export type Article = {
  id: string
  path: string
  title: string
  category: DocCategory
  description: string
  keywords: string[]
  conditional?: string
  sections: ArticleSection[]
  related: { label: string; to: string }[]
  feature?: { label: string; to: string }
}

const steps = (slug: string) => docSections.find((s) => s.slug === slug)!.steps.map((s) => `${s.title} — ${s.body}`)
const safety: Callout = { tone: 'warning', title: 'Activity guidance is advisory', body: 'Check official weather and safety warnings before outdoor or marine activities.' }
const limits: Callout = {
  tone: 'info',
  title: 'Estimates are not reservations',
  body: 'City-wide estimates do not represent a single resort unless resort-level forecasts are specifically supported. Forecasts are not guaranteed visitor counts. Verify owner controls and forecast availability in your current build.',
}

export const articles: Article[] = [
  {
    id: 'getting-started',
    path: '/docs/getting-started',
    title: 'Getting Started',
    category: 'Getting Started',
    description: 'Install MLAYA, access your account and open the dashboard for your role.',
    keywords: ['install', 'setup', 'start', 'dashboard', 'role', 'download apk'],
    sections: [
      { id: 'introduction', heading: 'Introduction', paragraphs: ['MLAYA helps tourists explore destinations and check conditions, and helps resort owners review weather and arrival estimates to plan staffing, supplies and facilities — in Tandag City, Surigao del Sur.'] },
      { id: 'before', heading: 'Before you begin', callout: { tone: 'note', title: 'You will need', body: 'A compatible mobile device, enough storage, internet for setup and the official installation package.' } },
      { id: 'install', heading: 'Obtain and install', paragraphs: ['Get the official package from the development team or the Download Center, then install and open MLAYA.'], links: [{ label: 'Installation Guide', to: '/download/installation' }] },
      { id: 'account', heading: 'Access your account', paragraphs: ['Sign in or follow the registration instructions. Use Google authentication if your build supports it.'], links: [{ label: 'Account access', to: '/docs/account-access' }] },
      { id: 'permissions', heading: 'Allow permissions', paragraphs: ['Enable location for nearby weather and spots. Allow photo and notification permissions as needed.'], links: [{ label: 'Permissions guide', to: '/docs/permissions' }] },
      { id: 'role', heading: 'Choose your role', paragraphs: ['Select Tourist or Resort Owner if available; otherwise use your assigned role. Resort Owner access depends on account authorisation — you cannot grant it to yourself.'] },
      {
        id: 'dashboard',
        heading: 'Open the dashboard',
        paragraphs: ['Confirm that your role’s dashboard or feature menu is available. Select a number to learn each shortcut.'],
        screenshot: screenshots.dashboard,
        hotspots: dashboardShortcutHotspots,
      },
      { id: 'next', heading: 'Next steps', links: [{ label: 'Tourist Guide', to: '/docs/tourist-guide' }, { label: 'Resort Owner Guide', to: '/docs/resort-owner-guide' }, { label: 'Weather Guide', to: '/docs/weather' }, { label: 'Offline Access', to: '/docs/offline-access' }, { label: 'Troubleshooting', to: '/help/troubleshooting' }] },
    ],
    related: [{ label: 'Download Center', to: '/download' }, { label: 'Account Access', to: '/docs/account-access' }],
  },
  {
    id: 'account-access',
    path: '/docs/account-access',
    title: 'Account Access',
    category: 'Getting Started',
    description: 'Signing in, roles and authorisation.',
    keywords: ['sign in', 'login', 'register', 'google', 'account', 'role', 'authorised', 'sign-in problem'],
    conditional: 'Registration fields, password recovery and sign-out are not documented in the manual, so they are not described here.',
    sections: [
      { id: 'open', heading: 'Open the application', steps: ['Open MLAYA from your app list.', 'Wait for the sign-in screen to appear (an internet connection is needed).'] },
      { id: 'sign-in', heading: 'Sign in or register', paragraphs: ['Sign in, or follow the registration instructions shown in the app.', 'Google authentication may be offered — use it only if your installed build shows it.'] },
      { id: 'roles', heading: 'Roles and authorisation', bullets: ['Tourist — weather, destinations, saved places and offline access.', 'Resort Owner — additionally Tourist Arrival Prediction, for authorised accounts only.'], paragraphs: ['If Resort Owner features are missing, verify your account authorisation and app version.'] },
      { id: 'safety', heading: 'Keep your account safe', callout: { tone: 'warning', title: 'Keep login details private', body: 'Never share your password. This website will never ask for your MLAYA credentials.' } },
    ],
    related: [{ label: 'Account troubleshooting', to: '/help/account' }, { label: 'Permissions', to: '/docs/permissions' }],
  },
  {
    id: 'permissions',
    path: '/docs/permissions',
    title: 'Application Permissions',
    category: 'Getting Started',
    description: 'Why MLAYA may ask for location, camera, photos and notifications.',
    keywords: ['permission', 'location permission', 'camera', 'gallery', 'photos', 'notifications', 'privacy'],
    sections: [
      {
        id: 'purposes',
        heading: 'What each permission is for',
        table: {
          head: ['Permission', 'Used for'],
          rows: [
            ['Location', 'Location-dependent weather and nearby spots.'],
            ['Camera', 'Taking a photo for Add Spot (and possibly Capture Moment).'],
            ['Gallery / Photos', 'Choosing an existing photo for Add Spot.'],
            ['Notifications', 'In-app weather and spot notifications.'],
          ],
        },
      },
      { id: 'guidance', heading: 'Granting and revoking', bullets: ['Grant a permission when a feature you use needs it.', 'Read each Android permission prompt.', 'Manage permissions in Android Settings → Apps → MLAYA → Permissions.', 'Revoke permissions you don’t need.', 'If you deny a permission, the feature that needs it may be limited.'] },
    ],
    related: [{ label: 'Incorrect location help', to: '/help/weather' }, { label: 'Add Spot', to: '/docs/destinations#add-spot' }],
  },
  {
    id: 'tourist-guide',
    path: '/docs/tourist-guide',
    title: 'Tourist Guide',
    category: 'Tourist Guide',
    description: 'Explore with MLAYA: use the weather dashboard and destination features to plan your visit.',
    keywords: ['tourist', 'explore', 'visit', 'plan', 'spots', 'save', 'layers', 'timeline', 'add spot'],
    sections: [
      { id: 'weather', heading: 'Check weather conditions', steps: ['Open the weather dashboard.', 'Review the selected location.', 'Check Precipitation.', 'Check Temperature.', 'Review Last Update.', 'Review Forecast Time.', 'Tap Refresh if needed.'] },
      { id: 'search', heading: 'Search a destination', steps: ['Tap the search icon.', 'Enter a place name.', 'Review the results.', 'Select the correct location.', 'Review the destination information.'] },
      { id: 'spots', heading: 'Explore tourist spots', steps: ['Tap Spots.', 'Browse the available destinations.', 'Choose a destination or an activity filter.', 'Review its information.', 'Tap Visit to view, Save to keep, or Route for directions.'] },
      { id: 'save', heading: 'Save destinations', steps: ['Select a destination.', 'Tap Save.', 'Open Saved.', 'Tap Visit to revisit it.', 'Tap Delete to remove it.'] },
      { id: 'layers', heading: 'Explore weather layers', paragraphs: ['Tap Layers and choose Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.'], links: [{ label: 'Weather Guide', to: '/docs/weather' }] },
      { id: 'timeline', heading: 'Use the forecast timeline', paragraphs: ['Tap Timeline and move the slider to review available forecast times. The interval and how far ahead it goes are not documented.'] },
      { id: 'add', heading: 'Add a destination', steps: ['Tap Add Spot.', 'Enter the name.', 'Select a category.', 'Enter a description.', 'Enter the location.', 'Add a photo via Gallery or Camera.', 'Tap Submit Spot while online.'] },
      { id: 'capture', heading: 'Capture Moment', paragraphs: ['Capture Moment is a documented dashboard shortcut. Its detailed workflow still needs confirmation from the development team.'] },
      { id: 'safety', heading: 'Safety', callout: safety },
    ],
    related: [{ label: 'Weather Guide', to: '/docs/weather' }, { label: 'Destination Guide', to: '/docs/destinations' }],
    feature: { label: 'See the feature tour', to: '/features/destinations' },
  },
  {
    id: 'weather',
    path: '/docs/weather',
    title: 'Weather Guide',
    category: 'Tourist Guide',
    description: 'Weather Radar, layers, the forecast timeline and data freshness.',
    keywords: ['weather', 'weather radar', 'radar', 'wind forecast', 'wave forecast', 'cloud cover', 'timeline', 'last update', 'forecast time', 'refresh', 'update weather', 'precipitation', 'temperature'],
    sections: [
      { id: 'dashboard', heading: 'Weather Dashboard', paragraphs: ['Select a number to learn each part of the dashboard.'], screenshot: screenshots.dashboard, hotspots: dashboardHotspots },
      { id: 'radar', heading: 'Weather Radar', paragraphs: ['Weather Radar shows precipitation and temperature for the selected location, with Last Update and Forecast Time. The data provider is not documented.'] },
      { id: 'wind', heading: 'Wind Forecast', paragraphs: ['Tap Layers → Wind Forecast. The timeline summary shows wind speed in your chosen unit (m/s in the captured screen). Direction and gusts are not documented.'], screenshot: screenshots.layers, hotspots: [layersHotspots.wind, layersHotspots.waves, layersHotspots.cloud, layersHotspots.radar] },
      { id: 'wave', heading: 'Wave Forecast', paragraphs: ['Tap Layers → Wave Forecast to inspect available wave conditions. MLAYA does not decide whether marine activities are safe.'] },
      { id: 'cloud', heading: 'Cloud Cover', paragraphs: ['Tap Layers → Cloud Cover, where supported.'] },
      { id: 'timeline', heading: 'Forecast Timeline', paragraphs: ['Tap Timeline and move the slider through available times.'], screenshot: screenshots.timeline, hotspots: timelineHotspots },
      {
        id: 'freshness',
        heading: 'Data freshness',
        table: {
          head: ['Term', 'Meaning'],
          rows: [
            ['Last Update', 'How long ago the shown information was retrieved (e.g. “Just now”, “1m ago”).'],
            ['Forecast Time', 'The time the readings describe — it changes with the timeline.'],
            ['Retained information', 'Information kept from an earlier connection; not live.'],
            ['Refreshed information', 'Information re-requested while connected; check that Last Update changed.'],
          ],
        },
        callout: { tone: 'note', title: 'Not interchangeable', body: 'Last Update is about when data was fetched; Forecast Time is about when the conditions apply.' },
      },
      { id: 'refresh', heading: 'Refreshing', paragraphs: ['Reconnect and tap Refresh, then confirm Last Update changed. Whether every refresh contacts the weather service is not documented.'] },
      { id: 'help', heading: 'Weather troubleshooting', links: [{ label: 'Weather help', to: '/help/weather' }, { label: 'Offline help', to: '/help/offline' }], callout: safety },
    ],
    related: [{ label: 'Tourist Guide', to: '/docs/tourist-guide' }, { label: 'Offline Access', to: '/docs/offline-access' }],
    feature: { label: 'Weather Intelligence feature page', to: '/features/weather' },
  },
  {
    id: 'destinations',
    path: '/docs/destinations',
    title: 'Destination Guide',
    category: 'Tourist Guide',
    description: 'Search, Spots, Saved, Route, Add Spot and Capture Moment.',
    keywords: ['destination', 'search', 'tourist spots', 'spots', 'saved locations', 'save', 'route', 'visit', 'add spot', 'photo', 'capture moment', 'submit'],
    sections: [
      { id: 'search', heading: 'Destination search', steps: ['Tap the search icon.', 'Type a place name.', 'Pick the correct result — similarly named places elsewhere may appear.'], screenshot: screenshots.search },
      { id: 'spots', heading: 'Tourist Spots', steps: ['Tap Spots.', 'Use the activity filters (e.g. Swimming, Surfing).', 'Read the spot’s distance, category, conditions and activity note.', 'Tap Visit, Save or Route.'], screenshot: screenshots.spots },
      { id: 'saved', heading: 'Saved Locations', steps: ['Tap Save on a spot.', 'Open Saved.', 'Tap Visit to revisit or Delete to remove.'], screenshot: screenshots.saved },
      { id: 'route', heading: 'Route', paragraphs: ['Route provides available directions according to the current build. Turn-by-turn, traffic or offline routing are not documented.'] },
      { id: 'add-spot', heading: 'Add Spot', steps: ['Tap Add Spot.', 'Enter the spot name.', 'Choose a category.', 'Write a description.', 'Enter the location or address.', 'Tap Gallery or Camera to add a photo.', 'Tap Submit Spot while connected.'], screenshot: screenshots.addSpot, callout: { tone: 'note', title: 'After submitting', body: 'Whether submissions are reviewed before appearing is not documented.' } },
      { id: 'capture', heading: 'Capture Moment', paragraphs: ['A documented dashboard shortcut. Its detailed workflow requires confirmation.'] },
    ],
    related: [{ label: 'Tourist Guide', to: '/docs/tourist-guide' }, { label: 'Permissions', to: '/docs/permissions' }],
    feature: { label: 'Destination Discovery feature page', to: '/features/destinations' },
  },
  {
    id: 'resort-owner-guide',
    path: '/docs/resort-owner-guide',
    title: 'Resort Owner Guide',
    category: 'Resort Owner Guide',
    description: 'Plan with MLAYA: review available arrival estimates to support operational preparation.',
    keywords: ['resort owner', 'owner', 'arrival', 'estimate', 'staffing', 'supplies', 'facilities', 'forecast'],
    conditional: 'Requires an authorised Resort Owner account. No owner screens have been supplied, so none are shown.',
    sections: [
      { id: 'access', heading: 'Access the owner area', paragraphs: ['Sign in as an authorised Resort Owner. Open Tourist Arrival Prediction.'] },
      { id: 'select', heading: 'Select a forecast', paragraphs: ['Choose an area and future period, if supported. Request the forecast while online.'] },
      { id: 'review', heading: 'Review the estimate', bullets: ['Predicted arrivals', 'Forecast period', 'Geographic area', 'Last update time', 'Uncertainty, if shown'] },
      { id: 'plan', heading: 'Plan operations', paragraphs: ['Compare with your bookings and visitor records. Use estimates to inform staffing, supplies, facilities and seasonal preparation.'] },
      { id: 'refresh', heading: 'Refresh before decisions', paragraphs: ['Refresh while online. After the period, compare predictions with actual arrivals.'] },
      {
        id: 'interpretation',
        heading: 'Interpreting the numbers',
        table: {
          head: ['Kind of figure', 'What it is'],
          rows: [
            ['Historical arrivals', 'Past visitor numbers used as context.'],
            ['Predicted arrivals', 'An estimate for a future period — not a promise.'],
            ['Your bookings', 'Confirmed reservations in your own records.'],
            ['Observed visitor counts', 'Who actually arrived, recorded afterwards.'],
          ],
        },
      },
      { id: 'limits', heading: 'Limitations', callout: limits },
    ],
    related: [{ label: 'Arrival Prediction tutorial', to: '/docs/arrival-prediction' }, { label: 'Owner features missing?', to: '/help/account' }],
    feature: { label: 'Arrival Prediction feature page', to: '/features/arrival-prediction' },
  },
  {
    id: 'arrival-prediction',
    path: '/docs/arrival-prediction',
    title: 'Arrival Prediction Guide',
    category: 'Resort Owner Guide',
    description: 'How to read a tourist arrival estimate responsibly.',
    keywords: ['tourist arrival prediction', 'arrival forecast', 'estimate', 'uncertainty', 'forecast period', 'observed'],
    sections: [
      { id: 'what', heading: 'What a forecast represents', paragraphs: ['An estimate of possible visitor demand for a future period and area, based on past patterns. It supports planning; it does not predict exact numbers.'] },
      { id: 'observed', heading: 'Observed vs predicted', paragraphs: ['Observed arrivals are recorded after the fact; predicted arrivals are estimates made beforehand. Compare the two after each period.'] },
      { id: 'period-area', heading: 'Period and coverage', paragraphs: ['Always read which period and which area an estimate covers. A city-wide estimate does not describe one resort.'] },
      { id: 'updated', heading: 'Last update and uncertainty', paragraphs: ['Check when the estimate was last updated. If the app shows an uncertainty range, treat the actual outcome as possibly anywhere inside it.'] },
      { id: 'example', heading: 'Conceptual example', paragraphs: ['The chart uses illustrative values only. If an estimate rises for a coming period, an owner might review staffing levels or supply orders — the estimate does not decide how many staff or supplies are needed.'], embed: 'arrival-chart' },
      { id: 'responsibly', heading: 'Using estimates responsibly', callout: limits },
    ],
    related: [{ label: 'Resort Owner Guide', to: '/docs/resort-owner-guide' }],
    feature: { label: 'Arrival Prediction feature page', to: '/features/arrival-prediction' },
  },
  {
    id: 'offline-access',
    path: '/docs/offline-access',
    title: 'Offline Access Guide',
    category: 'Shared Features',
    description: 'Stay prepared: reopen information you retained while connected.',
    keywords: ['offline', 'offline mode', 'retained', 'no internet', 'connectivity', 'cache'],
    conditional: 'Depends on your build and on what was retained. Not every version behaves the same.',
    sections: [
      { id: 'steps', heading: 'Three steps', steps: steps('offline-access') },
      {
        id: 'matrix',
        heading: 'What may work offline',
        table: {
          caption: 'General guidance from the manual — not verified for every version.',
          head: ['Feature', 'Offline consideration'],
          rows: [
            ['Previously viewed weather', 'May be available if retained'],
            ['Saved destinations', 'Depends on retention and implementation'],
            ['Arrival estimates', 'Previously retained estimates may be available'],
            ['New searches', 'May require internet'],
            ['New forecasts', 'May require internet'],
            ['Map information', 'Depends on retained map resources'],
            ['Destination submissions', 'Generally require connectivity'],
            ['Signing in', 'Depends on your existing session and the build'],
          ],
        },
      },
      { id: 'notice', heading: 'Offline is not live', callout: { tone: 'warning', title: 'Offline is not live', body: 'New searches, forecasts, maps and submissions may require internet. Verify offline retention on your device.' } },
      { id: 'problems', heading: 'Common offline problems', bullets: ['Previously viewed data is unavailable — it may not have been retained; reconnect and reopen it.', 'Weather looks outdated — check Last Update; reconnect and refresh.', 'Maps are missing — map resources may need a connection.', 'A new search returns nothing — searches need internet.', 'A spot won’t submit — submissions need internet.'], links: [{ label: 'Offline troubleshooting', to: '/help/offline' }] },
    ],
    related: [{ label: 'Weather Guide', to: '/docs/weather#freshness' }],
    feature: { label: 'Offline Access feature page', to: '/features/offline' },
  },
  {
    id: 'notifications',
    path: '/docs/notifications',
    title: 'Notifications',
    category: 'Shared Features',
    description: 'Read available in-app messages.',
    keywords: ['notifications', 'bell', 'messages', 'alerts', 'mark as read'],
    sections: [
      { id: 'open', heading: 'Read notifications', steps: ['Tap the bell on the dashboard.', 'Read the available messages.', 'Tap Mark all as read or Clear all.'], screenshot: screenshots.notifications },
      { id: 'prefs', heading: 'Notification preference', paragraphs: ['Turn weather notifications on or off under Settings.'], links: [{ label: 'Settings', to: '/docs/settings' }] },
      { id: 'limits', heading: 'What notifications are not', callout: { tone: 'info', title: 'Not an official warning service', body: 'Notifications are in-app messages. They are not official emergency warnings, and delivery is not guaranteed.' } },
    ],
    related: [{ label: 'Settings', to: '/docs/settings' }],
    feature: { label: 'Notifications & Settings feature page', to: '/features/notifications-settings' },
  },
  {
    id: 'settings',
    path: '/docs/settings',
    title: 'Settings',
    category: 'Shared Features',
    description: 'Map style, weather notifications and measurement units.',
    keywords: ['settings', 'gear', 'map style', 'satellite', 'units', 'celsius', 'wind speed unit'],
    sections: [
      { id: 'open', heading: 'Change settings', steps: ['Tap the gear on the dashboard.', 'Choose a Map style (Satellite is shown in the app).', 'Turn weather notifications on or off.', 'Pick a Temperature unit and Wind speed unit.'], screenshot: screenshots.settings },
      { id: 'preview', heading: 'Try it on the website', paragraphs: ['A website-only preview of these settings (it does not change your app) is on the feature page.'], links: [{ label: 'Settings preview', to: '/features/notifications-settings#settings' }] },
    ],
    related: [{ label: 'Notifications', to: '/docs/notifications' }],
  },
]

export const getArticle = (path: string) => articles.find((a) => a.path === path)

/** Sidebar groups. Sub-items deep-link to article sections. */
export const docNav: { group: string; items: { label: string; to: string }[] }[] = [
  {
    group: 'Getting Started',
    items: [
      { label: 'Introduction', to: '/docs/getting-started' },
      { label: 'Installation', to: '/download/installation' },
      { label: 'Account Access', to: '/docs/account-access' },
      { label: 'Application Permissions', to: '/docs/permissions' },
    ],
  },
  {
    group: 'Tourist Guide',
    items: [
      { label: 'Tourist Guide overview', to: '/docs/tourist-guide' },
      { label: 'Weather Dashboard', to: '/docs/weather#dashboard' },
      { label: 'Weather Radar', to: '/docs/weather#radar' },
      { label: 'Wind Forecast', to: '/docs/weather#wind' },
      { label: 'Wave Forecast', to: '/docs/weather#wave' },
      { label: 'Cloud Cover', to: '/docs/weather#cloud' },
      { label: 'Forecast Timeline', to: '/docs/weather#timeline' },
      { label: 'Destination Search', to: '/docs/destinations#search' },
      { label: 'Tourist Spots', to: '/docs/destinations#spots' },
      { label: 'Saved Locations', to: '/docs/destinations#saved' },
      { label: 'Add Spot', to: '/docs/destinations#add-spot' },
      { label: 'Capture Moment', to: '/docs/destinations#capture' },
    ],
  },
  {
    group: 'Resort Owner Guide',
    items: [
      { label: 'Owner Access', to: '/docs/resort-owner-guide' },
      { label: 'Tourist Arrival Prediction', to: '/docs/arrival-prediction' },
      { label: 'Reviewing Forecasts', to: '/docs/resort-owner-guide#review' },
      { label: 'Operational Planning', to: '/docs/resort-owner-guide#plan' },
      { label: 'Forecast Limitations', to: '/docs/resort-owner-guide#limits' },
    ],
  },
  {
    group: 'Shared Features',
    items: [
      { label: 'Offline Access', to: '/docs/offline-access' },
      { label: 'Notifications', to: '/docs/notifications' },
      { label: 'Settings', to: '/docs/settings' },
      { label: 'Original PDF manual', to: '/docs/manual' },
    ],
  },
  {
    group: 'Support',
    items: [
      { label: 'Frequently Asked Questions', to: '/help/faq' },
      { label: 'Troubleshooting', to: '/help/troubleshooting' },
      { label: 'Download Help', to: '/help/download' },
      { label: 'Account Help', to: '/help/account' },
      { label: 'Weather Help', to: '/help/weather' },
    ],
  },
]

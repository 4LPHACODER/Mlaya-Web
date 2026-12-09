/**
 * Real MLAYA application screenshots (Android, 1080 × 2460), as supplied.
 * Nothing here is recreated or edited, except `masks`, which cover personal
 * data (an account email) with a neutral block before publication.
 *
 * Files are self-hosted in public/screens/ (Phase 2 of ENHANCING_UI&UX_MLAYA_WEBSITE.md):
 *   <file>.jpg                    optimised 1080 × 2460 fallback (`src`)
 *   <file>-{360,540,720,1080}.avif / .webp   responsive sources, same proportions, never cropped
 * The settings capture has the account email removed in the stored file as well as masked on screen.
 *
 * Categories with no capture yet are listed in `pendingScreenshotCategories`
 * so the gallery can say so instead of inventing a screen.
 */
export type ScreenshotMask = { left: number; top: number; width: number; height: number; label?: string }

export type Screenshot = {
  id: string
  title: string
  category: string
  description: string
  src: string
  width: number
  height: number
  alt: string
  /** Stem of the self-hosted responsive files in public/screens/. */
  file?: string
  masks?: ScreenshotMask[]
}

/** Widths available for every self-hosted screenshot (see public/screens/). */
export const SCREENSHOT_WIDTHS = [360, 540, 720, 1080] as const
export const SCREENSHOT_DIR = '/screens'

const W = 1080
const H = 2460

export const screenshots = {
  dashboard: {
    id: 'dashboard',
    title: 'Weather Dashboard',
    category: 'Weather Radar',
    description: 'Precipitation, temperature, last update and forecast time over a satellite map, with shortcuts to Spots, Saved, Layers and Timeline.',
    src: `${SCREENSHOT_DIR}/dashboard.jpg`,
    file: 'dashboard',
    width: W,
    height: H,
    alt: 'MLAYA weather dashboard: a Weather Radar panel for the current location showing precipitation 0 mm, temperature 26.1°C, last update just now and forecast time, over a satellite map of the coast around Tandag, with Spots, Saved, Layers, Timeline, Add Spot and Capture Moment buttons.',
  },
  layers: {
    id: 'layers',
    title: 'Map Layers',
    category: 'Map Layers',
    description: 'Choose the overlay shown on the map: Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.',
    src: `${SCREENSHOT_DIR}/layers.jpg`,
    file: 'layers',
    width: W,
    height: H,
    alt: 'MLAYA Map layers sheet listing Weather Radar (selected), Wind Forecast, Wave Forecast and Cloud Cover.',
  },
  timeline: {
    id: 'timeline',
    title: 'Forecast Timeline',
    category: 'Forecast Timeline',
    description: 'Move the slider to step through available forecast times; the summary line updates with temperature and wind.',
    src: `${SCREENSHOT_DIR}/timeline.jpg`,
    file: 'timeline',
    width: W,
    height: H,
    alt: 'MLAYA Forecast timeline sheet with a time slider set to Today 11:07 PM and a summary reading Temp 26.1°C, Wind 2.0 m/s, with a play button.',
  },
  search: {
    id: 'search',
    title: 'Search Location',
    category: 'Destination Search',
    description: 'Type a place name and pick the correct match from the results.',
    src: `${SCREENSHOT_DIR}/search.jpg`,
    file: 'search',
    width: W,
    height: H,
    alt: 'MLAYA Search location screen with the query "tandag city" and a list of matching places, the first being Tandag, Surigao del Sur, Philippines.',
  },
  spots: {
    id: 'spots',
    title: 'Outdoor Spots',
    category: 'Tourist Spots',
    description: 'Filter spots by activity, see distance, category and current conditions, then Visit, Save or Route.',
    src: `${SCREENSHOT_DIR}/spots.jpg`,
    file: 'spots',
    width: W,
    height: H,
    alt: 'MLAYA Outdoor Spots screen showing activity filters (Swimming, Surfing, Skateboarding) and a Tandag City Plaza card with distance, category, a weather summary, an activity suitability note and Visit, Save and Route buttons.',
  },
  saved: {
    id: 'saved',
    title: 'Saved Locations',
    category: 'Saved Locations',
    description: 'Revisit or delete the places you saved, each with coordinates and the time it was saved.',
    src: `${SCREENSHOT_DIR}/saved.jpg`,
    file: 'saved',
    width: W,
    height: H,
    alt: 'MLAYA Saved locations screen listing saved places such as Tandag City Plaza and Lanuza, each with coordinates, a saved timestamp and Visit and Delete buttons.',
  },
  addSpot: {
    id: 'add-spot',
    title: 'Add Spot',
    category: 'Add Spot',
    description: 'Submit a new destination with name, category, description, location and a photo from Gallery or Camera.',
    src: `${SCREENSHOT_DIR}/addSpot.jpg`,
    file: 'addSpot',
    width: W,
    height: H,
    alt: 'MLAYA Add Spot form with fields for spot name, category (Beach), description and location, an empty image area, Gallery and Camera buttons, and a Submit Spot button.',
  },
  notifications: {
    id: 'notifications',
    title: 'Notifications',
    category: 'Notifications',
    description: 'Read in-app messages such as outdoor-weather notes and saved-spot confirmations; mark all as read or clear.',
    src: `${SCREENSHOT_DIR}/notifications.jpg`,
    file: 'notifications',
    width: W,
    height: H,
    alt: 'MLAYA Notifications screen with Mark all as read and Clear all buttons and messages including Good outdoor weather, Rain expected and Spot saved.',
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    category: 'Settings',
    description: 'Change map style, weather notifications, and temperature and wind-speed units.',
    src: `${SCREENSHOT_DIR}/settings.jpg`,
    file: 'settings',
    width: W,
    height: H,
    alt: 'MLAYA Settings screen with a Map style selector set to Satellite, a toggle to enable weather notifications, and temperature and wind speed unit selectors. The account email is hidden.',
    masks: [{ left: 24.5, top: 17.9, width: 64, height: 3.3, label: 'Email hidden' }],
  },
} satisfies Record<string, Screenshot>

/** Gallery order: the path a first-time user takes. */
export const galleryScreenshots: Screenshot[] = [
  screenshots.dashboard,
  screenshots.layers,
  screenshots.timeline,
  screenshots.search,
  screenshots.spots,
  screenshots.saved,
  screenshots.addSpot,
  screenshots.notifications,
  screenshots.settings,
]

/** Documented screens with no capture supplied yet. */
export const pendingScreenshotCategories = [
  'Sign-in',
  'Wind Forecast overlay',
  'Wave Forecast overlay',
  'Cloud Cover overlay',
  'Capture Moment',
  'Tourist Arrival Prediction',
]

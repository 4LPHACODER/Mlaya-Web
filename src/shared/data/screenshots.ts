/**
 * Real MLAYA application screenshots (Android, 1080 × 2460), as supplied.
 * Nothing here is recreated or edited, except `masks`, which cover personal
 * data (an account email) with a neutral block before publication.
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
  masks?: ScreenshotMask[]
}

const W = 1080
const H = 2460

export const screenshots = {
  dashboard: {
    id: 'dashboard',
    title: 'Weather Dashboard',
    category: 'Weather Radar',
    description: 'Precipitation, temperature, last update and forecast time over a satellite map, with shortcuts to Spots, Saved, Layers and Timeline.',
    src: 'https://cdn.magicpatterns.com/uploads/5Ga6GSRxumrWxgavdpfUKX/WeatherAndRadarDashboard.jpg',
    width: W,
    height: H,
    alt: 'MLAYA weather dashboard: a Weather Radar panel for the current location showing precipitation 0 mm, temperature 26.1°C, last update just now and forecast time, over a satellite map of the coast around Tandag, with Spots, Saved, Layers, Timeline, Add Spot and Capture Moment buttons.',
  },
  layers: {
    id: 'layers',
    title: 'Map Layers',
    category: 'Map Layers',
    description: 'Choose the overlay shown on the map: Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.',
    src: 'https://cdn.magicpatterns.com/uploads/8vQgxnTLkJSusJ1URB4dBY/Screenshot_20260930-230934.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Map layers sheet listing Weather Radar (selected), Wind Forecast, Wave Forecast and Cloud Cover.',
  },
  timeline: {
    id: 'timeline',
    title: 'Forecast Timeline',
    category: 'Forecast Timeline',
    description: 'Move the slider to step through available forecast times; the summary line updates with temperature and wind.',
    src: 'https://cdn.magicpatterns.com/uploads/omQMTijswdQBsmaeyWk2Jo/Screenshot_20260930-230940.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Forecast timeline sheet with a time slider set to Today 11:07 PM and a summary reading Temp 26.1°C, Wind 2.0 m/s, with a play button.',
  },
  search: {
    id: 'search',
    title: 'Search Location',
    category: 'Destination Search',
    description: 'Type a place name and pick the correct match from the results.',
    src: 'https://cdn.magicpatterns.com/uploads/qw4uyhfFfCZF9BxXfeSYTK/Screenshot_20260930-231059.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Search location screen with the query "tandag city" and a list of matching places, the first being Tandag, Surigao del Sur, Philippines.',
  },
  spots: {
    id: 'spots',
    title: 'Outdoor Spots',
    category: 'Tourist Spots',
    description: 'Filter spots by activity, see distance, category and current conditions, then Visit, Save or Route.',
    src: 'https://cdn.magicpatterns.com/uploads/7rLJsWbMZmmjjrZ1aknSJk/Screenshot_20260930-230918.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Outdoor Spots screen showing activity filters (Swimming, Surfing, Skateboarding) and a Tandag City Plaza card with distance, category, a weather summary, an activity suitability note and Visit, Save and Route buttons.',
  },
  saved: {
    id: 'saved',
    title: 'Saved Locations',
    category: 'Saved Locations',
    description: 'Revisit or delete the places you saved, each with coordinates and the time it was saved.',
    src: 'https://cdn.magicpatterns.com/uploads/vgveEWyUUyrYMhRdQdXPDw/Savedlocations.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Saved locations screen listing saved places such as Tandag City Plaza and Lanuza, each with coordinates, a saved timestamp and Visit and Delete buttons.',
  },
  addSpot: {
    id: 'add-spot',
    title: 'Add Spot',
    category: 'Add Spot',
    description: 'Submit a new destination with name, category, description, location and a photo from Gallery or Camera.',
    src: 'https://cdn.magicpatterns.com/uploads/36fiffanTCm6JqE4Gnp6xh/Screenshot_20260930-230946.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Add Spot form with fields for spot name, category (Beach), description and location, an empty image area, Gallery and Camera buttons, and a Submit Spot button.',
  },
  notifications: {
    id: 'notifications',
    title: 'Notifications',
    category: 'Notifications',
    description: 'Read in-app messages such as outdoor-weather notes and saved-spot confirmations; mark all as read or clear.',
    src: 'https://cdn.magicpatterns.com/uploads/9S4X542h9tsF3tJikYM3JE/Screenshot_20260930-231111.jpg',
    width: W,
    height: H,
    alt: 'MLAYA Notifications screen with Mark all as read and Clear all buttons and messages including Good outdoor weather, Rain expected and Spot saved.',
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    category: 'Settings',
    description: 'Change map style, weather notifications, and temperature and wind-speed units.',
    src: 'https://cdn.magicpatterns.com/uploads/ndWm2QtbwYz3NJFYsJnx4Q/Screenshot_20260930-231118.jpg',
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

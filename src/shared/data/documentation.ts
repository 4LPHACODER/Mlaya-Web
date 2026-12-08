/**
 * User manual content, transcribed from the official MLAYA user manual
 * (USER_MANUAL_1.png / USER_MANUAL_2.png). Wording follows the manual;
 * the interactive manual in Phase 5 extends these models.
 */
export type DocStep = { title: string; body: string }
export type DocCallout = { tone: 'info' | 'warning' | 'note'; title: string; body: string }

export type DocSection = {
  slug: 'getting-started' | 'tourist-guide' | 'resort-owner-guide' | 'offline-access'
  path: '/docs/getting-started' | '/docs/tourist-guide' | '/docs/resort-owner-guide' | '/docs/offline-access'
  title: string
  manualHeading: string
  intro: string
  audience: string
  before?: DocCallout
  steps: DocStep[]
  after?: DocCallout
}

export const docSections: DocSection[] = [
  {
    slug: 'getting-started',
    path: '/docs/getting-started',
    title: 'Getting Started',
    manualHeading: 'Get started',
    intro: 'Install MLAYA, access your account and open the dashboard for your role.',
    audience: 'Everyone',
    before: {
      tone: 'note',
      title: 'Before you begin',
      body: 'Compatible mobile device, enough storage, internet for setup and the official installation package.',
    },
    steps: [
      { title: 'Obtain and install', body: 'Get the official package from the development team. Install and open MLAYA.' },
      { title: 'Access your account', body: 'Sign in or follow registration instructions. Use Google authentication if supported.' },
      { title: 'Allow permissions', body: 'Enable location for nearby weather and spots. Allow photo and notification permissions as needed.' },
      { title: 'Choose your role', body: 'Select Tourist or Resort Owner if available; otherwise use your assigned role.' },
      { title: 'Open the dashboard', body: 'Confirm that your role’s dashboard or feature menu is available.' },
    ],
  },
  {
    slug: 'tourist-guide',
    path: '/docs/tourist-guide',
    title: 'Tourist Guide',
    manualHeading: 'Explore with MLAYA',
    intro: 'Use the weather dashboard to plan your visit.',
    audience: 'Tourists',
    steps: [
      { title: 'Check weather conditions', body: 'Read precipitation, temperature, Last Update and Forecast Time. Tap Refresh if needed.' },
      { title: 'Search a destination', body: 'Tap the search icon, enter a place name and select the correct location.' },
      { title: 'Explore and save spots', body: 'Tap Spots and choose a destination or filter. Tap Visit to view, Save to keep, or Route for directions. Open Saved to revisit or delete.' },
      { title: 'View weather forecasts', body: 'Tap Layers: Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover. Tap Timeline and move the slider.' },
      { title: 'Add a destination', body: 'Tap Add Spot. Enter name, category, description and location. Add a photo via Gallery or Camera; tap Submit Spot online.' },
    ],
    after: {
      tone: 'warning',
      title: 'Activity guidance is advisory',
      body: 'Check official safety warnings before outdoor or marine activities.',
    },
  },
  {
    slug: 'resort-owner-guide',
    path: '/docs/resort-owner-guide',
    title: 'Resort Owner Guide',
    manualHeading: 'Plan with MLAYA',
    intro: 'Use arrival estimates to plan for visitor demand.',
    audience: 'Resort Owners',
    steps: [
      { title: 'Access the owner area', body: 'Sign in as an authorised Resort Owner. Open Tourist Arrival Prediction.' },
      { title: 'Select a forecast', body: 'Choose an area and future period, if supported. Request the forecast online.' },
      { title: 'Review the estimate', body: 'Check predicted arrivals, period, area, last update and uncertainty if shown.' },
      { title: 'Plan operations', body: 'Compare with bookings and visitor records. Plan staffing, supplies and facilities.' },
      { title: 'Refresh before decisions', body: 'Refresh while online. Compare with actual arrivals after the period.' },
    ],
    after: {
      tone: 'info',
      title: 'Estimates are not reservations',
      body: 'City-wide estimates do not represent a single resort. Verify owner controls and forecasts in the current build.',
    },
  },
  {
    slug: 'offline-access',
    path: '/docs/offline-access',
    title: 'Offline Access',
    manualHeading: 'Using MLAYA offline',
    intro: 'Reopen information you retained while connected.',
    audience: 'Everyone',
    steps: [
      { title: 'Prepare while online', body: 'Sign in and open weather details, saved spots or arrival estimates.' },
      { title: 'Open retained data', body: 'Reopen retained items, if available. Check their update time.' },
      { title: 'Reconnect and refresh', body: 'Reconnect, reload and verify the updated timestamp.' },
    ],
    after: {
      tone: 'warning',
      title: 'Offline is not live',
      body: 'New searches, forecasts, maps and submissions may require internet. Verify offline retention on your device.',
    },
  },
]

/** Quick troubleshooting, from the manual's Help & Offline Access panel. */
export const quickTroubleshooting = [
  { question: 'Sign-in or loading issues', answer: 'Check your connection, then restart the app or refresh.' },
  { question: 'Incorrect location', answer: 'Enable location services and grant MLAYA location permission.' },
  { question: 'Missing owner features', answer: 'Verify your account authorisation and app version. Owner features require an authorised Resort Owner account.' },
]

/** Shared app features: notifications and settings. */
export const sharedAppFeatures = [
  { title: 'Notifications', body: 'Tap the bell to read available messages.' },
  { title: 'Settings', body: 'Tap the gear to change map style, weather notifications or units.' },
]

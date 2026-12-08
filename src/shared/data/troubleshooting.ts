/**
 * Troubleshooting articles. Causes are written as possibilities — the website
 * cannot inspect a device, account, network or backend.
 */
export type IssueCategory = 'download' | 'installation' | 'loading' | 'sign-in' | 'location' | 'weather' | 'owner' | 'offline' | 'submission' | 'notifications'

export type Issue = {
  id: string
  category: IssueCategory
  title: string
  description: string
  symptoms: string[]
  causes: string[]
  steps: string[]
  considerations?: string[]
  related: { label: string; to: string }[]
}

export const issues: Issue[] = [
  {
    id: 'download-does-not-start',
    category: 'download',
    title: 'Download does not start',
    description: 'Tapping Download APK does nothing, or the download stops.',
    symptoms: ['No download prompt appears', 'The download fails or is cancelled', 'The Download button is disabled'],
    causes: ['The release has not been published yet', 'No internet connection', 'The browser blocked or is waiting to confirm the download'],
    steps: ['Check that you are on the official Download Center.', 'Check your internet connection.', 'Confirm the Download button is enabled — if it says Unavailable, the release has not been published yet.', 'Look at your browser’s download notifications or prompts.', 'Retry from the official source.'],
    related: [{ label: 'Download Center', to: '/download' }],
  },
  {
    id: 'install-fails',
    category: 'installation',
    title: 'APK installation fails',
    description: 'Android shows an error or refuses to install MLAYA.',
    symptoms: ['“App not installed”', 'The install prompt does not appear', 'Installation stops part-way'],
    causes: ['Android version below the published minimum', 'Not enough storage', 'Incomplete or corrupted download'],
    steps: ['Check the documented Android requirement.', 'Free up storage space.', 'Confirm the download finished completely.', 'Compare the file’s SHA-256 with the published checksum, when available.', 'Read the exact Android error message.', 'Download the official APK again if the file may be corrupted.'],
    considerations: ['Uninstalling an existing MLAYA version may remove information stored on the device — only do so if you accept that.', 'Do not disable Google Play Protect or other security protections.'],
    related: [{ label: 'Installation Guide', to: '/download/installation' }, { label: 'Verify the APK', to: '/download/verification' }],
  },
  {
    id: 'app-does-not-load',
    category: 'loading',
    title: 'Application does not load',
    description: 'MLAYA opens to a blank, loading or error screen.',
    symptoms: ['Endless loading', 'Blank screen', 'An error message on launch'],
    causes: ['No or weak connection', 'A temporary service problem', 'An unsupported app version'],
    steps: ['Check your connection.', 'Close and reopen MLAYA.', 'Try again when the connection is better.', 'Confirm your installed version is the current published one.', 'If it persists, report it through the official support channel.'],
    related: [{ label: 'Getting Started', to: '/docs/getting-started' }],
  },
  {
    id: 'cannot-sign-in',
    category: 'sign-in',
    title: 'Unable to sign in',
    description: 'Sign-in fails or does not finish.',
    symptoms: ['Sign-in spinner never ends', 'An error after entering details', 'Google sign-in is missing'],
    causes: ['No connection', 'The sign-in method is not supported in your build', 'The account is not authorised'],
    steps: ['Check your connection.', 'Use a sign-in method your build actually shows.', 'Confirm your account is authorised.', 'Retry the sign-in process.', 'Contact support if it persists.'],
    considerations: ['Never send your password to anyone, including support.'],
    related: [{ label: 'Account Access', to: '/docs/account-access' }],
  },
  {
    id: 'incorrect-location',
    category: 'location',
    title: 'Incorrect location',
    description: 'Weather or spots are shown for the wrong place.',
    symptoms: ['“Current Location” is far off', 'Nearby spots are not nearby'],
    causes: ['Location services are off', 'MLAYA does not have location permission', 'A different place was selected by search'],
    steps: ['Turn on location services.', 'Check MLAYA’s location permission in Android Settings.', 'Confirm which destination is selected.', 'Refresh the information.', 'Reopen the app if needed.'],
    related: [{ label: 'Permissions', to: '/docs/permissions' }],
  },
  {
    id: 'weather-outdated',
    category: 'weather',
    title: 'Weather information is outdated',
    description: 'The readings look old.',
    symptoms: ['Last Update shows a long time ago', 'Values don’t match what you see outside'],
    causes: ['Viewing retained information offline', 'No refresh since reconnecting'],
    steps: ['Read Last Update.', 'Read Forecast Time — you may be looking at a different time.', 'Check your connection.', 'Tap Refresh.', 'For time-sensitive decisions, consult official weather advisories.'],
    related: [{ label: 'Data freshness', to: '/docs/weather#freshness' }],
  },
  {
    id: 'layer-unavailable',
    category: 'weather',
    title: 'Weather layer is unavailable',
    description: 'A map layer shows nothing.',
    symptoms: ['Blank overlay', 'Layer cannot be selected'],
    causes: ['The layer has no data for the chosen time', 'No connection', 'Not available in your build'],
    steps: ['Confirm the selected layer in Layers.', 'Move the timeline to another available time.', 'Check your connection.', 'Check whether your version includes the layer.', 'Report it if it persists.'],
    related: [{ label: 'Weather Guide', to: '/docs/weather' }],
  },
  {
    id: 'owner-missing',
    category: 'owner',
    title: 'Resort Owner features are missing',
    description: 'Tourist Arrival Prediction does not appear.',
    symptoms: ['No owner area', 'Only tourist features are shown'],
    causes: ['The account is not authorised as a Resort Owner', 'Your app version does not include owner features'],
    steps: ['Verify your account authorisation.', 'Confirm your installed version.', 'Review which features your role includes.', 'Contact official support if access is still missing.'],
    related: [{ label: 'Resort Owner Guide', to: '/docs/resort-owner-guide' }],
  },
  {
    id: 'offline-missing',
    category: 'offline',
    title: 'Offline information is missing',
    description: 'Nothing appears when you are offline.',
    symptoms: ['Empty screens offline', 'Saved items unavailable offline'],
    causes: ['The information was never opened while online', 'Your build does not retain it'],
    steps: ['Check that you opened the information while online.', 'Check whether your build supports retention.', 'Reconnect to the internet.', 'Reload the information.', 'Check the update timestamp.'],
    related: [{ label: 'Offline Access Guide', to: '/docs/offline-access' }],
  },
  {
    id: 'submission-fails',
    category: 'submission',
    title: 'Destination submission fails',
    description: 'Submit Spot does not go through.',
    symptoms: ['An error after Submit Spot', 'Nothing happens on submit'],
    causes: ['A required field is empty', 'No connection', 'Photo permission was denied'],
    steps: ['Fill in the required fields.', 'Check the location you entered.', 'Check photo permissions if you attached a photo.', 'Confirm you are online.', 'Submit again.', 'Report persistent errors.'],
    considerations: ['A failed submission has not been saved or published.'],
    related: [{ label: 'Add Spot', to: '/docs/destinations#add-spot' }],
  },
  {
    id: 'no-notifications',
    category: 'notifications',
    title: 'Not receiving notifications',
    description: 'No messages appear under the bell.',
    symptoms: ['Empty notifications list'],
    causes: ['Weather notifications are off in Settings', 'Android notification permission is off'],
    steps: ['Turn on weather notifications in Settings.', 'Check MLAYA’s notification permission in Android Settings.', 'Remember notifications are in-app messages; delivery is not guaranteed.'],
    related: [{ label: 'Notifications', to: '/docs/notifications' }],
  },
]

/** Help sub-pages and the categories they show. */
export const helpTopicPages: Record<'download' | 'account' | 'weather' | 'offline', { title: string; lead: string; categories: IssueCategory[] }> = {
  download: { title: 'Download & installation help', lead: 'Problems obtaining or installing the official APK.', categories: ['download', 'installation', 'loading'] },
  account: { title: 'Account & access help', lead: 'Sign-in and Resort Owner access problems.', categories: ['sign-in', 'owner'] },
  weather: { title: 'Weather & location help', lead: 'Outdated readings, missing layers and wrong locations.', categories: ['weather', 'location'] },
  offline: { title: 'Offline help', lead: 'Missing retained information and connectivity issues.', categories: ['offline', 'submission'] },
}

/**
 * FAQ grounded in the official user manual and verified screenshots. Where a
 * fact is unknown (versions, store listings), the answer says so. `home: true`
 * items appear on the homepage preview.
 */
export type FaqCategory = 'General' | 'Download & Installation' | 'Account & Access' | 'Weather' | 'Destinations' | 'Arrival Prediction' | 'Offline' | 'Safety & Privacy'
export type FaqItem = { id: string; category: FaqCategory; question: string; answer: string; link?: { label: string; to: string }; home?: boolean }

export const faqCategories: FaqCategory[] = ['General', 'Download & Installation', 'Account & Access', 'Weather', 'Destinations', 'Arrival Prediction', 'Offline', 'Safety & Privacy']

const f = (category: FaqCategory, id: string, question: string, answer: string, link?: FaqItem['link'], home?: boolean): FaqItem => ({ id, category, question, answer, link, home })

export const faqItems: FaqItem[] = [
  f('General', 'what', 'What is MLAYA?', 'MLAYA is a mobile weather and tourism planning application designed to support tourists and resort owners in Tandag City.', undefined, true),
  f('General', 'who', 'Who is MLAYA designed for?', 'Tourists exploring destinations, and resort owners reviewing information for operational planning.', undefined, true),
  f('General', 'coverage', 'Which locations does MLAYA cover?', 'MLAYA is designed around Tandag City, Surigao del Sur, Philippines. Search may return places elsewhere, but the app’s tourism focus is Tandag City.'),
  f('General', 'features', 'What features does MLAYA provide?', 'Weather Radar, Wind and Wave Forecasts, Cloud Cover, a forecast timeline, destination search, Spots, Saved, Route, Add Spot, Capture Moment, Tourist Arrival Prediction for authorised owners, offline access to retained data, notifications and settings. Availability depends on version, connectivity, permissions and account.', { label: 'All features', to: '/features' }),
  f('General', 'kind', 'Is MLAYA a weather app or a tourism planning app?', 'Both: it combines weather information with destination discovery and, for resort owners, arrival estimates — aimed at tourism planning rather than general forecasting.'),

  f('Download & Installation', 'where-apk', 'Where can I obtain the official APK?', 'From the official Download Center on this website once a release is published, or from the MLAYA development team. A public release has not yet been published here.', { label: 'Download Center', to: '/download' }, true),
  f('Download & Installation', 'android-versions', 'Which Android versions are supported?', 'The minimum Android version will be published with the first verified release. It is not yet available.', { label: 'Requirements', to: '/download/requirements' }),
  f('Download & Installation', 'install-permission', 'Why does Android ask for installation permission?', 'Android asks before installing apps from outside an app store. Grant it only to the browser or file manager you used for the official APK; you can revoke it afterwards.'),
  f('Download & Installation', 'how-install', 'How do I install the downloaded APK?', 'Open the downloaded file, review the prompt and tap Install. The Installation Guide walks through each step.', { label: 'Installation Guide', to: '/download/installation' }, true),
  f('Download & Installation', 'update', 'How do I update MLAYA?', 'An update process has not been documented yet. New releases will be listed under Release history.', { label: 'Release history', to: '/download/releases' }),
  f('Download & Installation', 'play', 'Is MLAYA available on Google Play?', 'Google Play availability has not been confirmed. Check the Download page for the current verified availability.', { label: 'Download page', to: '/download' }, true),
  f('Download & Installation', 'ios', 'Is there an iOS version?', 'No iOS version has been published. MLAYA is distributed for Android.'),

  f('Account & Access', 'access', 'How do I access my account?', 'Sign in or follow the registration instructions in the app.', { label: 'Account Access', to: '/docs/account-access' }),
  f('Account & Access', 'google', 'Can I sign in using Google?', 'The manual says to use Google authentication if supported — check whether your installed build offers it.'),
  f('Account & Access', 'roles', 'What are the Tourist and Resort Owner roles?', 'Tourists use weather and destination features. Resort Owners can additionally use Tourist Arrival Prediction when their account is authorised.'),
  f('Account & Access', 'owner-missing', 'Why are Resort Owner features unavailable?', 'Your account may not be authorised as a Resort Owner, or your app version may not include owner features.', { label: 'Account help', to: '/help/account' }),
  f('Account & Access', 'cant-sign-in', 'What should I do if I cannot sign in?', 'Check your connection, use a supported sign-in method, confirm your account is authorised and retry. Never share your password.', { label: 'Sign-in troubleshooting', to: '/help/account' }),

  f('Weather', 'check-weather', 'How do I check weather conditions?', 'Open the dashboard and read Precipitation, Temperature, Last Update and Forecast Time. Tap Refresh if needed.', { label: 'Weather Guide', to: '/docs/weather' }, true),
  f('Weather', 'radar', 'What is Weather Radar?', 'The default map layer, showing precipitation and temperature for the selected location.'),
  f('Weather', 'wind', 'How do I access Wind Forecast?', 'Tap Layers and choose Wind Forecast, then use Timeline to change the time.'),
  f('Weather', 'wave', 'How do I access Wave Forecast?', 'Tap Layers and choose Wave Forecast.'),
  f('Weather', 'layer', 'How do I select another weather layer?', 'Tap Layers and pick Weather Radar, Wind Forecast, Wave Forecast or Cloud Cover.'),
  f('Weather', 'last-update', 'What does Last Update mean?', 'How long ago the shown information was retrieved — for example “Just now” or “1m ago”.'),
  f('Weather', 'forecast-time', 'What does Forecast Time mean?', 'The time the readings describe. It changes as you move the timeline.'),
  f('Weather', 'refresh', 'How do I refresh available information?', 'Make sure you are online and tap Refresh, then check that Last Update changed.'),

  f('Destinations', 'search', 'How do I search for a destination?', 'Tap the search icon, enter a place name and select the correct result.'),
  f('Destinations', 'save', 'How do I save a destination?', 'Tap Save on a spot.', undefined, true),
  f('Destinations', 'revisit', 'How do I revisit a saved location?', 'Open Saved and tap Visit. Tap Delete to remove it.'),
  f('Destinations', 'route', 'How do I use the Route action?', 'Tap Route on a spot for available directions. The routing details depend on your build.'),
  f('Destinations', 'add', 'How do I add a destination?', 'Tap Add Spot, enter the name, category, description and location, add a photo and tap Submit Spot while online.', { label: 'Add Spot', to: '/docs/destinations#add-spot' }),
  f('Destinations', 'photo', 'How do I attach a destination photograph?', 'In Add Spot, tap Gallery to choose a photo or Camera to take one.'),

  f('Arrival Prediction', 'who-arrivals', 'Who can access tourist arrival estimates?', 'Authorised Resort Owner accounts, subject to implementation in your build.'),
  f('Arrival Prediction', 'what-arrivals', 'What does a tourist arrival forecast represent?', 'An estimate of possible visitor demand for a future period and area, to support planning.', { label: 'Arrival Prediction Guide', to: '/docs/arrival-prediction' }, true),
  f('Arrival Prediction', 'guaranteed', 'Are forecasts guaranteed?', 'No. Estimates are not reservations or guaranteed visitor counts.'),
  f('Arrival Prediction', 'city-wide', 'Can city-wide estimates represent individual resorts?', 'No — unless resort-level forecasts are specifically supported by the app.'),
  f('Arrival Prediction', 'interpret', 'How should resort owners interpret the results?', 'As one input alongside bookings and visitor records. Refresh before decisions and compare with actual arrivals afterwards.'),

  f('Offline', 'offline', 'Can MLAYA operate without internet?', 'Previously retained information may be available offline. New searches, forecasts, map information and submissions may require internet.', { label: 'Offline Access Guide', to: '/docs/offline-access' }, true),
  f('Offline', 'live', 'Is offline weather information live?', 'No. Offline information is not live — check its update time.'),
  f('Offline', 'maps', 'Why are some maps unavailable offline?', 'Map information depends on what was retained while connected.'),
  f('Offline', 'submit-offline', 'Can I submit a destination while offline?', 'The manual says to submit spots online, so submissions generally require a connection.'),
  f('Offline', 'refresh-offline', 'How do I refresh retained information?', 'Reconnect, reload or refresh, and check that the timestamp updated.'),

  f('Safety & Privacy', 'safe', 'Can MLAYA guarantee safe outdoor activities?', 'No. Weather and activity information is advisory. Consult official weather and safety advisories before outdoor or marine activities.', undefined, true),
  f('Safety & Privacy', 'location', 'Why does the app request location access?', 'For location-based weather and nearby spots.', { label: 'Permissions', to: '/docs/permissions' }),
  f('Safety & Privacy', 'photos', 'Why does the app request photo permissions?', 'To attach a photo when you add a spot.'),
  f('Safety & Privacy', 'manage', 'How can I manage app permissions?', 'In Android Settings → Apps → MLAYA → Permissions.'),
  f('Safety & Privacy', 'support', 'Where can I obtain support?', 'Start with the Help Center and troubleshooting guides. A public support contact has not yet been published.', { label: 'Help Center', to: '/help' }, true),
]

export const homeFaq = faqItems.filter((q) => q.home)

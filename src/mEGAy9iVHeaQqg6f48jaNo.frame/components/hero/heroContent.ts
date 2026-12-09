/**
 * Homepage hero content — pure data, no React, so it can be tested with node --test.
 * Every device shows a real MLAYA screenshot (keys of `screenshots`); callout text
 * describes only what that screenshot visibly contains.
 */
import { screenshots } from '../../../shared/data/screenshots.ts'

export type ScreenshotKey = keyof typeof screenshots
export type CalloutIcon = 'spots' | 'radar' | 'timeline'
export type DevicePosition = 'left' | 'center' | 'right'

export const heroCopy = {
  eyebrow: 'Weather intelligence for tourism',
  /** Preserved verbatim; split for typographic emphasis only. */
  headline: [
    { lead: 'Explore with', key: 'confidence.' },
    { lead: 'Plan with', key: 'intelligence.' },
  ],
  lead:
    'Discover destinations, understand changing weather conditions, and prepare for your next adventure with MLAYA — your mobile companion for more informed tourism experiences and resort planning in Tandag City.',
  primaryCta: { label: 'Download for Android', to: '/download' },
  secondaryCta: { label: 'Explore Features', to: '/features' },
  caption: 'Actual MLAYA screens: outdoor spots, weather dashboard and forecast timeline. Values are from the moment of capture, not live data.',
} as const

/** Full headline text as read by assistive technology and search engines. */
export const headlineText = heroCopy.headline.map((l) => `${l.lead} ${l.key}`).join(' ')

/** Area of the screenshot a callout refers to, in percent of the screen (measured on the 1080 × 2460 capture). */
export type ScreenRegion = { top: number; left: number; width: number; height: number }

export type HeroDevice = {
  position: DevicePosition
  screenshot: ScreenshotKey
  callout: { icon: CalloutIcon; label: string; detail: string }
  region: ScreenRegion
}

/** Left → right, matching reading order of the callouts beneath the phones. */
export const heroDevices: HeroDevice[] = [
  {
    position: 'left',
    screenshot: 'spots',
    callout: { icon: 'spots', label: 'Outdoor Spots', detail: 'Activities and current conditions' },
    // Activity filters through the spot card's weather and suitability note
    region: { top: 21.5, left: 3, width: 94, height: 46 },
  },
  {
    position: 'center',
    screenshot: 'dashboard',
    callout: { icon: 'radar', label: 'Weather Radar', detail: 'Precipitation and temperature' },
    // Weather Radar card: precipitation, temperature, last update, forecast time
    region: { top: 12.5, left: 5, width: 91, height: 31 },
  },
  {
    position: 'right',
    screenshot: 'timeline',
    callout: { icon: 'timeline', label: 'Forecast Timeline', detail: 'Step through forecast times' },
    // Forecast timeline sheet: time, slider, temperature and wind summary
    region: { top: 65, left: 0, width: 100, height: 27.5 },
  },
]

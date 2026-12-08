/**
 * Centralised Android release configuration — the ONLY place release data
 * lives. Every download button, release panel, QR code, checksum and the
 * release history read from here.
 *
 * Status today: no verified APK has been supplied, so `releases` is empty and
 * `latestRelease` is null. To publish, add one entry with values taken from
 * the actual signed APK (never estimated) and an approved HTTPS URL.
 */
export type ReleaseChannel = 'stable' | 'beta'
export type ReleaseStatus = 'current' | 'archived' | 'unavailable' | 'deprecated'

export type Release = {
  appName: string
  versionName: string
  versionCode?: number
  releaseDate: string // ISO date, e.g. "2026-10-01"
  apkUrl: string // approved HTTPS URL of the exact file
  apkFileName: string
  fileSizeBytes: number
  minAndroid: { label: string; apiLevel: number } // from the APK's minSdk
  targetAndroid?: { label: string; apiLevel: number }
  architectures?: string[]
  packageName?: string
  channel?: ReleaseChannel // only when officially designated
  status: ReleaseStatus
  sha256?: string // of the exact distributed file
  notes?: { features?: string[]; improvements?: string[]; fixes?: string[]; knownIssues?: string[]; compatibility?: string[] }
}

/** Verified releases, newest first. Empty until a release is published. */
export const releases: Release[] = []

export const latestRelease: Release | null = releases.find((r) => r.status === 'current') ?? null

/** Sanity checks before a URL is ever offered as a download. */
export type ReleaseValidation = { ok: true; release: Release } | { ok: false; reason: 'none' | 'invalid-url' | 'insecure-url' }

export function validateRelease(r: Release | null = latestRelease): ReleaseValidation {
  if (!r) return { ok: false, reason: 'none' }
  try {
    const u = new URL(r.apkUrl)
    if (u.protocol !== 'https:') return { ok: false, reason: 'insecure-url' }
  } catch {
    return { ok: false, reason: 'invalid-url' }
  }
  return { ok: true, release: r }
}

export const releaseProblemText: Record<'none' | 'invalid-url' | 'insecure-url', string> = {
  none: 'The official MLAYA package has not yet been published through this website.',
  'invalid-url': 'The configured download address is not a valid URL, so the download has been disabled.',
  'insecure-url': 'The configured download address does not use HTTPS, so the download has been disabled.',
}

export const formatBytes = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`)

/**
 * Centralised MLAYA site configuration.
 *
 * Every value that has not been verified by the MLAYA team is `null`.
 * Components read these values and render an honest "not yet available"
 * state instead of inventing metadata. Fill them in as they are confirmed.
 */
export const siteConfig = {
  productName: 'MLAYA',
  tagline: 'Explore. Forecast. Plan.',
  description:
    'A weather intelligence and tourism planning application for Tandag City — weather radar, wind and wave forecasts, destination discovery, tourist arrival estimates and offline access to retained data.',
  coverage: 'Tandag City, Surigao del Sur, Philippines',
  coverageShort: 'Tandag City, Surigao del Sur',

  /** Public website URL. */
  websiteUrl: null as string | null,

  /** Android release data lives in shared/config/releases.ts. */

  /**
   * User manual PDF. MLAYA-USER-MANUAL.pdf was referenced but has not been
   * added as a deployable asset, so this stays null and the viewer shows a
   * missing-asset state. Set the hosted HTTPS URL and page count once uploaded.
   */
  manual: {
    pdfUrl: null as string | null,
    pageCount: null as number | null,
  },

  /** Support channel. The manual refers to "the official project communication channel"; no address is published yet. */
  supportEmail: null as string | null,

  /** Only verified accounts belong here. */
  social: [] as { label: string; href: string }[],

  /** Team and affiliations live in shared/data/team.ts; support settings in shared/config/support.ts. */

  /** Copyright holder — awaiting confirmation, so the notice names the product only. */
  copyrightHolder: null as string | null,
  copyrightYear: new Date().getFullYear(),

  disclaimer:
    'Weather information and tourist arrival forecasts are intended for planning and informational purposes. Always consult official weather and safety advisories before undertaking outdoor or marine activities.',
}

export type SiteConfig = typeof siteConfig

/** Download Center URL for QR codes and sharing — needs the verified website URL. */
export const downloadPageUrl = () => (siteConfig.websiteUrl ? new URL('/download', siteConfig.websiteUrl).toString() : null)
export const isManualPdfAvailable = () => Boolean(siteConfig.manual.pdfUrl)

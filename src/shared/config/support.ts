import { siteConfig } from './site'

/**
 * Support configuration. No support backend is approved and no public channel
 * has been published, so every form on the site prepares text locally and
 * says plainly that nothing is sent. To go live, set `channels` and/or
 * `submissionEndpoint` (an approved server endpoint — never a private key).
 */
export type SupportChannel = { label: string; href: string; kind: 'email' | 'social' | 'web' }

export const supportConfig = {
  channels: [...(siteConfig.supportEmail ? [{ label: siteConfig.supportEmail, href: `mailto:${siteConfig.supportEmail}`, kind: 'email' as const }] : []), ...siteConfig.social.map((s) => ({ ...s, kind: 'social' as const }))] as SupportChannel[],
  /** Approved HTTPS endpoint for contact/feedback/issue submissions. Null = local preparation only. */
  submissionEndpoint: null as string | null,
  /** Only set if officially established. */
  hours: null as string | null,
  responseTime: null as string | null,
  inquiryTypes: ['Application Support', 'Download and Installation', 'Account and Access', 'Feature Questions', 'Bug Reports', 'Feature Suggestions', 'Research and Project Inquiries', 'General Feedback'],
}

export const hasSupportChannel = () => supportConfig.channels.length > 0
export const canSubmit = () => Boolean(supportConfig.submissionEndpoint)

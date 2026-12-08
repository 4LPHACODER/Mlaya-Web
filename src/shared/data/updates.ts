/**
 * Announcements registry. EMPTY until official announcements are approved.
 * Application releases are NOT duplicated here — the Updates page merges in
 * `releases` from shared/config/releases.ts so there is one source of truth.
 */
export type UpdateCategory = 'Application Release' | 'Feature Update' | 'Improvement' | 'Bug Fix' | 'Documentation Update' | 'Project Announcement' | 'Maintenance Notice'

export const updateCategories: UpdateCategory[] = ['Application Release', 'Feature Update', 'Improvement', 'Bug Fix', 'Documentation Update', 'Project Announcement', 'Maintenance Notice']

export type Announcement = {
  slug: string
  title: string
  category: Exclude<UpdateCategory, 'Application Release'>
  date: string // ISO publication date
  summary: string
  body: string[]
  version?: string
  image?: { src: string; alt: string }
  links?: { label: string; to: string }[]
}

export const announcements: Announcement[] = []

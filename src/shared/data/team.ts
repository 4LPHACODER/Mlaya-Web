/**
 * Development team registry. EMPTY until the MLAYA team supplies approved
 * names, roles, photos and links. Never add placeholder or AI-generated
 * profiles here — the Team page shows an honest unavailable state instead.
 */
export type TeamMember = {
  name: string
  role: string
  photo?: { src: string; alt: string } // approved photo only
  affiliation?: string // verified only
  bio?: string // approved text only
  contributions?: string[]
  links?: { label: string; href: string }[]
}

export const team: TeamMember[] = []

/** Verified institutional affiliations, with approved logos. Empty until confirmed. */
export const affiliations: { name: string; logo?: string; href?: string }[] = []

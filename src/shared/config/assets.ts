/**
 * Asset registry for branding, documentation and imagery. Application
 * screenshots live in shared/data/screenshots.ts with their metadata.
 */
export const assets = {
  branding: {
    /**
     * Official MLAYA logo, as supplied (1024² PNG), self-hosted at 512² for its largest
     * on-screen size (~128 CSS px at 3× density). Never recoloured or redrawn.
     */
    logo: '/brand/mlaya-logo-512.jpg',
    logoWebp: '/brand/mlaya-logo-512.webp',
  },
  manual: {
    /** USER_MANUAL_1.png — About, Help & Offline, Cover (1509 × 1071). */
    spreadOne: 'https://cdn.magicpatterns.com/uploads/fd4aQCmkyXbaBgpSdfMkwd/USER_MANUAL_1.png',
    /** USER_MANUAL_2.png — Getting Started, Tourist Guide, Resort Owner Guide (1509 × 1071). */
    spreadTwo: 'https://cdn.magicpatterns.com/uploads/jxXv74NWXDy1auLw8JkmZC/USER_MANUAL_2.png',
    width: 1509,
    height: 1071,
  },
  /**
   * Representative photography. These are NOT photographs of Tandag City or
   * of any specific destination or resort, and are always captioned as such.
   * Replace with verified local photography when supplied.
   */
  photos: {
    coast: {
      src: 'https://cdn.magicpatterns.com/patterns/generated-images/9c2d6d44-95a1-4e9e-92ba-a03b67846b0a.jpg',
      width: 928,
      height: 1152,
      alt: 'A quiet tropical shoreline at dawn with outrigger boats on the sand and palm-covered hills.',
    },
    resort: {
      src: 'https://cdn.magicpatterns.com/patterns/generated-images/08440845-7c04-4a07-830c-234fe2078ba4.jpg',
      width: 928,
      height: 1152,
      alt: 'A small beachfront cottage veranda prepared for the day with stacked chairs, folded towels and supply crates.',
    },
  },
} as const

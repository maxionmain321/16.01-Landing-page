/**
 * Third-party profiles a skeptic can check us on (MAX-738, "is Maxionlabs legit"). Read by /reviews, the /about
 * "Verify us" block and the Organization sameAs in app/layout.tsx and content/about.tsx, so the four links never drift.
 *
 * Every profile is our own listing. Status per OPS SOPs/directory-listings.md and the MAX-738 comments:
 *   Clutch      filled in and read back 2026-11-21, 0 reviews (review link provider_id=2774878)
 *   G2          approved 2026-11-19, public page opened in Chrome 2026-11-21, 0/5 (0)
 *   Crunchbase  live 2026-11-19
 *   Trustpilot  claimed and filled 2026-12-18 (logo, description, categories, contact), 0 reviews
 *   Sortlist    removed 2026-12-13: the profile URL returns 404 (SEO Desk, 2026-12-10)
 * Ratings are never shown here. When a profile has reviews, the page says how many and links them, nothing more.
 */

export type Profile = { name: string; url: string; what: string }

export const PROFILES: Profile[] = [
  { name: 'Clutch', url: 'https://clutch.co/profile/maxionlabs', what: 'Agency profile, reviews open' },
  { name: 'G2', url: 'https://www.g2.com/products/maxionlabs/reviews', what: 'Service provider profile, reviews open' },
  { name: 'Trustpilot', url: 'https://www.trustpilot.com/review/maxionlabs.com', what: 'Business profile, reviews open' },
  { name: 'Crunchbase', url: 'https://www.crunchbase.com/organization/maxionlabs', what: 'Company record' },
]

export const PROFILE_URLS = PROFILES.map((p) => p.url)

/** Max's X account (@maxmaxionlabs). In Organization and Person sameAs only, not a review profile. */
export const X_URL = 'https://x.com/maxmaxionlabs'
/** Organization sameAs: the review/record profiles plus X. Never the landscaping subdomain (insurance only, Max 2026-12-13). */
export const ORG_SAME_AS = [...PROFILE_URLS, X_URL]

/** The footer location line, rendered byte for byte by HomeFooter. Madrid everywhere (Max, 2026-12-13); no street on file. */
export const ENTITY_LINE = 'Madrid, Spain. Payments processed through Stripe.'

/** Maxionlabs the agency was founded February 2026; before that Max freelanced (Max, 2026-11-21, MAX-738). */
export const FOUNDED = 'February 2026'
/** ISO form for Organization foundingDate in JSON-LD. */
export const FOUNDING_DATE = '2026-02'

/** Where Maxionlabs is based (Max, 2026-11-21, MAX-738). The footer says the same (Max, 2026-12-13: "madrid all"). */
export const BASED_IN = 'Madrid, Spain'
/** schema.org PostalAddress for the Organization node (app/layout.tsx and content/about.tsx share the /#org @id). */
export const ORG_ADDRESS = { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' } as const

/** The one Clutch review, as read live on 2026-12-13 (MAX-916). /reviews table and the Company facts block both read this. */
export const CLUTCH_REVIEW = {
  reviews: '1',
  rating: '5.0',
  reviewer: 'Anisa Ahmed, Growth & Revenue Strategy Manager, BlueSteps',
  date: '24 November 2026',
} as const

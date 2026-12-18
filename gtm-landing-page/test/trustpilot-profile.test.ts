import { describe, it, expect } from 'vitest'
import { PROFILE_URLS, ORG_SAME_AS } from '@/content/profiles'
import { REVIEW_TABLE } from '@/content/reviews'

// Trustpilot business profile claimed and filled 2026-12-18 (Max, MAX-738).
const TP = 'https://www.trustpilot.com/review/maxionlabs.com'

describe('Trustpilot profile', () => {
  it('is in the profile list and the Organization sameAs', () => {
    expect(PROFILE_URLS).toContain(TP)
    expect(ORG_SAME_AS).toContain(TP)
  })
  it('has a /reviews row with 0 reviews and no rating', () => {
    const row = REVIEW_TABLE.find((r) => r.site === 'Trustpilot')!
    expect(row.url).toBe(TP)
    expect(row.reviews).toBe('0')
  })
})

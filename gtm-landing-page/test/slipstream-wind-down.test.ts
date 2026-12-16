import { describe, it, expect } from 'vitest'
import { findCase } from '@/content/case-studies'

// Max 2026-12-16: Slipstream said only that they are winding down, never why. No reason on the page.
describe('slipstream result page wind-down wording', () => {
  const text = JSON.stringify(findCase('slipstream-engineering'))
  it('states no unverified reason for the wind-down', () => {
    expect(text).not.toContain('better opportunity')
    expect(text).not.toMatch(/chase a/i)
  })
  it('still says the founders decided to wind the business down', () => {
    expect(text).toContain('decided to wind the business down')
  })
})

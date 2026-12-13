import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import AboutPage from '@/app/about/page'
import ReviewsPage from '@/app/reviews/page'
import { COMPANY_FACTS, TRUST_QA, FOUNDER, WHO_WE_SERVE } from '@/content/company-facts'
import { FOUNDED, BASED_IN, CLUTCH_REVIEW, PROFILES } from '@/content/profiles'
import { VERIFY_FACTS, UPDATED as ABOUT_UPDATED, UPDATED_LABEL as ABOUT_LABEL } from '@/content/about'
import { REVIEW_TABLE, UPDATED as REV_UPDATED, UPDATED_LABEL as REV_LABEL } from '@/content/reviews'

function block(Page: () => React.ReactElement) {
  const { container } = render(<Page />)
  const el = container.querySelector('[data-testid="company-facts"]')
  return { container, el, html: el?.innerHTML ?? '' }
}

describe('Company facts block (MAX-917)', () => {
  const about = block(AboutPage as never)
  const reviews = block(ReviewsPage as never)

  it('renders on /about and /reviews with identical markup', () => {
    expect(about.el).not.toBeNull()
    expect(reviews.el).not.toBeNull()
    expect(about.html).toBe(reviews.html)
  })

  it('every fact matches its source constant', () => {
    const t = about.el!.textContent ?? ''
    expect(t).toContain(FOUNDED)
    expect(t).toContain(BASED_IN)
    expect(t).toContain(FOUNDER)
    expect(t).toContain(WHO_WE_SERVE)
    expect(FOUNDED).toBe('February 2026')
    expect(BASED_IN).toBe('Madrid, Spain')
    expect(VERIFY_FACTS.find((f) => f.label === 'Founder')!.value).toBe(FOUNDER)
    expect(COMPANY_FACTS.map((f) => f.label)).toEqual(['Founded', 'Founder', 'Based in', 'Who we serve', 'Verify us'])
    for (const p of PROFILES) expect(about.el!.querySelector(`a[href="${p.url}"]`), p.name).not.toBeNull()
  })

  it('the Clutch answer matches the /reviews table row', () => {
    const row = REVIEW_TABLE.find((r) => r.site === 'Clutch')!
    expect(row.reviews).toBe(CLUTCH_REVIEW.reviews)
    expect(row.rating).toBe(CLUTCH_REVIEW.rating)
    expect(row.detail).toContain(CLUTCH_REVIEW.date)
    const qa = TRUST_QA.find((x) => x.q === 'What do clients say?')!
    expect(qa.a).toContain('Clutch has 1 review, rated 5.0 by Anisa Ahmed of BlueSteps, dated 24 November 2026')
  })

  it('answers references with "References on request." and Maxion Research in two sentences', () => {
    expect(TRUST_QA.find((x) => x.q === 'Can I talk to a client?')!.a).toBe('References on request.')
    const mr = TRUST_QA.find((x) => x.q === 'Is Maxionlabs the same as Maxion Research?')!
    expect(mr.a).toBe('No. Different company, different business.')
    expect(about.el!.textContent).toContain('Is Maxionlabs the same as Maxion Research?')
  })

  it('adds no price, rate, guarantee or payment terms, and no em dashes', () => {
    const t = about.el!.textContent ?? ''
    expect(t).not.toMatch(/\$\d|guarantee|refund|per month|a month|upfront|Stripe|cancel/i)
    expect(t).not.toContain('—')
  })

  it('pages that changed carry the same Updated date in visible text and dateModified', () => {
    expect(ABOUT_UPDATED).toBe('2026-12-13')
    expect(ABOUT_LABEL).toBe('December 2026')
    expect(REV_UPDATED).toBe('2026-12-13')
    expect(REV_LABEL).toBe('December 2026')
  })
})

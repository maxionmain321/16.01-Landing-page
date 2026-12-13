import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Home from '@/app/page'
import PricingPage from '@/app/pricing/page'
import ReviewsPage from '@/app/reviews/page'
import TermsPage from '@/app/terms/page'
import { PAY_SENTENCE } from '@/lib/pricing-copy'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

// MAX-920: Max picked option 4 on 2026-12-13, one sentence, verbatim, everywhere.
const MAX_SENTENCE =
  'Paid upfront monthly through Stripe, $4,725 a month, month to month, cancel any month, and every meeting we come in short is credited, with any credit we owe you paid back in cash if you cancel.'
const OLD = ['Money back for every', 'taken off your next invoice', 'money-back guarantee']
const pub = (f: string) => readFileSync(join(__dirname, '..', 'public', f), 'utf8')

describe('the one approved payment and guarantee sentence (MAX-920)', () => {
  it('is exactly Max\'s wording', () => {
    expect(PAY_SENTENCE).toBe(MAX_SENTENCE)
  })
  const pages: [string, () => React.ReactElement][] = [
    ['/', () => <Home />],
    ['/pricing', () => <PricingPage />],
    ['/reviews', () => <ReviewsPage />],
    ['/terms', () => <TermsPage />],
  ]
  for (const [path, el] of pages) {
    it(`${path} carries the sentence and none of the old wording`, () => {
      const t = (render(el()).container.textContent ?? '').replace(/\s+/g, ' ')
      expect(t).toContain(MAX_SENTENCE)
      for (const o of OLD) expect(t.toLowerCase(), `${path} has "${o}"`).not.toContain(o.toLowerCase())
    })
  }
  it('is in llms.txt and the markdown copies, with no old wording', () => {
    for (const f of ['llms.txt', 'index.md', 'pricing.md', 'reviews.md'])
      expect(pub(f).replace(/\s+/g, ' '), f).toContain(MAX_SENTENCE)
    for (const f of ['llms.txt', 'llms-full.txt', 'index.md', 'pricing.md', 'reviews.md'])
      for (const o of OLD) expect(pub(f).toLowerCase(), `${f} has "${o}"`).not.toContain(o.toLowerCase())
  })
})

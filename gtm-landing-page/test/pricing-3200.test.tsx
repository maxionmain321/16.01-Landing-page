import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import PricingPage, { metadata } from '@/app/pricing/page'
import { allPages } from '@/lib/site-pages'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

// Max 2026-12-18 (MAX-864; was 2,880 / 360 from 2026-12-16): 400 per qualified meeting held, plans start at 3,200 a month for 8, 400 back per miss; larger plan 6,000 for 15.
const TITLE = 'Maxionlabs pricing: from $3,200 a month, how it compares'
const META =
  'Plans start at $3,200 a month, month to month, for 8 qualified sales meetings held. $400 back per miss. Compared with a producer, leads or a setter.'
const RETIRED = ['4,725', '$315', '$2,250', '450 each', '12 in month one']

const norm = (s: string) => s.replace(/\s+/g, ' ')
const llms = () => norm(readFileSync(join(__dirname, '..', 'public', 'llms.txt'), 'utf8'))
const pricing = () => norm(render(<PricingPage />).container.textContent ?? '')

describe('the one public plan: 3,200 a month, 8 meetings, 400 back per miss', () => {
  it('/pricing carries the new plan', () => {
    const t = pricing()
    for (const s of ['3,200', '8 qualified', '$400']) expect(t, `/pricing lacks ${s}`).toContain(s)
  })
  it('/llms.txt carries the new plan', () => {
    const t = llms()
    for (const s of ['3,200', '8 qualified', '400']) expect(t, `llms.txt lacks ${s}`).toContain(s)
  })
  it('both carry the larger plan: 6,000 a month for 15, the same 400 a meeting (Max 2026-12-18)', () => {
    expect(pricing()).toContain('$6,000 a month for 15')
    expect(llms()).toContain('6,000 USD a month for 15 qualified sales meetings held a month')
  })
  it('/pricing and llms.txt carry none of the retired plan', () => {
    const p = pricing()
    const l = llms()
    for (const r of RETIRED) {
      expect(p, `/pricing has ${r}`).not.toContain(r)
      expect(l, `llms.txt has ${r}`).not.toContain(r)
    }
  })
  it('title and meta are Max-approved blocks', () => {
    expect(metadata.title).toBe(TITLE)
    expect(metadata.description).toBe(META)
    const sp = allPages().find((p) => p.path === '/pricing')
    expect(sp?.title).toBe(TITLE)
    expect(sp?.description).toBe(META)
  })
})

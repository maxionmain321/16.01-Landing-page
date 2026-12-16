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

// Max 2026-12-16 (decided by Fable 5.2, MAX-948 floor): the one public plan is 2,880 a month, 8 qualified meetings, 360 back per miss.
const TITLE = 'Maxionlabs pricing: from $2,880 a month, how it compares'
const META =
  'Plans start at $2,880 a month, month to month, for 8 qualified sales meetings held. $360 back per miss. Compared with a producer, leads or a setter.'
const RETIRED = ['4,725', '$315', '$2,250', '450 each', '12 in month one']

const norm = (s: string) => s.replace(/\s+/g, ' ')
const llms = () => norm(readFileSync(join(__dirname, '..', 'public', 'llms.txt'), 'utf8'))
const pricing = () => norm(render(<PricingPage />).container.textContent ?? '')

describe('the one public plan: 2,880 a month, 8 meetings, 360 back per miss', () => {
  it('/pricing carries the new plan', () => {
    const t = pricing()
    for (const s of ['2,880', '8 qualified', '$360']) expect(t, `/pricing lacks ${s}`).toContain(s)
  })
  it('/llms.txt carries the new plan', () => {
    const t = llms()
    for (const s of ['2,880', '8 qualified', '360']) expect(t, `llms.txt lacks ${s}`).toContain(s)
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

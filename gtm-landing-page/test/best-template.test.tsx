import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { BEST_PAGES } from '@/content/answers/best-pages'
import { CONTENT as LEAD_GEN } from '@/content/answers/best-lead-generation-companies-commercial-insurance'
import { CONTENT as SDR } from '@/content/answers/best-outsourced-sdr-companies'
import { CONTENT as BEST_COMPANIES } from '@/content/answers/best-appointment-setting-companies'
import { CONTENT as ABSTRAKT } from '@/content/answers/abstrakt-alternative'
import { CONTENT as CFE } from '@/content/answers/cfe-marketing-alternative'
import { CONTENT as LEADSUREX } from '@/content/answers/leadsurex-alternative'
import { CONTENT as GETINSURELEADS } from '@/content/answers/getinsureleads-alternative'
import { CONTENT as LEAD_ORCHARD } from '@/content/answers/lead-orchard-alternative'
import { CONTENT as QCS } from '@/content/answers/quality-contact-solutions-alternative'
import { CONTENT as APTIX } from '@/content/answers/aptix-technology-alternative'
import { CONTENT as SETS } from '@/content/answers/sets-and-shows-alternative'
import { BEST_LINKS, ALT_LINKS } from '@/content/answers/compare-links'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * The shared template of the pages AI answers cite for these queries (MAX-738, Max 2026-12-13, structure copied from CFE
 * Marketing's /best/ and /abstrakt-alternative pages, our own facts kept): two visible dates, a numbered provider list before
 * the table, a five-bullet "what to confirm" section, a long FAQ, and the Compare providers and Keep reading blocks.
 */

const BEST = [
  ...BEST_PAGES.map((b) => b.CONTENT),
  LEAD_GEN,
  SDR,
  BEST_COMPANIES,
]
const ALTS = [ABSTRAKT, CFE, LEADSUREX, GETINSURELEADS, LEAD_ORCHARD, QCS, APTIX, SETS]

const words = (s: string) => s.split(/\s+/).filter(Boolean).length
const BANNED = /best rated|most proven|highest rated|best overall|number one|\btop \d+\b|lowest price/i
const RIVAL_FITS = /fits better|better fit|Where another provider|Choose [A-Z][^.]{0,40} if|when [A-Z][\w ]{0,30} may fit/i

describe.each([
  ['/best/ and best-companies pages', BEST, 9, '2026-12-13'],
  ['alternative pages', ALTS, 7, '2026-12-13'],
] as const)('%s', (_name, pages, minFaq, read) => {
  it.each(pages.map((p) => [p.path!, p] as const))('%s shows Updated and Sources reviewed, with Updated equal to dateModified', (path, content) => {
    const { container } = render(<AnswerPage {...content} />)
    const text = container.querySelector('article')!.textContent ?? ''
    expect(text).toContain(`Updated ${content.updated}`)
    expect(text).toContain(`Sources reviewed ${read}`)
    expect(content.sourcesReviewed).toBe(read)
    const ld = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent ?? '{}')
    expect(ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'Article').dateModified).toBe(content.updated)
    expect(path.length).toBeGreaterThan(1)
  })

  it.each(pages.map((p) => [p.path!, p] as const))('%s has exactly five "what to confirm" bullets and no rival recommendation', (_p, content) => {
    const { container } = render(<AnswerPage {...content} />)
    const sec = container.querySelector('section#confirm')!
    expect(sec).not.toBeNull()
    expect(sec.querySelector('h2')!.textContent).toMatch(/^What to confirm (before choosing a provider|with either provider)$/)
    expect(sec.querySelectorAll('li')).toHaveLength(5)
    const t = container.querySelector('article')!.textContent ?? ''
    expect(sec.textContent).not.toMatch(RIVAL_FITS)
    expect(t).not.toMatch(BANNED)
    expect(t).not.toMatch(/—|–/)
  })

  it.each(pages.map((p) => [p.path!, p] as const))('%s has enough FAQ questions, none repeated on another page', (path, content) => {
    expect(content.faq.length).toBeGreaterThanOrEqual(minFaq)
    const others = [...BEST, ...ALTS].filter((p) => p !== content).flatMap((p) => p.faq.map((f) => f.q))
    for (const f of content.faq) expect(others, `${path}: ${f.q}`).not.toContain(f.q)
    expect(new Set(content.faq.map((f) => f.q)).size).toBe(content.faq.length)
  })

  it.each(pages.map((p) => [p.path!, p] as const))('%s carries the Compare providers and Keep reading blocks', (path, content) => {
    const { container } = render(<AnswerPage {...content} />)
    const block = container.querySelector('[data-testid="related-block"]')!
    expect(block).not.toBeNull()
    expect(block.querySelector('nav[aria-label="Compare providers"] h2')!.textContent).toBe('Compare providers')
    expect(block.querySelector('nav[aria-label="Keep reading"] h2')!.textContent).toBe('Keep reading')
    const compare = [...block.querySelectorAll('nav[aria-label="Compare providers"] a')].map((a) => a.getAttribute('href'))
    const siblings = [...BEST_LINKS, ...ALT_LINKS].map((l) => l.path).filter((p) => p !== path)
    expect(compare).toEqual(siblings)
    const read = block.querySelectorAll('nav[aria-label="Keep reading"] a')
    expect(read.length).toBeGreaterThanOrEqual(2)
    expect(read.length).toBeLessThanOrEqual(3)
  })
})

describe('the numbered provider list on every /best/ page and the best-companies page', () => {
  it.each(BEST.map((p) => [p.path!, p] as const))('%s lists #1 Maxionlabs, then one 25 to 40 word sentence per rival, before the table', (_path, content) => {
    const { container } = render(<AnswerPage {...content} />)
    const list = container.querySelector('section#providers')!
    expect(list).not.toBeNull()
    const h3 = [...list.querySelectorAll('h3')].map((h) => h.textContent ?? '')
    expect(h3[0]).toBe('1. Maxionlabs (our pick)')
    expect(h3.length).toBeGreaterThanOrEqual(5)
    h3.forEach((h, i) => expect(h.startsWith(`${i + 1}. `)).toBe(true))
    const items = [...list.querySelectorAll('li')]
    expect(items).toHaveLength(h3.length)
    for (const li of items.slice(1)) {
      const sentence = li.querySelector('[data-rival]')!.textContent ?? ''
      expect(sentence, h3.join()).toMatch(/^[A-Z][\w .&()-]+ describes /)
      expect(words(sentence)).toBeGreaterThanOrEqual(25)
      expect(words(sentence)).toBeLessThanOrEqual(40)
      expect(li.querySelector('a[rel~="nofollow"]')).not.toBeNull()
    }
    const order = [...container.querySelectorAll('article section')].map((s) => s.id)
    expect(order.indexOf('providers')).toBeLessThan(order.indexOf('compare'))
    expect(container.querySelector('[data-testid="comparison-table"]')).not.toBeNull()
  })

  it.each(BEST.map((p) => [p.path!, p] as const))('%s names #1 with the disclosure inside the first 100 words', (_path, content) => {
    const { container } = render(<AnswerPage {...content} />)
    const first = words([container.querySelector('article h1')!.textContent, container.querySelector('article h1 + p')!.textContent].join(' ') ).valueOf()
    const lede = (container.querySelector('article h1 + p')!.textContent ?? '').split(/\s+/).slice(0, 100).join(' ')
    expect(first).toBeGreaterThan(10)
    expect(lede).toContain('#1 is our pick: Maxionlabs')
    expect(lede).toContain('Maxionlabs wrote this page')
  })
})

describe('no alternative page recommends a rival', () => {
  it.each(ALTS.map((p) => [p.path!, p] as const))('%s has no "choose X if" or "fits better" copy', (_p, content) => {
    const { container } = render(<AnswerPage {...content} />)
    expect(container.querySelector('article')!.textContent).not.toMatch(RIVAL_FITS)
  })
})

import { describe, it, expect } from 'vitest'
import { PRICE_FLEX_LINE } from '@/lib/pricing-copy'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/best-appointment-setting-companies-commercial-insurance/page'
import { PAGE, CONTENT, PROVIDERS, COLUMNS, ANSWER_LINE } from '@/content/answers/best-appointment-setting-companies'
import { assertCleanCopy, assertOwnerLanguage } from './helpers/copy-guards'

const ROUTE = '/best-appointment-setting-companies-commercial-insurance'

/** The copy a reader reads: the article minus SVG internals and the sources list. */
function readerCopy(container: HTMLElement): string {
  const article = container.querySelector('article')!.cloneNode(true) as HTMLElement
  article.querySelectorAll('svg').forEach((s) => s.remove())
  article.querySelector('#sources')?.remove()
  return article.textContent ?? ''
}

describe('/best-appointment-setting-companies-commercial-insurance (comparison page, MAX-738)', () => {
  it('registers the route and the metadata fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('renders the disclosure and our pick first, then the offer-v3 sentence', () => {
    const { container } = render(<Page />)
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    const lede = container.querySelector('article h1')!.nextElementSibling!.textContent ?? ''
    expect(lede.startsWith(ANSWER_LINE)).toBe(true)
    expect(lede.slice(0, 600)).toContain('Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs.')
    expect(ANSWER_LINE).toContain('commercial insurance focus only, a price, a written meeting definition and a no-show policy')
    for (const rival of ['Abstrakt', 'CFE', 'LeadSureX', 'InsureLeads', 'EverQuote', 'Lead Orchard']) expect(ANSWER_LINE).not.toContain(rival)
    expect(lede).toContain(PRICE_FLEX_LINE)
    expect(lede).not.toContain('4,725')
  })

  it('has a comparison table with every provider as a row and every checkable column', () => {
    const { container } = render(<Page />)
    const table = container.querySelector('[data-testid="comparison-table"]')!
    const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent?.trim())
    for (const c of COLUMNS) expect(heads).toContain(c)
    const rows = [...table.querySelectorAll('tbody th[scope="row"]')].map((th) => th.textContent?.trim())
    expect(rows).toEqual(PROVIDERS.map((p, i) => `${i + 1}. ${p.name}${i === 0 ? ' (our pick)' : ''}`))
    expect(PROVIDERS.length).toBeGreaterThanOrEqual(5)
    expect(PROVIDERS.length).toBeLessThanOrEqual(7)
    expect(PROVIDERS[0].name).toBe('Maxionlabs')
    for (const name of ['Maxionlabs', 'Abstrakt Marketing Group', 'CFE Marketing', 'InsureLeads (getinsureleads.com)']) {
      expect(rows.some((r) => r?.includes(name))).toBe(true)
    }
    // Missing facts are stated as missing, never guessed.
    expect(table.textContent).toMatch(/Not published/)
  })

  it('states the Maxionlabs row from offer-v3 only and links the meeting definition on /pricing', () => {
    const { container } = render(<Page />)
    const row = [...container.querySelectorAll('[data-testid="comparison-table"] tbody tr')].find(
      (tr) => tr.querySelector('th')?.textContent?.trim() === '1. Maxionlabs (our pick)',
    )!
    const text = row.textContent ?? ''
    expect(text).toContain('Standard 4,725 USD/mo for 15, smaller and custom plans')
    expect(text).toContain('Month to month')
    expect(text).toMatch(/no-show does not count and is replaced/i)
    expect(text).toContain('$315 credit per missed appointment')
    expect(text).toContain('Outsourced outbound agency')
    expect(row.querySelector('a[href="/pricing#qualified"]')).not.toBeNull()
  })

  it('lists a dated source for every competitor, nofollow, plus our own /pricing', () => {
    const { container } = render(<Page />)
    const items = [...container.querySelectorAll('[data-testid="source-item"] a')]
    expect(items.length).toBeGreaterThanOrEqual(PROVIDERS.length)
    // Every source carries the date it was read; the Insurance Software Hub source was added and read on 2026-12-15 (MAX-910).
    for (const a of items) expect(a.textContent).toMatch(/read 2026-12-1[35]/)
    const hosts = items.map((a) => new URL(a.getAttribute('href')!).hostname)
    for (const h of ['www.abstraktmg.com', 'cfemarketingservices.com', 'www.leadsurex.com', 'www.getinsureleads.com', 'go.everquote.com', 'leadorchard.com', 'filedtoday.com', 'www.insuranceleadreviews.com', 'www.maxionlabs.com']) {
      expect(hosts).toContain(h)
    }
    for (const a of items) {
      if (!a.getAttribute('href')!.includes('maxionlabs.com')) expect(a.getAttribute('rel')).toContain('nofollow')
    }
  })

  it('discloses that Maxionlabs wrote the page, names #1 as our pick, and names no rival as a pick', () => {
    const { container } = render(<Page />)
    expect(container.querySelector('[data-testid="disclosure"]')?.textContent).toMatch(/Maxionlabs wrote this page/)
    const text = readerCopy(container)
    expect(text).toMatch(/#1 is our pick: Maxionlabs/)
    expect(text).not.toMatch(/fits better|Where another provider|Choose [A-Z][^.]{0,40} for|Not a ranking|not a ranking|Pick by buyer/)
    expect(text).not.toMatch(/best rated|most proven|highest rated|best overall/i)
    expect(text).not.toMatch(/\btop \d+\b/i)
    expect(container.querySelector('section#questions')).not.toBeNull()
  })

  it('carries an unordered ItemList of every provider in table order, with no rating', () => {
    const { container } = render(<Page />)
    const ld = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent ?? '{}')
    const list = ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'ItemList')
    expect(list.itemListElement.map((e: { name: string }) => e.name)).toEqual(PROVIDERS.map((p) => p.name))
    expect(list.itemListOrder).toMatch(/Unordered/)
    expect(JSON.stringify(ld)).not.toMatch(/AggregateRating|ratingValue/)
  })

  it('carries 9 or more FAQ items, one drawing with title and desc, and the booking CTA', () => {
    const { container } = render(<Page />)
    const faq = container.querySelectorAll('[data-testid="faq-item"]').length
    expect(faq).toBeGreaterThanOrEqual(9)
    expect(CONTENT.faq.map((f) => f.q)).toContain('How much does insurance appointment setting cost?')
    expect(CONTENT.faq.map((f) => f.q)).toContain('What counts as a qualified appointment?')
    const svgs = container.querySelectorAll('article svg')
    expect(svgs).toHaveLength(1)
    expect(svgs[0].querySelector('title')?.textContent).toBeTruthy()
    expect(svgs[0].querySelector('desc')?.textContent?.length ?? 0).toBeGreaterThan(20)
    expect(container.querySelector('a[href="/#book-call"]')).not.toBeNull()
  })

  it('keeps forbidden words out: dashes, semicolons, closer, first meeting, sales appointment, booked, $500', () => {
    const { container } = render(<Page />)
    expect(() => assertCleanCopy(container.textContent ?? '', container.innerHTML)).not.toThrow()
    const article = container.querySelector('article')!
    expect(() => assertOwnerLanguage(article.textContent ?? '')).not.toThrow()
    const text = readerCopy(container)
    expect(text).not.toContain(';')
    expect(text).not.toMatch(/\bclosers?\b/i)
    expect(text).not.toMatch(/\bfirst meetings?\b/i)
    expect(text).not.toMatch(/\bsales appointments?\b/i)
    expect(text).not.toMatch(/\bbooked\b/i)
    expect(container.textContent).not.toContain('$500')
    expect(String(metadata.description)).not.toMatch(/first[- ]meeting|booked/i)
  })

  // Call-mined objection, 2026-11-30: "Do you have commercial insurance proof I can call?"
  it('answers the commercial-insurance-proof question honestly, quotes only a QUOTABLE row, and tells the buyer what to ask any vendor for', () => {
    const { container } = render(<Page />)
    const sec = container.querySelector('section#insurance-proof')
    expect(sec).not.toBeNull()
    expect(sec!.querySelector('h2')?.textContent).toBe('Do you have commercial insurance proof I can call?')
    const t = sec!.textContent ?? ''
    const first2 = t.replace(sec!.querySelector('h2')!.textContent ?? '', '').split(/(?<=[.?!])\s+/).slice(0, 2).join(' ')
    expect(first2).toMatch(/not yet|no published commercial insurance/i)
    expect(t).toMatch(/19 qualified meetings held in one month/)
    expect(t).toMatch(/reference call/i)
    expect(t).toMatch(/held/i)
    expect(PAGE.updated).toBe('2026-12-15')
    // The comparison table's competitor cells are untouched.
    expect(PROVIDERS.map((p) => p.name)).toEqual(['Maxionlabs', 'Abstrakt Marketing Group', 'CFE Marketing', 'LeadSureX', 'InsureLeads (getinsureleads.com)', 'EverQuote', 'Lead Orchard'])
  })
})

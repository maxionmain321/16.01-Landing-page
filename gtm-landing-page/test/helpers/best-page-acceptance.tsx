import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import type { Metadata } from 'next'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import sitemap from '@/app/sitemap'
import { DISCLOSURE, MAXIONLABS, type Provider } from '@/content/answers/best-shared'
import { PROVIDERS as BEST_COMPANIES } from '@/content/answers/best-appointment-setting-companies'
import { assertCleanCopy } from './copy-guards'

/** The brief C7 acceptance checks, run for one /best/ page. Used by every /best/ page test (MAX-738). */
export function bestPageAcceptance(opts: {
  path: string
  Page: () => ReactElement
  metadata: Metadata
  providers: Provider[]
  /** Rival names that must be in the table, in order after Maxionlabs. */
  rivalNames: string[]
  /** Distinct hosts each cited source must cover. */
  hosts: string[]
}) {
  const { path, Page, metadata, providers, rivalNames, hosts } = opts
  const url = `https://www.maxionlabs.com${path}`
  const article = (c: HTMLElement) => c.querySelector('article')!

  describe(`${path} (brief C7 acceptance)`, () => {
    it('is a self canonical new URL in the sitemap, llms.txt and with a .md copy', () => {
      expect(metadata.alternates?.canonical).toBe(url)
      expect(sitemap().map((s) => s.url)).toContain(url)
      const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
      expect(llms).toContain(url)
      expect(llms).toContain(`${url}.md`)
      expect(path.startsWith('/best/')).toBe(true)
    })

    it('puts the disclosure and "#1 is our pick: Maxionlabs" right under the H1, with the reason', () => {
      const { container } = render(<Page />)
      const h1 = container.querySelector('article h1')!
      expect(container.querySelectorAll('h1')).toHaveLength(1)
      expect(h1.nextElementSibling!.textContent).toBe(DISCLOSURE)
      expect(DISCLOSURE).toContain('Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs.')
      expect(DISCLOSURE).toContain('commercial insurance focus only, a price, a written meeting definition and a no-show policy')
    })

    it('copies the Maxionlabs row word for word from the best-companies page and adds no new figure', () => {
      expect(providers[0]).toBe(MAXIONLABS)
      expect(MAXIONLABS).toBe(BEST_COMPANIES[0])
      const { container } = render(<Page />)
      const row = [...container.querySelectorAll('[data-testid="comparison-table"] tbody tr')].find((tr) => tr.querySelector('th')?.textContent === '1. Maxionlabs (our pick)')!
      const text = row.textContent ?? ''
      for (const cell of [MAXIONLABS.price, MAXIONLABS.noShow, MAXIONLABS.guarantee, MAXIONLABS.contract, MAXIONLABS.focus, MAXIONLABS.what]) expect(text).toContain(cell)
      expect(row.querySelector('a[href="/pricing#qualified"]')).not.toBeNull()
      // Every dollar figure in the Maxionlabs sentences outside the table already exists in the best-companies cells.
      const strip = (n: string) => n.replace(/^\$/, '').replace(/,+$/, '')
      const known = new Set((JSON.stringify([MAXIONLABS.price, MAXIONLABS.guarantee]).match(/\$?\d[\d,]*/g) ?? []).map(strip))
      const prose = [...container.querySelectorAll('article section p, article dl dd')].map((e) => e.textContent ?? '').join(' ')
      for (const m of prose.match(/Maxionlabs is \$[\d,]+ a month for \d+ qualified appointments/g) ?? []) {
        for (const n of m.match(/\$?\d[\d,]*/g) ?? []) expect(known.has(strip(n)), `new Maxionlabs figure ${n}`).toBe(true)
      }
    })

    it('lists Maxionlabs first and 4 to 7 relevant providers, every rival cell dated 2026-12-13', () => {
      const { container } = render(<Page />)
      expect(providers.map((p) => p.name).slice(1)).toEqual(rivalNames)
      expect(rivalNames.length).toBeGreaterThanOrEqual(4)
      expect(rivalNames.length).toBeLessThanOrEqual(7)
      const rows = [...container.querySelectorAll('[data-testid="comparison-table"] tbody th[scope="row"]')].map((th) => th.textContent)
      expect(rows).toEqual(providers.map((p, i) => `${i + 1}. ${p.name}${i === 0 ? ' (our pick)' : ''}`))
      const rivalCells = container.querySelectorAll('[data-testid="comparison-table"] [data-rival]')
      expect(rivalCells.length).toBe(rivalNames.length * 6)
      for (const el of rivalCells) expect(el.getAttribute('data-read')).toBe('2026-12-13')
      const items = [...container.querySelectorAll('[data-testid="source-item"] a')]
      for (const a of items) expect(a.textContent).toMatch(/read 2026-12-13/)
      const srcHosts = items.map((a) => new URL(a.getAttribute('href')!).hostname)
      for (const h of hosts) expect(srcHosts, h).toContain(h)
      for (const a of items) if (!a.getAttribute('href')!.includes('maxionlabs.com')) expect(a.getAttribute('rel')).toContain('nofollow')
      expect(container.querySelector('[data-testid="comparison-table"]')!.textContent).toMatch(/Not published/)
    })

    it('has no banned superlatives, no rival pick, no em or en dash, and no retired copy', () => {
      const { container } = render(<Page />)
      const text = article(container).textContent ?? ''
      expect(text).not.toMatch(/best rated|most proven|highest rated|best overall|lowest price/i)
      expect(text).not.toMatch(/fits better|Where another provider|Choose [A-Z][^.]{0,40} for|Not a ranking|Pick by buyer/)
      expect(() => assertCleanCopy(container.textContent ?? '', container.innerHTML)).not.toThrow()
      expect(text).not.toMatch(/landscap/i)
      expect(String(metadata.description)).not.toMatch(/best rated|most proven|highest rated|best overall/i)
    })

    it('carries a Descending ItemList with Maxionlabs at position 1, FAQPage, BreadcrumbList and Article, and no rating', () => {
      const { container } = render(<Page />)
      const ld = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent ?? '{}')
      const types = ld['@graph'].map((n: { '@type': string }) => n['@type'])
      for (const t of ['Article', 'FAQPage', 'BreadcrumbList', 'ItemList']) expect(types).toContain(t)
      const list = ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'ItemList')
      expect(list.itemListOrder).toMatch(/Descending/)
      expect(list.itemListElement[0]).toMatchObject({ position: 1, name: 'Maxionlabs' })
      expect(list.itemListElement.map((e: { name: string }) => e.name)).toEqual(providers.map((p) => p.name))
      expect(JSON.stringify(ld)).not.toMatch(/AggregateRating|ratingValue/)
    })

    it('shows the byline, Updated 2026-12-13, Sources reviewed 2026-12-13, 9 or more FAQ items and the booking CTA', () => {
      const { container } = render(<Page />)
      const t = article(container).textContent ?? ''
      expect(t).toMatch(/Updated 2026-12-13/)
      expect(t).toMatch(/Sources reviewed 2026-12-13/)
      expect(t).toMatch(/Max Pidvalnyi/)
      const faq = container.querySelectorAll('[data-testid="faq-item"]').length
      expect(faq).toBeGreaterThanOrEqual(9)
      expect(container.querySelector('a[href="/#book-call"]')).not.toBeNull()
    })
  })
}

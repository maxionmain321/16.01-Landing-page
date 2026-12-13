import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { render } from '@testing-library/react'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { BEST_PAGES } from '@/content/answers/best-pages'
import { ANSWER_LINE, MAXIONLABS, READ, UPDATED, PUBLISHED } from '@/content/answers/best-shared-1a'
import { PROVIDERS as BEST_COMPANIES_PROVIDERS } from '@/content/answers/best-appointment-setting-companies'
import { ANSWER_PAGES } from '@/lib/site-pages'
import { markdownFor } from '@/lib/markdown/render'
import { mdUrlPath } from '@/lib/markdown/paths'
import sitemap from '@/app/sitemap'
import { assertCleanCopy } from './helpers/copy-guards'
import { SEARCH_TARGETS } from '@/content/search-targets'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * The C7 acceptance checks of SEO Desk brief 2026-12-13, one run per /best/ page (MAX-738, batch 1a):
 * 200 route and self canonical, in the sitemap and llms.txt and a .md copy, the disclosure and "#1 is our pick: Maxionlabs",
 * no banned superlatives, every rival cell dated READ with a nofollow source link, an audience section and FAQ that no other
 * /best/ page shares, no client result figure, and an in-body link from an existing page.
 */

const routes = import.meta.glob('../app/best/*/page.tsx') as Record<string, () => Promise<any>>
const SITE = 'https://www.maxionlabs.com'
const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
const BANNED_SUPERLATIVES = /best rated|most proven|highest rated|best overall|number one|\btop \d+\b|lowest price/i
const RESULT_FIGURES = /19 qualified meetings|73,[38]00|358 sales meetings|1\.54M|8\.6x|\b25 paid closes\b|\b24 paid closes\b|70\+ paying|138 engaged/i

const articleText = (c: HTMLElement) => {
  const a = c.querySelector('article')!.cloneNode(true) as HTMLElement
  a.querySelectorAll('svg').forEach((s) => s.remove())
  a.querySelector('#sources')?.remove()
  return a.textContent ?? ''
}
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
const shingles = (s: string, n = 6) => {
  const w = norm(s).split(' ')
  const out = new Set<string>()
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '))
  return out
}
const overlap = (a: string, b: string) => {
  const A = shingles(a)
  const B = shingles(b)
  let hit = 0
  for (const x of A) if (B.has(x)) hit++
  return hit / Math.max(1, Math.min(A.size, B.size))
}

describe('/best/ batch 1a', () => {
  it('has the six pages the brief names, all under /best/ with unique paths', () => {
    expect(BEST_PAGES.map((b) => b.path)).toEqual([
      '/best/cold-email-agencies-for-insurance-agencies',
      '/best/lead-generation-companies-for-independent-insurance-agencies',
      '/best/appointment-setting-companies-for-employee-benefits-brokers',
      '/best/appointment-setting-companies-for-workers-comp-agencies',
      '/best/cold-calling-companies-for-insurance-agencies',
      '/best/telemarketing-companies-for-insurance-agencies',
    ])
  })

  it('copies the Maxionlabs row word for word from the best-companies page', () => {
    expect(MAXIONLABS).toBe(BEST_COMPANIES_PROVIDERS[0])
    for (const b of BEST_PAGES) expect(b.PROVIDERS[0]).toBe(BEST_COMPANIES_PROVIDERS[0])
  })

  for (const b of BEST_PAGES) {
    describe(b.path, () => {
      it('is registered: sitemap, llms.txt, .md copy, self canonical, dated today', async () => {
        expect(ANSWER_PAGES.map((p) => p.path)).toContain(b.path)
        expect(sitemap().map((s) => s.url)).toContain(`${SITE}${b.path}`)
        expect(sitemap().find((s) => s.url === `${SITE}${b.path}`)!.lastModified).toBe(UPDATED)
        expect(llms).toContain(`${SITE}${mdUrlPath(b.path)}`)
        const md = markdownFor(b.path)!
        expect(md.startsWith('# ')).toBe(true)
        expect(md).toContain('#1 is our pick: Maxionlabs')
        const mod = await routes[`../app${b.path}/page.tsx`]()
        expect(mod.metadata.alternates.canonical).toBe(`${SITE}${b.path}`)
        expect(String(mod.metadata.title).length).toBeLessThanOrEqual(65)
        expect(String(mod.metadata.description).length).toBeLessThan(160)
        expect(b.CONTENT.published).toBe(PUBLISHED)
        expect(b.CONTENT.updated).toBe(UPDATED)
        const target = SEARCH_TARGETS.find((t) => t.query === b.PAGE.targetQuery)
        expect(target?.page).toBe(b.path)
      })

      it('opens with the disclosure and our pick, and states the reason only about the four checks', () => {
        const { container } = render(<AnswerPage {...b.CONTENT} />)
        const lede = container.querySelector('article h1')!.nextElementSibling!.textContent ?? ''
        expect(lede.startsWith(ANSWER_LINE)).toBe(true)
        expect(lede).toContain('Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs.')
        expect(container.querySelector('[data-testid="disclosure"]')?.textContent).toMatch(/Maxionlabs wrote this page/)
        // The stated reason is true against every rival listed: none of them has all four checks.
        for (const p of b.PROVIDERS.slice(1)) expect(p.checks.every((c) => c === 'yes'), p.name).toBe(false)
        expect(b.PROVIDERS[0].checks.every((c) => c === 'yes')).toBe(true)
      })

      it('lists 4 or more rivals, Maxionlabs first, with every checkable column', () => {
        const { container } = render(<AnswerPage {...b.CONTENT} />)
        expect(b.PROVIDERS.length - 1).toBeGreaterThanOrEqual(4)
        const rows = [...container.querySelectorAll('[data-testid="comparison-table"] tbody th[scope="row"]')].map((t) => t.textContent)
        expect(rows[0]).toBe('1. Maxionlabs (our pick)')
        expect(rows).toHaveLength(b.PROVIDERS.length)
        const ld = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent ?? '{}')
        const list = ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'ItemList')
        expect(list.itemListOrder).toMatch(/Descending/)
        expect(list.itemListElement[0].name).toBe('Maxionlabs')
        expect(JSON.stringify(ld)).not.toMatch(/AggregateRating|ratingValue/)
      })

      it('dates every rival read and links each rival source nofollow', () => {
        const { container } = render(<AnswerPage {...b.CONTENT} />)
        const items = [...container.querySelectorAll('[data-testid="source-item"] a')]
        for (const a of items) expect(a.textContent).toContain(`read ${READ}`)
        for (const a of items) {
          if (!a.getAttribute('href')!.includes('maxionlabs.com')) expect(a.getAttribute('rel')).toContain('nofollow')
        }
        const hosts = new Set(items.map((a) => new URL(a.getAttribute('href')!).hostname))
        expect(hosts.size).toBeGreaterThanOrEqual(b.PROVIDERS.length - 1)
        expect(b.CONTENT.sources.length).toBeGreaterThanOrEqual(b.PROVIDERS.length)
      })

      it('has no banned superlative, dash, semicolon, client result figure or landscaping link', () => {
        const { container } = render(<AnswerPage {...b.CONTENT} />)
        const text = articleText(container)
        expect(text).not.toMatch(BANNED_SUPERLATIVES)
        expect(text).not.toMatch(RESULT_FIGURES)
        expect(text).not.toContain(';')
        expect(text).not.toMatch(/landscap/i)
        expect(() => assertCleanCopy(container.textContent ?? '', container.innerHTML)).not.toThrow()
        // The sitewide footer link is brief C2 (ships 2026-12-19), so only the article is checked here.
        expect(container.querySelector('article')!.innerHTML).not.toMatch(/landscaping/i)
      })

      it('carries 3 to 5 FAQ items and the booking CTA', () => {
        const { container } = render(<AnswerPage {...b.CONTENT} />)
        const n = container.querySelectorAll('[data-testid="faq-item"]').length
        expect(n).toBeGreaterThanOrEqual(3)
        expect(n).toBeLessThanOrEqual(5)
        expect(container.querySelector('a[href="/#book-call"]')).not.toBeNull()
      })
    })
  }

  it('shares no audience section, FAQ answer or question between any two /best/ pages', () => {
    const audience = BEST_PAGES.map((b) => {
      const { container } = render(<AnswerPage {...b.CONTENT} />)
      return container.querySelector(`section#${b.CONTENT.sections.find((s) => !['fit', 'compare', 'publishes', 'how-we-compared'].includes(s.id))!.id}`)!.textContent ?? ''
    })
    for (let i = 0; i < BEST_PAGES.length; i++) {
      for (let j = i + 1; j < BEST_PAGES.length; j++) {
        expect(overlap(audience[i], audience[j]), `${BEST_PAGES[i].path} vs ${BEST_PAGES[j].path} audience`).toBeLessThan(0.1)
        const qa = (k: number) => BEST_PAGES[k].CONTENT.faq.map((f) => `${f.q} ${f.a}`)
        for (const a of qa(i)) for (const c of qa(j)) expect(overlap(a, c), `${BEST_PAGES[i].path} vs ${BEST_PAGES[j].path} faq`).toBeLessThan(0.3)
        const qs = new Set(BEST_PAGES[i].CONTENT.faq.map((f) => f.q))
        for (const f of BEST_PAGES[j].CONTENT.faq) expect(qs.has(f.q), f.q).toBe(false)
      }
    }
  })

  it('each page is linked from the body of one existing answer page', () => {
    const files: Record<string, string> = {
      '/best/cold-email-agencies-for-insurance-agencies': 'outsourced-sdr-insurance-agency',
      '/best/lead-generation-companies-for-independent-insurance-agencies': 'best-lead-generation-companies-commercial-insurance',
      '/best/appointment-setting-companies-for-employee-benefits-brokers': 'employee-benefits-prospecting-switch-brokers',
      '/best/appointment-setting-companies-for-workers-comp-agencies': 'workers-comp-appointment-setting',
      '/best/cold-calling-companies-for-insurance-agencies': 'virtual-assistant-cold-calling-insurance-agency',
      '/best/telemarketing-companies-for-insurance-agencies': 'outsourced-sdr-insurance-agency',
    }
    for (const [path, file] of Object.entries(files)) {
      const src = readFileSync(join(process.cwd(), 'content/answers', `${file}.tsx`), 'utf8')
      expect(src, `${file} -> ${path}`).toContain(`href="${path}"`)
    }
  })
})

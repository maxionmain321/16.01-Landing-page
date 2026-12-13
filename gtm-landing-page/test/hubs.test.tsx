import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { render } from '@testing-library/react'
import nextConfig from '../next.config'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import BestHubPage, { metadata as bestMeta } from '@/app/best/page'
import CaseStudiesPage, { metadata as casesMeta } from '@/app/case-studies/page'
import { BEST_HUB, BEST_HUB_SECTIONS } from '@/content/best-hub'
import { BEST_LINKS, ALT_LINKS } from '@/content/answers/compare-links'
import { BEST_PAGES } from '@/content/answers/best-pages'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CASE_STUDIES } from '@/content/case-studies'
import { MD_PATHS } from '@/lib/markdown/paths'
import { markdownFor } from '@/lib/markdown/render'
import { allPages } from '@/lib/site-pages'
import { InsuranceHome } from '@/components/home/InsuranceHome'
import PricingPage from '@/app/pricing/page'

vi.mock('@calcom/embed-react', () => ({ default: () => <div />, getCalApi: vi.fn().mockResolvedValue(vi.fn()) }))

const SITE = 'https://www.maxionlabs.com'
const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
const BANNED = /best rated|most proven|highest rated|best overall|number one|\btop \d+\b|lowest price/i
const jsonLd = (c: HTMLElement) => JSON.parse(c.querySelector('script[type="application/ld+json"]')!.textContent!)

describe('/best hub (MAX-894)', () => {
  const draw = () => render(<BestHubPage />).container

  it('has one H1, an H2 per category, and the our-pick disclosure', () => {
    const container = draw()
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    const h2 = [...container.querySelectorAll('main h2')].map((h) => h.textContent)
    for (const s of BEST_HUB_SECTIONS) expect(h2).toContain(s.heading)
    const text = container.querySelector('main')!.textContent!
    expect(text).toMatch(/Maxionlabs wrote these pages/)
    expect(text).toMatch(/#1 on each is our pick/)
  })

  it('links all 9 comparison pages and all 8 alternatives pages, each exactly once, one line each', () => {
    const container = draw()
    const hrefs = [...container.querySelector('main')!.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
    const want = [...BEST_LINKS, ...ALT_LINKS].map((l) => l.path)
    expect(want).toHaveLength(17)
    expect(BEST_PAGES).toHaveLength(6)
    const entries = BEST_HUB_SECTIONS.flatMap((s) => s.entries)
    expect(entries.map((e) => e.path).sort()).toEqual([...want].sort())
    for (const e of entries) {
      expect(hrefs.filter((h) => h === e.path), e.path).toHaveLength(1)
      expect(e.line.length).toBeGreaterThan(20)
      expect(e.line.length).toBeLessThan(140)
    }
  })

  it('has no banned superlatives, no dollar figures and no review counts', () => {
    const container = draw()
    const text = container.querySelector('main')!.textContent!
    expect(text).not.toMatch(BANNED)
    expect(text).not.toMatch(/\$\d/)
    expect(text).not.toMatch(/\d+ reviews/i)
    expect(JSON.stringify(BEST_HUB)).not.toMatch(BANNED)
  })

  it('JSON-LD parses with CollectionPage, ItemList of every page, and BreadcrumbList', () => {
    const container = draw()
    const g = jsonLd(container)['@graph'] as { '@type': string; itemListElement?: { url?: string; item?: string }[] }[]
    const types = g.map((n) => n['@type'])
    for (const t of ['CollectionPage', 'ItemList', 'BreadcrumbList']) expect(types).toContain(t)
    const list = g.find((n) => n['@type'] === 'ItemList')!
    expect(list.itemListElement!.map((i) => i.url).sort()).toEqual([...BEST_LINKS, ...ALT_LINKS].map((l) => `${SITE}${l.path}`).sort())
    const crumbs = g.find((n) => n['@type'] === 'BreadcrumbList')!
    expect(crumbs.itemListElement!.map((i) => i.item)).toEqual([`${SITE}/`, `${SITE}/best`])
  })

  it('has a self canonical, a .md alternate, a sitemap row, an llms.txt entry and a .md copy', () => {
    expect(bestMeta.alternates?.canonical).toBe(`${SITE}/best`)
    expect(bestMeta.alternates?.types?.['text/markdown']).toBe(`${SITE}/best.md`)
    expect(String(bestMeta.title).length).toBeLessThanOrEqual(60)
    expect(BEST_HUB.description.length).toBeLessThanOrEqual(160)
    expect(sitemap().map((r) => r.url)).toContain(`${SITE}/best`)
    expect(allPages().filter((p) => p.path === '/best')).toHaveLength(1)
    expect(MD_PATHS).toContain('/best')
    expect(markdownFor('/best')).toContain('is our pick')
    expect(llms).toContain(`${SITE}/best\n`)
    expect(llms).toContain(`${SITE}/best.md`)
  })

  it('is linked from the homepage body, the footer and every comparison page (back-link)', () => {
    const home = render(<InsuranceHome />).container
    expect(home.querySelector('main a[href="/best"]'), 'homepage body').not.toBeNull()
    expect(home.querySelector('footer a[href="/best"]'), 'footer').not.toBeNull()
    for (const l of [...BEST_LINKS, ...ALT_LINKS]) {
      const page = [...BEST_PAGES.map((b) => ({ path: b.path, content: b.CONTENT }))].find((b) => b.path === l.path)
      if (!page) continue
      const c = render(<AnswerPage {...page.content} />).container
      expect(c.querySelector('main a[href="/best"]'), l.path).not.toBeNull()
    }
  })
})

describe('every comparison route links back to /best', () => {
  const dirs = import.meta.glob('../app/**/page.tsx') as Record<string, () => Promise<any>>
  const wanted = new Set([...BEST_LINKS, ...ALT_LINKS].map((l) => l.path))
  it('renders /best in the body of each of the 17 pages', async () => {
    let n = 0
    for (const [file, load] of Object.entries(dirs)) {
      const path = '/' + file.replace('../app/', '').replace('/page.tsx', '')
      if (!wanted.has(path)) continue
      const mod = await load()
      const c = render(<mod.default />).container
      expect(c.querySelector('main a[href="/best"]'), path).not.toBeNull()
      n++
    }
    expect(n).toBe(17)
  })
})

describe('/case-studies hub (MAX-919)', () => {
  it('has one card per case study linking /case-studies/<slug>, self canonical, in sitemap, md copy', () => {
    const { container } = render(<CaseStudiesPage />)
    expect(container.querySelectorAll('[data-testid="case-card"]')).toHaveLength(6)
    const hrefs = [...container.querySelectorAll('[data-testid="case-card"] a[href]')].map((a) => a.getAttribute('href'))
    for (const c of CASE_STUDIES) expect(hrefs).toContain(`/case-studies/${c.slug}`)
    expect(casesMeta.alternates?.canonical).toBe(`${SITE}/case-studies`)
    const urls = sitemap().map((r) => r.url)
    expect(urls).toContain(`${SITE}/case-studies`)
    for (const c of CASE_STUDIES) expect(urls).toContain(`${SITE}/case-studies/${c.slug}`)
    expect(urls.filter((u) => u.includes('/results'))).toEqual([])
    expect(MD_PATHS).toContain('/case-studies')
    for (const c of CASE_STUDIES) expect(llms).toContain(`${SITE}/case-studies/${c.slug}.md`)
    expect(llms).toContain(`${SITE}/case-studies.md`)
    expect(llms).not.toMatch(/maxionlabs\.com\/results/)
  })
  it('JSON-LD: CollectionPage + ItemList + BreadcrumbList; BlueSteps reads $73,800 / 25', () => {
    const { container } = render(<CaseStudiesPage />)
    const types = (jsonLd(container)['@graph'] as { '@type': string }[]).map((n) => n['@type'])
    for (const t of ['CollectionPage', 'ItemList', 'BreadcrumbList']) expect(types).toContain(t)
    expect(container.textContent).toMatch(/73,800/)
  })
  it('is linked from the homepage body, /pricing body and the footer', async () => {
    const home = render(<InsuranceHome />).container
    expect(home.querySelector('main a[href="/case-studies"]'), 'home').not.toBeNull()
    const pricing = render(<PricingPage />).container
    expect(pricing.querySelector('main a[href="/case-studies"]'), 'pricing').not.toBeNull()
    expect(home.querySelector('footer a[href="/case-studies"]')).not.toBeNull()
  })
})

describe('redirects (MAX-919, MAX-927)', () => {
  it('301s /results, every /results/<slug> and the old .md copies to /case-studies', async () => {
    const rules = (await nextConfig.redirects!()) as { source: string; destination: string; permanent?: boolean }[]
    const find = (from: string) => {
      for (const r of rules) {
        const re = new RegExp('^' + r.source.replace(/:([a-z]+)/g, '([^/]+)') + '$')
        const m = from.match(re)
        if (m) return { to: r.destination.replace(/:[a-z]+/, m[1] ?? ''), permanent: r.permanent }
      }
    }
    expect(find('/results')).toEqual({ to: '/case-studies', permanent: true })
    expect(find('/results.md')).toEqual({ to: '/case-studies.md', permanent: true })
    for (const c of CASE_STUDIES) {
      expect(find(`/results/${c.slug}`)).toEqual({ to: `/case-studies/${c.slug}`, permanent: true })
      expect(find(`/results/${c.slug}.md`)).toEqual({ to: `/case-studies/${c.slug}.md`, permanent: true })
    }
  })
  it('301s /hvac /v1 /v2 /v3 to the homepage', async () => {
    const rules = (await nextConfig.redirects!()) as { source: string; destination: string; permanent?: boolean }[]
    for (const p of ['/hvac', '/v1', '/v2', '/v3']) {
      const r = rules.find((x) => x.source === p)
      expect(r, p).toEqual({ source: p, destination: '/', permanent: true })
    }
  })
  it('robots drops only the four old Disallow lines (and adds /ops, MAX-738), in every user-agent block', () => {
    const rules = robots().rules as { userAgent: string; disallow: string[] }[]
    expect(rules.length).toBeGreaterThan(1)
    for (const r of rules) {
      for (const p of ['/hvac', '/v1', '/v2', '/v3']) expect(r.disallow, `${r.userAgent} ${p}`).not.toContain(p)
      expect(r.disallow).toEqual(['/api/', '/built/', '/local-leads', '/_archive-results', '/ops'])
    }
  })
  it('has no app routes left for the four old pages', async () => {
    const { existsSync } = await import('node:fs')
    for (const d of ['hvac', 'v1', 'v2', 'v3', 'results']) expect(existsSync(join(process.cwd(), 'app', d)), d).toBe(false)
  })
})

/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { dataPages, hubPage, industryPage } from '@/content/data/business-counts'
import type { Claim } from '@/content/data/trucking'
import { businessCounts, countsCsvFor, countsHubCsv, countsPath, type BusinessCount } from '@/lib/business-counts-data'
import { DATA_PAGES, allPages } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * /data/business-counts pages (MAX-738): every number on a page is a recorded claim that equals the JSON value it names, every industry page
 * carries at least 5 of them, no two industry pages share the same headline numbers, and a cell Census does not publish renders as words, never
 * 0. The 36 generic page checks run on the live pages in test/page-best-practices.test.tsx. The live set is count-agnostic (pages arrive one at a
 * time, and with no JSON file the family has no page at all), so the same checks also run on three real fixture files in
 * test/fixtures/business-counts/: restaurants (the largest), roofing (a size class Census does not publish, derived from the total) and
 * offices of physicians (a state cell Census does not publish).
 */

const live = businessCounts()
const fixDir = join(process.cwd(), 'test/fixtures/business-counts')
const fixtures = readdirSync(fixDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join(fixDir, f), 'utf8')) as BusinessCount)
const get = (doc: unknown, path: string) => path.split('.').reduce<any>((o, k) => o?.[k], doc)
const fi = (v: number) => v.toLocaleString('en-US')
const html = (cont: Parameters<typeof AnswerPage>[0]) => renderToStaticMarkup(<AnswerPage {...cont} />)

/** The text a claim must have for its JSON value: plain, percent, dollars or billions of dollars, by the shape of the claim text. */
export function claimViolation(doc: unknown, c: Claim): string | null {
  const v = get(doc, c.path)
  const expected = c.text.endsWith(' billion') ? `$${(v / 1e9).toFixed(1)} billion` : c.text.startsWith('$') ? `$${fi(v)}` : c.text.endsWith('%') ? `${(v as number).toFixed(1)}%` : /^\d[\d,]*\.\d$/.test(c.text) ? (v as number).toFixed(1) : fi(v)
  return v === c.value && expected === c.text ? null : `${c.path}: JSON ${v} vs claim ${c.value} "${c.text}" (expected "${expected}")`
}

/** Number tokens in the reader copy that no claim, JSON value or structural constant explains. */
export function unexplainedNumbers(page: string, doc: unknown, claims: Claim[]): string[] {
  const d = new DOMParser().parseFromString(page, 'text/html')
  const art = d.querySelector('article')!.cloneNode(true) as Element
  art.querySelectorAll('svg, #sources, nav, script').forEach((e) => e.remove())
  const text = art.innerHTML.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&')
    .replace(/Updated \d{4}-\d{2}-\d{2}/g, ' ')
    .replace(/\b\d{4}-\d{2}(-\d{2})?\b/g, ' ')
    .replace(/\b20\d\d\b/g, ' ')
    .replace(/Book a 20 minute call/g, ' ')
  // table ranks, top 3, 10 states, the under 20 / 20 to 99 / 100 band edges, March 12, the 2% noise line
  const allowed = new Set<string>(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '20', '99', '100', '1,000'])
  const walk = (v: unknown) => {
    if (typeof v === 'number') allowed.add(fi(v)).add(String(v)).add(v.toFixed(1))
    else if (typeof v === 'string') for (const m of v.match(/\d+/g) ?? []) allowed.add(m)
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(doc)
  for (const c of claims) {
    allowed.add(c.text.replace(/[%$]/g, '').replace(' billion', ''))
    allowed.add(c.text.replace(/[%$]/g, '').replace(' billion', '').replace(/,/g, ''))
  }
  const out: string[] = []
  for (const m of text.matchAll(/\d[\d,]*(?:\.\d+)?/g)) {
    const tok = m[0].replace(/[,.]$/, '')
    if (!allowed.has(tok) && !allowed.has(tok.replace(/,/g, ''))) out.push(tok)
  }
  return out
}

describe('the family appears only once an industry file exists', () => {
  it('dataPages() is empty with no industry file and hub-plus-industries otherwise, and everything is registered', () => {
    const pages = dataPages()
    expect(pages.length).toBe(live.length === 0 ? 0 : live.length + 1)
    const mine = DATA_PAGES.filter((p) => p.path === '/data/business-counts' || p.path.startsWith('/data/business-counts/'))
    expect(mine.length).toBe(pages.length)
    expect(new Set(live.map((s) => s.slug)).size).toBe(live.length)
    for (const p of mine) {
      expect(allPages().map((x) => x.path)).toContain(p.path)
      expect(MD_PATHS).toContain(p.path)
      expect(p.kind).toBe('data')
    }
    if (live.length > 0) expect(mine[0].path).toBe('/data/business-counts')
  })

  it.skipIf(live.length === 0)('the hub links every industry page, and every industry page links the hub', () => {
    const hubHtml = html(hubPage(live).CONTENT)
    for (const s of live) expect(hubHtml).toContain(`href="${countsPath(s.slug)}"`)
    for (const p of dataPages().slice(1)) expect(html(p.CONTENT)).toContain('href="/data/business-counts"')
  })
})

describe.each(fixtures.map((d) => [d.slug, d] as const))('%s', (_slug, doc) => {
  const page = industryPage(doc)
  const out = html(page.CONTENT)

  it('carries at least 5 numeric claims, each equal to its JSON value', () => {
    expect(page.claims.length).toBeGreaterThanOrEqual(5)
    expect(page.claims.map((c) => claimViolation(doc, c)).filter(Boolean)).toEqual([])
  })

  it('every number in the reader copy is one of those claims or a JSON value', () => {
    expect(unexplainedNumbers(out, doc, page.claims)).toEqual([])
  })

  it('has no em or en dash and no Maxionlabs price in its copy or CSV', () => {
    for (const d of [EM_DASH, EN_DASH]) {
      expect(out.includes(d)).toBe(false)
      expect(countsCsvFor(doc).includes(d)).toBe(false)
    }
    expect(out).not.toMatch(/\b(per month|a month|retainer|per meeting)\b/i)
  })

  it('has a title of 60 characters or fewer, a self canonical path, the booking CTA and says the year is the latest Census has published', () => {
    expect(page.PAGE.title.length).toBeLessThanOrEqual(60)
    expect(page.PAGE.path).toBe(`/data/business-counts/${doc.slug}`)
    expect(out).toContain('Book a 20 minute call')
    expect(out).toContain(`${doc.data_year}, the latest year Census has published`)
    expect(out).toContain('cbp23st.zip')
  })

  it('answers in the first 100 words with the headline numbers and says when the data was pulled', () => {
    const first100 = (new DOMParser().parseFromString(out, 'text/html').querySelector('h1 + p')!.textContent ?? '').split(/\s+/).slice(0, 100).join(' ')
    expect(first100).toContain(fi(doc.metrics.totals.establishments))
    expect(first100).toContain(fi(doc.metrics.totals.employees))
    expect(first100).toContain(`$${fi(doc.metrics.totals.payroll_per_employee)}`)
    expect(out).toContain(`Updated ${doc.pulled_at.slice(0, 10)}`)
  })

  it('emits Article, Dataset, FAQPage and BreadcrumbList JSON-LD with a CSV distribution', () => {
    const ld = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])['@graph'] as { '@type': string }[]
    const types = ld.map((n) => n['@type'])
    for (const t of ['Article', 'Dataset', 'FAQPage', 'BreadcrumbList']) expect(types).toContain(t)
    const ds = ld.find((n) => n['@type'] === 'Dataset') as any
    expect(ds.license).toBe('https://creativecommons.org/licenses/by/4.0/')
    expect(ds.distribution[0].contentUrl).toBe(`https://www.maxionlabs.com${page.path}.csv`)
  })

  it('has 5 to 7 FAQ questions phrased as searches, and a CSV link', () => {
    expect(page.CONTENT.faq.length).toBeGreaterThanOrEqual(5)
    expect(page.CONTENT.faq.length).toBeLessThanOrEqual(7)
    expect(page.CONTENT.faq[0].q).toBe(`How many ${doc.title.toLowerCase()} businesses are there in the US?`)
    expect(out).toContain(`href="${page.path}.csv"`)
  })

  it('every metric names its dataset ids and a pull time', () => {
    for (const [name, m] of Object.entries(doc.metrics)) {
      const p = m as { datasets: string[]; query: string; pulled_at: string }
      expect(p.datasets.length, name).toBeGreaterThan(0)
      expect(p.query.length, name).toBeGreaterThan(10)
      expect(p.pulled_at, name).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)
    }
  })

  it('size classes add up to the total, and the three groups partition it', () => {
    const s = doc.metrics.size
    expect(s.bands.reduce((a, b) => a + b.establishments, 0)).toBe(doc.metrics.totals.establishments)
    expect(s.under_20.establishments + s.band_20_99.establishments + s.band_100_plus.establishments).toBe(doc.metrics.totals.establishments)
  })

  it('CSV rows carry the same values as the JSON', () => {
    const csv = countsCsvFor(doc).trim().split('\n')
    expect(csv[0]).toBe('metric,detail,value,unit,datasets,pulled_at')
    expect(csv.find((l) => l.startsWith('establishments,'))!).toContain(`,${doc.metrics.totals.establishments},establishments,`)
    expect(csv.find((l) => l.startsWith('payroll_per_employee,'))!).toContain(`,${doc.metrics.totals.payroll_per_employee},`)
    for (const l of csv.slice(1)) expect(l.split(',').length).toBeGreaterThanOrEqual(6)
  })
})

describe('a cell Census does not publish says so and is never 0', () => {
  const withNull = fixtures.find((f) => f.metrics.states.top.some((s) => s.employees === null))
  it.skipIf(!withNull)('the state table and the CSV carry the words, not a zero', () => {
    const d = withNull!
    const i = d.metrics.states.top.findIndex((s) => s.employees === null)
    const out = html(industryPage(d).CONTENT)
    expect(out).toContain('not published by Census')
    const row = out.match(/<tr[^>]*>(?:(?!<\/tr>)[\s\S])*?<\/tr>/g)!.find((r) => r.includes(d.metrics.states.top[i].state_name))!
    expect(row).toContain('not published by Census')
    expect(countsCsvFor(d)).toContain(`state_employees,${i + 1} ${d.metrics.states.top[i].state_name},not published by Census,`)
  })

  it('a doc with the employment cell nulled renders the words, and the claim list never records a number for it', () => {
    const d = structuredClone(fixtures[0])
    d.metrics.states.top[0].employees = null
    d.metrics.states.top[0].payroll_per_employee = null
    d.metrics.size.employment_20_99 = null
    const p = industryPage(d)
    const out = html(p.CONTENT)
    expect(out).toContain('not published by Census')
    expect(p.claims.some((c) => c.path === 'metrics.states.top.0.employees' || c.path === 'metrics.size.employment_20_99.employees')).toBe(false)
    expect(p.claims.map((c) => claimViolation(d, c)).filter(Boolean)).toEqual([])
    expect(countsCsvFor(d)).toContain('employees_at_20_to_99_establishments,')
  })

  it('a class Census does not publish is marked derived in the caption', () => {
    const derived = fixtures.find((f) => f.metrics.size.bands.some((b) => b.derived))
    if (derived) expect(html(industryPage(derived).CONTENT)).toContain('Census gives no figure for one class')
  })
})

describe('across industries', () => {
  const all = [...fixtures, ...live.filter((l) => !fixtures.some((f) => f.slug === l.slug))]
  it('no two industry pages share the same set of headline numbers or the same lede', () => {
    const pages = all.map((d) => industryPage(d))
    const sets = pages.map((p, i) => JSON.stringify(p.headline.map((h) => get(all[i], h))))
    expect(new Set(sets).size).toBe(sets.length)
    const ledes = pages.map((p) => p.CONTENT.lede)
    expect(new Set(ledes).size).toBe(ledes.length)
  })

  it('every industry slug is url safe and unique, and every NAICS code is unique', () => {
    for (const s of all) expect(s.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(new Set(all.map((s) => s.slug)).size).toBe(all.length)
    expect(new Set(all.map((s) => s.naics)).size).toBe(all.length)
  })

  it('the hub numbers equal the industry JSON and its CSV lists every industry', () => {
    const hub = hubPage(all)
    expect(hub.claims.map((c) => claimViolation({ list: all }, c)).filter(Boolean)).toEqual([])
    expect(countsHubCsv(all).trim().split('\n').length).toBe(all.length + 1)
  })
})

describe('mutation proof: the checks fail on a wrong page', () => {
  const s = fixtures[0]
  const page = industryPage(s)
  it('a claim that disagrees with the JSON is reported', () => {
    expect(claimViolation(s, { ...page.claims[0], value: page.claims[0].value + 1 })).not.toBeNull()
    expect(claimViolation(s, { ...page.claims[0], text: '1' })).not.toBeNull()
  })
  it('a hand-typed number in the copy is reported', () => {
    const tampered = html(page.CONTENT).replace('<h1', '<p>We counted 98,765 more businesses.</p><h1')
    expect(unexplainedNumbers(tampered, s, page.claims)).toContain('98,765')
  })
  it('a state row with a real 0 shows 0 and not the words, so the two are told apart', () => {
    const d = structuredClone(s)
    d.metrics.states.top[0].employees = 0
    const out = html(industryPage(d).CONTENT)
    const row = out.match(/<tr[^>]*>(?:(?!<\/tr>)[\s\S])*?<\/tr>/g)!.find((r) => r.includes(d.metrics.states.top[0].state_name))!
    expect(row).not.toContain('not published by Census')
  })
})

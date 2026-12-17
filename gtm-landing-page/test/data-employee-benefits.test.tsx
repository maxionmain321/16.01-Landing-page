/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { dataPages, hubPage, statePage, type Claim } from '@/content/data/employee-benefits'
import { benefitsStates, benefitsCsvFor as csvFor, benefitsHubCsv as hubCsv, benefitsStatePath as statePath, type BenefitsState } from '@/lib/benefits-data'
import { DATA_PAGES, allPages } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * /data/employee-benefits pages (MAX-738): every number on a page is a recorded claim that equals the JSON value it names (or a
 * sum / share recomputed from JSON values), every state page carries at least 5 of them, and no two state pages share the
 * same headline numbers. The 36 generic page checks run on these pages in test/page-best-practices.test.tsx.
 */

const states = benefitsStates()
const pages = dataPages()
const statePages = pages.slice(1)
const byState = new Map(states.map((s) => [s.state, s]))

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const get = (doc: unknown, path: string) => path.split('.').reduce<any>((o, k) => o?.[k], doc)
const fi = (v: number) => v.toLocaleString('en-US')

/** Recompute a claim from the JSON. Returns a violation string or null. */
export function claimViolation(doc: unknown, c: Claim): string | null {
  if (c.op === 'sum') {
    const v = c.parts!.reduce((a, p) => a + get(doc, p), 0)
    return v === c.value && fi(v) === c.text ? null : `${c.path}: sum ${v} vs claim ${c.value} "${c.text}"`
  }
  if (c.op === 'pct') {
    const v = Math.round((1000 * c.parts!.reduce((a, p) => a + get(doc, p), 0)) / get(doc, c.of!)) / 10
    return v === c.value && `${v.toFixed(1)}%` === c.text ? null : `${c.path}: share ${v} vs claim ${c.value} "${c.text}"`
  }
  const v = get(doc, c.path)
  if (c.op === 'abs') return Math.abs(v) === c.value && `${Math.abs(v).toFixed(1)}%` === c.text ? null : `${c.path}: abs ${v} vs claim ${c.value} "${c.text}"`
  if (c.op === 'usd') return v === c.value && `$${fi(v)}` === c.text ? null : `${c.path}: usd ${v} vs claim ${c.value} "${c.text}"`
  const text = c.text.endsWith('%') ? `${(v as number).toFixed(1)}%` : fi(v)
  return v === c.value && text === c.text ? null : `${c.path}: JSON ${v} vs claim ${c.value} "${c.text}"`
}

const html = (cont: Parameters<typeof AnswerPage>[0]) => renderToStaticMarkup(<AnswerPage {...cont} />)

/** Number tokens in the reader copy that no claim, JSON value or structural constant explains. */
export function unexplainedNumbers(page: string, doc: unknown, claims: Claim[]): string[] {
  const d = new DOMParser().parseFromString(page, 'text/html')
  const art = d.querySelector('article')!.cloneNode(true) as Element
  art.querySelectorAll('svg, #sources, nav, script').forEach((e) => e.remove())
  // Tags become spaces so adjacent table cells do not fuse into one token.
  const text = art.innerHTML.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&')
    .replace(/Updated \d{4}-\d{2}-\d{2}/g, ' ')
    .replace(/\b\d{4}-\d{2}(-\d{2})?\b/g, ' ')
    .replace(/\b[a-z0-9]{4}-[a-z0-9]{4}\b/g, ' ')
    .replace(/F_5500|F_SCH_A/g, ' ')
    .replace(/Form 5500|Schedule A/g, ' ')
    .replace(/\b20\d\d\b/g, ' ')
    .replace(/Book a 20 minute call/g, ' ')
  // table ranks, top 3, 12 months, the form number, size band edges and the stated rule thresholds (100 to 499 participants, 1,000 or more, 25,000,000 dollar plausibility cap)
  const allowed = new Set<string>(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '5500', '100', '199', '200', '499', '500', '999', '1,000', '4,999', '5,000', '25,000,000'])
  const walk = (v: unknown) => {
    if (typeof v === 'number') {
      allowed.add(fi(v)).add(String(v)).add(v.toFixed(1)).add(fi(Math.abs(v))).add(Math.abs(v).toFixed(1))
    } else if (typeof v === 'string') for (const m of v.match(/\d+/g) ?? []) allowed.add(m)
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(doc)
  for (const c of claims) allowed.add(c.text.replace('%', ''))
  const out: string[] = []
  for (const m of text.matchAll(/\d[\d,]*(?:\.\d+)?/g)) {
    const tok = m[0].replace(/[,.]$/, '')
    if (!allowed.has(tok) && !allowed.has(tok.replace(/,/g, ''))) out.push(tok)
  }
  return out
}

describe('the hub appears only once a state file exists', () => {
  it('dataPages() is empty with no state file and hub-plus-states otherwise', () => {
    expect(pages.length).toBe(states.length === 0 ? 0 : states.length + 1)
  })
})

describe('the data pages are registered', () => {
  it('has a hub plus one page per state JSON file, in the sitemap list and the Markdown list', () => {
    // Count-agnostic: pages arrive one at a time (seo_drip_publish.py). With no state file there is no hub and no page at all.
    expect(new Set(states.map((s) => s.state)).size).toBe(states.length)
    const trucking = DATA_PAGES.filter((p) => /^\/data\/employee-benefits(\/[a-z]{2})?$/.test(p.path))
    expect(trucking.length).toBe(states.length === 0 ? 0 : states.length + 1)
    if (states.length > 0) expect(trucking[0].path).toBe('/data/employee-benefits')
    for (const p of trucking) {
      expect(allPages().map((x) => x.path)).toContain(p.path)
      expect(MD_PATHS).toContain(p.path)
      expect(p.kind).toBe('data')
    }
  })

  it.skipIf(states.length === 0)('the hub links every state page, and every state page links the hub', () => {
    const hubHtml = html(hubPage(states).CONTENT)
    for (const s of states) expect(hubHtml).toContain(`href="${statePath(s.state)}"`)
    for (const p of statePages) expect(html(p.CONTENT)).toContain('href="/data/employee-benefits"')
  })
})

describe.each(statePages.map((p, i) => [p.path, p, states[i]] as const))('%s', (_path, page, doc) => {
  const out = html(page.CONTENT)

  it('carries at least 5 numeric claims, each equal to its JSON value', () => {
    expect(page.claims.length).toBeGreaterThanOrEqual(5)
    expect(page.claims.map((c) => claimViolation(doc, c)).filter(Boolean)).toEqual([])
  })

  it('every number in the reader copy is one of those claims or a JSON value', () => {
    expect(unexplainedNumbers(out, doc, page.claims)).toEqual([])
  })

  it('has no em or en dash, no dollar amount except recorded broker figures, and no plan sponsor in its copy, JSON or CSV', () => {
    for (const d of [EM_DASH, EN_DASH]) {
      expect(out.includes(d)).toBe(false)
      expect(csvFor(doc).includes(d)).toBe(false)
    }
    const visible = out.replace(/<script[\s\S]*?<\/script>/g, '')
    const usd = new Set(page.claims.filter((c) => c.op === 'usd').map((c) => c.text))
    // Every "$" in the copy starts a recorded dollar claim: no Maxionlabs price or rate can ride in.
    expect((visible.match(/\$/g) ?? []).length).toBe((visible.match(/\$\d(?:[\d,]*\d)?/g) ?? []).length)
    for (const t of visible.match(/\$\d(?:[\d,]*\d)?/g) ?? []) expect(usd.has(t), t).toBe(true)
    // Aggregate only: no sponsor, plan name, administrator or EIN field ever reaches the JSON, and no sponsor column the CSV.
    expect(JSON.stringify(doc)).not.toMatch(/"(spons\w*|plan_name|admin\w*|\w*ein)"\s*:/i)
    expect(csvFor(doc).split('\n')[0]).not.toMatch(/spons|plan_name|admin|ein/i)
  })

  it('answers in the first 100 words with the headline numbers and says when the data was pulled', () => {
    const first100 = (new DOMParser().parseFromString(out, 'text/html').querySelector('h1 + p')!.textContent ?? '').split(/\s+/).slice(0, 100).join(' ')
    expect(first100).toContain(fi(doc.metrics.welfare_plans.value))
    expect(first100).toContain(`${doc.metrics.renewal_months.peak_pct.toFixed(1)}%`)
    expect(first100).toContain(`${doc.metrics.broker_compensation.share_reporting_pct.toFixed(1)}%`)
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
    expect(page.CONTENT.faq[0].q).toBe(`How many employee benefit plans file a Form 5500 in ${doc.state_name}?`)
    expect(out).toContain(`href="${page.path}.csv"`)
  })

  it('CSV rows carry the same values as the JSON', () => {
    const csv = csvFor(doc).trim().split('\n')
    expect(csv[0]).toBe('metric,detail,value,unit,datasets,plan_year,data_through,pulled_at')
    const row = (metric: string, detail: string) => csv.find((l) => l.startsWith(`${metric},${detail},`))!.split(',')[2]
    expect(Number(row('welfare_plans', doc.state_name))).toBe(doc.metrics.welfare_plans.value)
    expect(Number(row('broker_total', doc.state_name))).toBe(doc.metrics.broker_compensation.total)
    expect(Number(row('broker_share_reporting', doc.state_name))).toBe(doc.metrics.broker_compensation.share_reporting_pct)
    expect(Number(row('renewal_month_plans', MONTHS[doc.metrics.renewal_months.peak_month - 1]))).toBe(doc.metrics.renewal_months.peak_count)
    for (const l of csv.slice(1)) expect(l.split(',').length).toBeGreaterThanOrEqual(8)
  })
})

describe('across states', () => {
  it('no two state pages share the same set of headline numbers', () => {
    const sets = statePages.map((p, i) => JSON.stringify(p.headline.map((h) => get(states[i], h))))
    expect(new Set(sets).size).toBe(sets.length)
    // And the visible headline text differs too, not just the JSON path values.
    const ledes = statePages.map((p) => p.CONTENT.lede)
    expect(new Set(ledes).size).toBe(ledes.length)
  })

  it('every state JSON metric carries dataset names, plan year, a query description, a pulled_at timestamp and the data cut-off date', () => {
    for (const s of states)
      for (const [name, m] of Object.entries(s.metrics)) {
        const p = m as { datasets: string[]; plan_year: number; query: string; pulled_at: string; data_through: string }
        expect(p.plan_year, `${s.state} ${name}`).toBe(s.plan_year)
        expect(p.data_through, `${s.state} ${name}`).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(p.datasets.length, `${s.state} ${name}`).toBeGreaterThan(0)
        expect(p.query.length, `${s.state} ${name}`).toBeGreaterThan(10)
        expect(p.pulled_at, `${s.state} ${name}`).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)
      }
  })

  it.skipIf(states.length === 0)('the hub numbers equal the state JSON and its CSV lists every state', () => {
    const hub = hubPage(states)
    expect(hub.claims.map((c) => claimViolation({ states }, c)).filter(Boolean)).toEqual([])
    expect(hubCsv(states).trim().split('\n').length).toBe(states.length + 1)
  })
})

describe.skipIf(states.length === 0)('mutation proof: the checks fail on a wrong page', () => {
  // The describe body still runs when skipped, so build the fixtures only when a state file exists.
  const s = states[0] as BenefitsState
  const page = states.length > 0 ? statePage(s) : (undefined as never)
  it('a claim that disagrees with the JSON is reported', () => {
    expect(claimViolation(s, { ...page.claims[0], value: page.claims[0].value + 1 })).not.toBeNull()
    expect(claimViolation(s, { ...page.claims[0], text: '1' })).not.toBeNull()
  })
  it('a hand-typed number in the copy is reported', () => {
    const tampered = html(page.CONTENT).replace('<h1', '<p>We counted 98,765 more plans.</p><h1')
    expect(unexplainedNumbers(tampered, s, page.claims)).toContain('98,765')
  })
  it.skipIf(states.length < 2)('two states with equal headline numbers would be caught', () => {
    const a = JSON.stringify(page.headline.map((h) => get(s, h)))
    expect(a).not.toBe(JSON.stringify(statePage(states[1]).headline.map((h) => get(states[1], h))))
  })
})

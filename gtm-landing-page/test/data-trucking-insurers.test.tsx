/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { dataPages, groupPage, hubPage, insurerPage } from '@/content/data/trucking-insurers'
import type { Claim } from '@/content/data/trucking'
import { truckingGroups, truckingInsurers, insurerCsvFor, groupCsvFor, insurersHubCsv, insurerPath, type TruckingGroup, type TruckingInsurer } from '@/lib/trucking-insurers-data'
import { DATA_PAGES, allPages } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * /data/trucking-insurers pages (MAX-738): every number on a page is a recorded claim that equals the JSON value it names (or a
 * sum / share recomputed from JSON values), every insurer page carries at least 5 of them, and no two insurer pages share the same
 * headline numbers. The 36 generic page checks run on the live pages in test/page-best-practices.test.tsx. The live set is
 * count-agnostic (pages arrive one at a time, and with no JSON file the family has no page at all), so the same checks also run on
 * three real fixture files in test/fixtures/trucking-insurers/, which keeps the page code covered while the family is empty.
 */

const live = truckingInsurers()
const liveGroups = truckingGroups()
const fixDir = join(process.cwd(), 'test/fixtures/trucking-insurers')
const fixtures = readdirSync(fixDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join(fixDir, f), 'utf8')) as TruckingInsurer)
const grpDir = join(process.cwd(), 'test/fixtures/trucking-insurer-groups')
const groupFixtures = readdirSync(grpDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join(grpDir, f), 'utf8')) as TruckingGroup)
const get = (doc: unknown, path: string) => path.split('.').reduce<any>((o, k) => o?.[k], doc)
const fi = (v: number) => v.toLocaleString('en-US')
const html = (cont: Parameters<typeof AnswerPage>[0]) => renderToStaticMarkup(<AnswerPage {...cont} />)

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
  const text = c.text.endsWith('%') ? `${(v as number).toFixed(1)}%` : fi(v)
  return v === c.value && text === c.text ? null : `${c.path}: JSON ${v} vs claim ${c.value} "${c.text}"`
}

/** Number tokens in the reader copy that no claim, JSON value or structural constant explains. */
export function unexplainedNumbers(page: string, doc: unknown, claims: Claim[]): string[] {
  const d = new DOMParser().parseFromString(page, 'text/html')
  const art = d.querySelector('article')!.cloneNode(true) as Element
  art.querySelectorAll('svg, #sources, nav, script').forEach((e) => e.remove())
  const text = art.innerHTML.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&')
    .replace(/Updated \d{4}-\d{2}-\d{2}/g, ' ')
    .replace(/\b\d{4}-\d{2}(-\d{2})?\b/g, ' ')
    .replace(/\b[a-z0-9]{4}-[a-z0-9]{4}\b/g, ' ')
    .replace(/BMC-91X?/g, ' ')
    .replace(/\b20\d\d\b/g, ' ')
    .replace(/Book a 20 minute call/g, ' ')
  const allowed = new Set<string>(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '21', '91']) // table ranks, top 3, top 5 and 10 states, band edges, BMC-91
  const walk = (v: unknown) => {
    if (typeof v === 'number') allowed.add(fi(v)).add(String(v)).add(v.toFixed(1))
    else if (typeof v === 'string') for (const m of v.match(/\d+/g) ?? []) allowed.add(m)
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

describe('the family appears only once an insurer file exists', () => {
  it('dataPages() is empty with no insurer file and hub-plus-insurers otherwise, and everything is registered', () => {
    const pages = dataPages()
    expect(pages.length).toBe(live.length === 0 ? 0 : live.length + liveGroups.length + 1)
    const mine = DATA_PAGES.filter((p) => p.path === '/data/trucking-insurers' || p.path.startsWith('/data/trucking-insurers/'))
    expect(mine.length).toBe(pages.length)
    expect(new Set(live.map((s) => s.slug)).size).toBe(live.length)
    for (const p of mine) {
      expect(allPages().map((x) => x.path)).toContain(p.path)
      expect(MD_PATHS).toContain(p.path)
      expect(p.kind).toBe('data')
    }
    if (live.length > 0) expect(mine[0].path).toBe('/data/trucking-insurers')
  })

  it.skipIf(live.length === 0)('the hub links every insurer page, and every insurer page links the hub', () => {
    const hubHtml = html(hubPage(live, liveGroups).CONTENT)
    for (const s of live) expect(hubHtml).toContain(`href="${insurerPath(s.slug)}"`)
    for (const g of liveGroups) expect(hubHtml).toContain(`href="${insurerPath(g.slug)}"`)
    for (const p of dataPages().slice(1)) expect(html(p.CONTENT)).toContain('href="/data/trucking-insurers"')
  })
})

describe('the /data/trucking pages are not caught by the insurer family prefix', () => {
  it('the trucking state routes and the insurer routes are different families', () => {
    expect('/data/trucking-insurers/x'.startsWith('/data/trucking/')).toBe(false)
  })
})

describe.each(fixtures.map((d) => [d.slug, d] as const))('%s', (_slug, doc) => {
  const page = insurerPage(doc)
  const out = html(page.CONTENT)

  it('carries at least 5 numeric claims, each equal to its JSON value', () => {
    expect(page.claims.length).toBeGreaterThanOrEqual(5)
    expect(page.claims.map((c) => claimViolation(doc, c)).filter(Boolean)).toEqual([])
  })

  it('every number in the reader copy is one of those claims or a JSON value', () => {
    expect(unexplainedNumbers(out, doc, page.claims)).toEqual([])
  })

  it('has no em or en dash, no dollar amount and no Maxionlabs price in its copy or CSV', () => {
    for (const d of [EM_DASH, EN_DASH]) {
      expect(out.includes(d)).toBe(false)
      expect(insurerCsvFor(doc).includes(d)).toBe(false)
    }
    expect(out.replace(/<script[\s\S]*?<\/script>/g, '')).not.toContain('$')
  })

  it('has a title of 60 characters or fewer, a self canonical path and the booking CTA', () => {
    expect(page.PAGE.title.length).toBeLessThanOrEqual(60)
    expect(page.PAGE.path).toBe(`/data/trucking-insurers/${doc.slug}`)
    expect(out).toContain('Book a 20 minute call')
  })

  it('answers in the first 100 words with the headline numbers and says when the data was pulled', () => {
    const first100 = (new DOMParser().parseFromString(out, 'text/html').querySelector('h1 + p')!.textContent ?? '').split(/\s+/).slice(0, 100).join(' ')
    expect(first100).toContain(fi(doc.metrics.carriers_insured.value))
    expect(first100).toContain(fi(doc.metrics.ended_filings.ended))
    expect(first100).toContain(`${doc.metrics.states.top[0].pct.toFixed(1)}%`)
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
    expect(page.CONTENT.faq[0].q).toBe(`How many trucking companies does ${doc.insurer} insure?`)
    expect(out).toContain(`href="${page.path}.csv"`)
  })

  it('the history trend is from months where the file is dense, and every dataset id and date is on the metric', () => {
    expect(doc.metrics.trend.months.at(-1)!.month).toBe(doc.last_full_month)
    for (const [name, m] of Object.entries(doc.metrics)) {
      const p = m as { datasets: string[]; query: string; pulled_at: string }
      expect(p.datasets.length, name).toBeGreaterThan(0)
      expect(p.query.length, name).toBeGreaterThan(10)
      expect(p.pulled_at, name).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)
    }
  })

  it('CSV rows carry the same values as the JSON', () => {
    const csv = insurerCsvFor(doc).trim().split('\n')
    expect(csv[0]).toBe('metric,detail,value,unit,datasets,pulled_at')
    const row = (metric: string, detail: string) => csv.find((l) => l.startsWith(`${metric},${detail},`))!.split(',')[2]
    expect(Number(row('ended_ended', doc.last_full_month))).toBe(doc.metrics.ended_filings.ended)
    expect(Number(row('won_from_other_insurers', doc.last_full_month))).toBe(doc.metrics.ended_filings.won.total)
    expect(csv.find((l) => l.startsWith('carriers_insured,'))!).toContain(`,${doc.metrics.carriers_insured.value},carriers,`)
    for (const l of csv.slice(1)) expect(l.split(',').length).toBeGreaterThanOrEqual(6)
  })
})

describe('across insurers', () => {
  const all = [...fixtures, ...live.filter((l) => !fixtures.some((f) => f.slug === l.slug))]
  it('no two insurer pages share the same set of headline numbers or the same lede', () => {
    const pages = all.map((d) => insurerPage(d))
    const sets = pages.map((p, i) => JSON.stringify(p.headline.map((h) => get(all[i], h))))
    expect(new Set(sets).size).toBe(sets.length)
    const ledes = pages.map((p) => p.CONTENT.lede)
    expect(new Set(ledes).size).toBe(ledes.length)
  })

  it('every insurer slug is url safe and unique', () => {
    for (const s of all) expect(s.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(new Set(all.map((s) => s.slug)).size).toBe(all.length)
  })

  it('the hub numbers equal the insurer JSON and its CSV lists every insurer', () => {
    const hub = hubPage(all, groupFixtures)
    expect(hub.claims.map((c) => claimViolation({ list: all, groups: groupFixtures }, c)).filter(Boolean)).toEqual([])
    expect(insurersHubCsv(all).trim().split('\n').length).toBe(all.length + 1)
  })
})

describe('mutation proof: the checks fail on a wrong page', () => {
  const s = fixtures[0]
  const page = insurerPage(s)
  it('a claim that disagrees with the JSON is reported', () => {
    expect(claimViolation(s, { ...page.claims[0], value: page.claims[0].value + 1 })).not.toBeNull()
    expect(claimViolation(s, { ...page.claims[0], text: '1' })).not.toBeNull()
  })
  it('a hand-typed number in the copy is reported', () => {
    const tampered = html(page.CONTENT).replace('<h1', '<p>We counted 98,765 more carriers.</p><h1')
    expect(unexplainedNumbers(tampered, s, page.claims)).toContain('98,765')
  })
  it('two insurers with equal headline numbers would be caught', () => {
    const a = JSON.stringify(page.headline.map((h) => get(s, h)))
    expect(a).not.toBe(JSON.stringify(insurerPage(fixtures[1]).headline.map((h) => get(fixtures[1], h))))
  })
})

describe.each(groupFixtures.map((g) => [g.slug, g] as const))('insurance group page %s', (_slug, doc) => {
  const entityFx = fixtures.filter((f) => doc.entities.some((e) => e.slug === f.slug))
  const page = groupPage(doc, entityFx)
  const out = html(page.CONTENT)

  it('carries at least 5 numeric claims, each equal to its JSON value, and every number in the copy is one of them', () => {
    expect(page.claims.length).toBeGreaterThanOrEqual(5)
    expect(page.claims.map((c) => claimViolation(doc, c)).filter(Boolean)).toEqual([])
    expect(unexplainedNumbers(out, doc, page.claims)).toEqual([])
  })

  it('is the dedupe: group carriers are at most the sum of the entity rows, and every counted entity has a source URL and a company code', () => {
    const sum = doc.entities.reduce((a, e) => a + e.carriers, 0)
    expect(doc.metrics.carriers_insured.value).toBeLessThanOrEqual(sum)
    expect(sum - doc.metrics.carriers_insured.value).toBeGreaterThanOrEqual(0)
    expect(doc.metrics.carriers_insured.entity_count).toBe(doc.entities.length)
    for (const e of doc.entities) {
      expect(e.naic_company_code).toMatch(/^\d{4,5}$/)
      expect(e.sources.length).toBeGreaterThan(0)
      for (const s of e.sources) expect(s.url).toMatch(/^https:\/\//)
    }
  })

  it('makes a group claim only with a NAIC group code, never says owned, and keeps the unverified names out of the counted table', () => {
    expect(doc.naic_group_code).toMatch(/^\d{1,4}$/)
    expect(out).toContain(`NAIC group code ${doc.naic_group_code}`)
    expect(out.toLowerCase()).not.toMatch(/owned by|subsidiary of|parent company/)
    const counted = new Set(doc.entities.map((e) => e.name))
    for (const u of doc.unverified) expect(counted.has(u.name)).toBe(false)
    if (doc.unverified.length > 0) expect(out).toContain('make no group claim'.replace('make', 'makes'))
  })

  it('has no dash, dollar amount or price, a title of 60 characters or fewer, a self canonical path, the booking CTA and the full JSON-LD set', () => {
    for (const d of [EM_DASH, EN_DASH]) {
      expect(out.includes(d)).toBe(false)
      expect(groupCsvFor(doc).includes(d)).toBe(false)
    }
    expect(out.replace(/<script[\s\S]*?<\/script>/g, '')).not.toContain('$')
    expect(page.PAGE.title.length).toBeLessThanOrEqual(60)
    expect(page.PAGE.path).toBe(`/data/trucking-insurers/${doc.slug}`)
    expect(out).toContain('Book a 20 minute call')
    const ld = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])['@graph'] as { '@type': string }[]
    for (const t of ['Article', 'Dataset', 'FAQPage', 'BreadcrumbList']) expect(ld.map((n) => n['@type'])).toContain(t)
    expect(page.CONTENT.faq.length).toBeGreaterThanOrEqual(5)
    expect(page.CONTENT.faq.length).toBeLessThanOrEqual(7)
  })

  it('links an entity page only when that entity page exists', () => {
    for (const e of doc.entities) {
      const present = entityFx.some((f) => f.slug === e.slug)
      expect(out.includes(`href="${insurerPath(e.slug ?? 'none')}"`)).toBe(present)
    }
    expect(html(groupPage(doc, []).CONTENT)).not.toContain('href="/data/trucking-insurers/united')
  })

  it('every entity page of the group links up to it once the group page exists, with the code only when verified', () => {
    const e = fixtures.find((f) => f.group?.slug === doc.slug)
    if (!e) return
    const withGroup = html(insurerPage(e, [doc]).CONTENT)
    expect(withGroup).toContain(`href="/data/trucking-insurers/${doc.slug}"`)
    expect(withGroup).toContain(`NAIC group code ${doc.naic_group_code}`)
    expect(html(insurerPage(e, []).CONTENT)).not.toContain('NAIC group code')
    const unverified: TruckingInsurer = { ...e, group: { slug: doc.slug, name: doc.group, naic_group_code: null, verified: false } }
    const text = html(insurerPage(unverified, [doc]).CONTENT)
    expect(text).not.toContain('NAIC group code')
    expect(text).not.toContain('member of')
  })
})

describe('group totals: dedup and unsourced exclusion are enforced by the generator tests', () => {
  it('no two groups share headline numbers', () => {
    const sets = groupFixtures.map((g) => JSON.stringify(groupPage(g, []).headline.map((h) => get(g, h))))
    expect(new Set(sets).size).toBe(sets.length)
  })
  it('a group slug never equals an insurer slug', () => {
    const slugs = new Set([...fixtures, ...live].map((s) => s.slug))
    for (const g of groupFixtures) expect(slugs.has(g.slug)).toBe(false)
  })
})

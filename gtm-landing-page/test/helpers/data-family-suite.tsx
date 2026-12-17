/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { AnswerPage } from '@/components/answer/AnswerPage'
import type { Claim, DataPage } from '@/content/data/employee-benefits'
import { cell } from '@/lib/benefits-data'
import { EM_DASH, EN_DASH } from './copy-guards'

/**
 * Shared checks for the data families built from JSON (MAX-738): every number on a page is a recorded claim that equals the JSON value
 * it names (or a sum or share recomputed from JSON values), every detail page carries at least 5 of them, no two pages share headline
 * numbers, no sponsor field reaches the JSON or CSV, and the hub numbers equal the JSON. Same logic as test/data-employee-benefits.test.tsx.
 */

const fi = (v: number) => v.toLocaleString('en-US')
const get = (doc: unknown, path: string) => path.split('.').reduce<any>((o, k) => o?.[k], doc)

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

export const html = (cont: Parameters<typeof AnswerPage>[0]) => renderToStaticMarkup(<AnswerPage {...cont} />)

/** Number tokens in the reader copy that no claim, JSON value or structural constant explains. */
export function unexplainedNumbers(page: string, doc: unknown, claims: Claim[], extraAllowed: string[] = []): string[] {
  const d = new DOMParser().parseFromString(page, 'text/html')
  const art = d.querySelector('article')!.cloneNode(true) as Element
  art.querySelectorAll('svg, #sources, nav, script').forEach((e) => e.remove())
  const text = art.innerHTML.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&')
    .replace(/Updated \d{4}-\d{2}-\d{2}/g, ' ')
    .replace(/\b\d{4}-\d{2}(-\d{2})?\b/g, ' ')
    .replace(/\b[a-z0-9]{4}-[a-z0-9]{4}\b/g, ' ')
    .replace(/F_5500|F_SCH_A/g, ' ')
    .replace(/Form 5500|Schedule A/g, ' ')
    .replace(/\b20\d\d\b/g, ' ')
    .replace(/Book a 20 minute call/g, ' ')
  const allowed = new Set<string>(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '5500', '100', '199', '200', '499', '500', '999', '1,000', '4,999', '5,000', '25,000,000', ...extraAllowed])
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

export type SuiteConfig<T> = {
  label: string
  hubPath: string
  docs: T[]
  pages: DataPage[] // hub first, then one per doc
  hubOf: (docs: T[]) => DataPage
  /** The object the hub recorder read from, e.g. { carriers: docs }. */
  hubDoc: (docs: T[]) => unknown
  csvFor: (d: T) => string
  hubCsv: (docs: T[]) => string
  pathOf: (d: T) => string
  /** First FAQ question of a detail page. */
  firstFaq: (d: T) => string
  /** Values that must appear in the first 100 words: [text]. */
  first100: (d: T) => string[]
  /** Numbers the copy may contain that are not JSON values (structural constants such as NAICS ranges). */
  extraAllowed?: string[]
  /** CSV rows (metric, detail) to compare to JSON: [metric, detail, expected]. */
  csvChecks: (d: T) => [string, string, number][]
  /** Fields that must be present with provenance. */
  metricNames: string[]
}

export function defineFamilySuite<T extends { pulled_at: string; plan_year: number; data_through: string; metrics: Record<string, any> }>(cfg: SuiteConfig<T>) {
  const { docs, pages } = cfg
  const detail = pages.slice(1)
  describe(`${cfg.label}: hub appears only once a JSON file exists`, () => {
    it('dataPages() is empty with no file and hub-plus-pages otherwise', () => {
      expect(pages.length).toBe(docs.length === 0 ? 0 : docs.length + 1)
    })
    it.skipIf(docs.length === 0)('hub links every page and every page links the hub', () => {
      const hubHtml = html(cfg.hubOf(docs).CONTENT)
      for (const d of docs) expect(hubHtml).toContain(`href="${cfg.pathOf(d)}"`)
      for (const p of detail) expect(html(p.CONTENT)).toContain(`href="${cfg.hubPath}"`)
    })
  })

  describe.each(detail.map((p, i) => [p.path, p, docs[i]] as const))(`${cfg.label} %s`, (_path, page, doc) => {
    const out = html(page.CONTENT)
    it('carries at least 5 numeric claims, each equal to its JSON value', () => {
      expect(page.claims.length).toBeGreaterThanOrEqual(5)
      expect(page.claims.map((c) => claimViolation(doc, c)).filter(Boolean)).toEqual([])
    })
    it('every number in the reader copy is one of those claims or a JSON value', () => {
      expect(unexplainedNumbers(out, doc, page.claims, cfg.extraAllowed)).toEqual([])
    })
    it('has no em or en dash, no unrecorded dollar amount and no plan sponsor field in its copy, JSON or CSV', () => {
      for (const d of [EM_DASH, EN_DASH]) {
        expect(out.includes(d)).toBe(false)
        expect(cfg.csvFor(doc).includes(d)).toBe(false)
      }
      const visible = out.replace(/<script[\s\S]*?<\/script>/g, '')
      const usd = new Set(page.claims.filter((c) => c.op === 'usd').map((c) => c.text))
      expect((visible.match(/\$/g) ?? []).length).toBe((visible.match(/\$\d(?:[\d,]*\d)?/g) ?? []).length)
      for (const t of visible.match(/\$\d(?:[\d,]*\d)?/g) ?? []) expect(usd.has(t), t).toBe(true)
      expect(JSON.stringify(doc)).not.toMatch(/"(spons\w*|plan_name|admin\w*|\w*ein)"\s*:/i)
      expect(cfg.csvFor(doc).split('\n')[0]).not.toMatch(/spons|plan_name|admin|ein/i)
    })
    it('answers in the first 100 words with the headline numbers and says when the data was pulled', () => {
      const first100 = (new DOMParser().parseFromString(out, 'text/html').querySelector('h1 + p')!.textContent ?? '').split(/\s+/).slice(0, 100).join(' ')
      for (const t of cfg.first100(doc)) expect(first100).toContain(t)
      expect(out).toContain(`Updated ${doc.pulled_at.slice(0, 10)}`)
    })
    it('emits Article, Dataset, FAQPage and BreadcrumbList JSON-LD with a CSV distribution', () => {
      const ld = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])['@graph'] as { '@type': string }[]
      const types = ld.map((n) => n['@type'])
      for (const t of ['Article', 'Dataset', 'FAQPage', 'BreadcrumbList']) expect(types).toContain(t)
      const ds = ld.find((n) => n['@type'] === 'Dataset') as any
      expect(ds.license).toBe('https://creativecommons.org/licenses/by/4.0/')
      expect(ds.distribution[0].contentUrl).toBe(`https://www.maxionlabs.com${page.path}.csv`)
      expect(page.PAGE.title.length).toBeLessThanOrEqual(60)
    })
    it('has 5 to 7 FAQ questions phrased as searches, and a CSV link', () => {
      expect(page.CONTENT.faq.length).toBeGreaterThanOrEqual(5)
      expect(page.CONTENT.faq.length).toBeLessThanOrEqual(7)
      expect(page.CONTENT.faq[0].q).toBe(cfg.firstFaq(doc))
      for (const f of page.CONTENT.faq) expect(f.q.endsWith('?')).toBe(true)
      expect(out).toContain(`href="${page.path}.csv"`)
    })
    it('CSV rows carry the same values as the JSON', () => {
      const csv = cfg.csvFor(doc).trim().split('\n')
      expect(csv[0]).toBe('metric,detail,value,unit,datasets,plan_year,data_through,pulled_at')
      for (const [metric, detail, want] of cfg.csvChecks(doc)) {
        const prefix = `${metric},${cell(detail)},`
        expect(Number(csv.find((l) => l.startsWith(prefix))!.slice(prefix.length).split(',')[0]), `${metric} ${detail}`).toBe(want)
      }
      for (const l of csv.slice(1)) expect(l.split(',').length).toBeGreaterThanOrEqual(8)
    })
  })

  describe(`${cfg.label}: across pages`, () => {
    it('no two pages share the same set of headline numbers or the same lede', () => {
      const sets = detail.map((p, i) => JSON.stringify(p.headline.map((h) => get(docs[i], h))))
      expect(new Set(sets).size).toBe(sets.length)
      const ledes = detail.map((p) => p.CONTENT.lede)
      expect(new Set(ledes).size).toBe(ledes.length)
    })
    it('every JSON metric carries dataset names, plan year, a query description, a pulled_at timestamp and the data cut-off date', () => {
      for (const d of docs)
        for (const name of cfg.metricNames) {
          const p = d.metrics[name] as { datasets: string[]; plan_year: number; query: string; pulled_at: string; data_through: string }
          expect(p.plan_year, name).toBe(d.plan_year)
          expect(p.data_through, name).toMatch(/^\d{4}-\d{2}-\d{2}$/)
          expect(p.datasets.length, name).toBeGreaterThan(0)
          expect(p.query.length, name).toBeGreaterThan(10)
          expect(p.pulled_at, name).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)
        }
    })
    it.skipIf(docs.length === 0)('the hub numbers equal the JSON and its CSV lists every page', () => {
      const hub = cfg.hubOf(docs)
      expect(hub.claims.length).toBeGreaterThan(0)
      expect(hub.claims.map((c) => claimViolation(cfg.hubDoc(docs), c)).filter(Boolean)).toEqual([])
      expect(cfg.hubCsv(docs).trim().split('\n').length).toBe(docs.length + 1)
    })
  })

  describe.skipIf(docs.length === 0)(`${cfg.label}: mutation proof, the checks fail on a wrong page`, () => {
    const s = docs[0]
    const page = docs.length > 0 ? detail[0] : (undefined as never)
    it('a claim that disagrees with the JSON is reported', () => {
      expect(claimViolation(s, { ...page.claims[0], value: page.claims[0].value + 1 })).not.toBeNull()
      expect(claimViolation(s, { ...page.claims[0], text: '1' })).not.toBeNull()
    })
    it('a hand-typed number in the copy is reported', () => {
      const tampered = html(page.CONTENT).replace('<h1', '<p>We counted 98,765 more plans.</p><h1')
      expect(unexplainedNumbers(tampered, s, page.claims, cfg.extraAllowed)).toContain('98,765')
    })
  })
}

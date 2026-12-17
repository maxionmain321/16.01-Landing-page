import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import Page, { metadata } from '@/app/statistics/page'
import { STATS_PATH, STATS_HUB, STATS_UPDATED, CITE_LINE, DATA_FAMILIES, statFamilies, LICENSED_FAMILY, dataFamily, INSURER_FAMILY } from '@/content/statistics'
import { insurerPage, hubPage as insurerHubPage } from '@/content/data/trucking-insurers'
import { INSURER_STAT_LABELS, type TruckingInsurer } from '@/lib/trucking-insurers-data'
import { allPages } from '@/lib/site-pages'
import sitemap from '@/app/sitemap'
import { MD_PATHS } from '@/lib/markdown/paths'
import { htmlFor, markdownFor } from '@/lib/markdown/render'
import { dataPages as truckingDataPages } from '@/content/data/trucking'
import { benefitsStates } from '@/lib/benefits-data'
import { FINDINGS as TRIED, CALLS, PATH as TRIED_PATH } from '@/content/research/what-agency-owners-tried-before'
import { FINDINGS as DISTRUST, PATH as DISTRUST_PATH } from '@/content/research/why-agency-owners-distrust-appointment-setters'
import { CALL_FINDINGS } from '@/content/research/call-findings'
import { CASE_STUDIES, AGGREGATE, CASE_STUDIES_PATH } from '@/content/case-studies'
import { computeShelf } from '@/lib/ai-shelf'
import { LICENSE_URL, PATH as SHELF_PATH } from '@/content/research/insurance-agency-ai-shelf'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({ default: () => <div />, getCalApi: vi.fn().mockResolvedValue(vi.fn()) }))

/**
 * /statistics (MAX-738, 2026-12-13): every unique number we already publish, one row each, with its value, its date and a link
 * to the page that publishes it. Nothing new: each value is read from the same source the linked page renders, and these
 * tests prove the linked page carries it.
 */
const SITE = 'https://www.maxionlabs.com'
const families = statFamilies()
const all = families.flatMap((f) => f.stats)
const article = () => render(<Page />).container.querySelector('article')!
const flat = (s: string) => s.replace(/\s+/g, ' ')
const pagePaths = new Set(allPages().map((p) => p.path))
const bodyOf = (path: string) => flat((htmlFor(path) ?? '').split('<article')[1] ?? '')
const find = (href: string, value: string) => all.find((s) => s.href === href && s.value === value)

describe(STATS_PATH, () => {
  it('every stat has a value, an ISO date and a link to a live page on this site', () => {
    expect(all.length).toBeGreaterThan(50)
    for (const s of all) {
      expect(s.value.length, s.label).toBeGreaterThan(0)
      expect(s.date, s.label).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(pagePaths.has(s.href), `${s.label} -> ${s.href}`).toBe(true)
    }
    expect(new Set(all.map((s) => `${s.href}|${s.label}|${s.value}`)).size).toBe(all.length)
  })

  it('renders one table row per stat, value cell equal to the stat, linked to its source page', () => {
    const rows = [...article().querySelectorAll('[data-stat]')].map((x) => x.closest('tr')!)
    expect(rows.length).toBe(all.length)
    rows.forEach((r, i) => {
      expect(flat(r.querySelector('[data-stat-value]')!.textContent!).trim()).toBe(all[i].value)
      expect(r.querySelector('a')!.getAttribute('href')).toBe(all[i].href)
      expect(r.textContent).toContain(all[i].date)
    })
  })

  it('every call finding is listed as "N of 25" (or of 9) and the linked page carries the same data-calls', () => {
    const findings = [
      ...TRIED.map((f) => ({ id: f.id, calls: f.calls, of: CALLS, href: TRIED_PATH })),
      ...DISTRUST.map((f) => ({ id: f.id, calls: f.calls, of: CALLS, href: '' })),
      ...Object.entries(CALL_FINDINGS).map(([id, f]) => ({ id, calls: f.calls, of: f.of as number, href: '' })),
    ]
    for (const f of findings) {
      const s = all.find((x) => x.findingId === f.id && (f.href === '' || x.href === f.href))
      expect(s, f.id).toBeDefined()
      expect(s!.value, f.id).toBe(`${f.calls} of ${f.of}`)
      const body = bodyOf(s!.href)
      expect(body, `${f.id} on ${s!.href}`).toMatch(new RegExp(`data-finding="${f.id}"[^>]*data-calls="${f.calls}"`))
    }
  })

  it('every trucking headline number on a state page appears once, equal to the page text, plus the hub total', () => {
    const pages = truckingDataPages()
    const [hub, ...states] = pages
    for (const p of states) {
      for (const h of p.headline) {
        const claim = p.claims.find((c) => c.path === h)!
        const s = find(p.path, claim.text)
        expect(s, `${p.path} ${h}`).toBeDefined()
        expect(bodyOf(p.path), `${p.path} ${h}`).toContain(claim.text)
      }
    }
    const total = hub.claims.find((c) => c.op === 'sum')!
    expect(find(hub.path, total.text)).toBeDefined()
    expect(bodyOf(hub.path)).toContain(total.text)
  })

  it('lists every case study result and the two aggregate rows, linked to the page that shows them', () => {
    for (const c of CASE_STUDIES) {
      const href = `${CASE_STUDIES_PATH}/${c.slug}`
      for (const r of c.results) {
        expect(find(href, r.value), `${c.slug} ${r.value}`).toBeDefined()
        expect(bodyOf(href)).toContain(r.value.replace('&', '&amp;'))
      }
    }
    for (const a of [AGGREGATE.meetings, AGGREGATE.pipeline]) {
      expect(find(CASE_STUDIES_PATH, a.value)).toBeDefined()
      expect(bodyOf(CASE_STUDIES_PATH)).toContain(a.value)
    }
  })

  it('AI shelf numbers are recomputed from the committed CSVs, and every dataset carries CC BY 4.0 (MAX-738, 2026-12-17)', () => {
    const S = computeShelf()
    const shelf = families.find((f) => f.id === LICENSED_FAMILY)!
    expect(shelf.license).toBe(LICENSE_URL)
    for (const v of [`${S.answeredRuns}`, `${S.questions.length}`, `${S.noCompanyRuns} of ${S.answeredRuns}`, `${S.maxionlabs.runs} of ${S.answeredRuns}`, `${S.citedUrls}`]) {
      expect(shelf.stats.map((s) => s.value), v).toContain(v)
    }
    for (const s of shelf.stats) expect(s.href).toBe(SHELF_PATH)
    const t = flat(article().textContent!)
    expect(t).toContain('Every dataset here is under CC BY 4.0')
    expect(t).toContain(CITE_LINE)
  })

  it('lists one rival row, the company at the top of the shelf ranking, read from the shelf data', () => {
    const S = computeShelf()
    const shelf = families.find((f) => f.id === LICENSED_FAMILY)!
    const top = S.companies[0]
    const rows = shelf.stats.filter((s) => s.label.startsWith('Answered runs that named the most-named company'))
    expect(rows).toHaveLength(1)
    expect(rows[0].label).toBe(`Answered runs that named the most-named company, ${top.company}`)
    expect(rows[0].value).toBe(`${top.runs} of ${S.answeredRuns}`)
    // No other rival is named: the second company in the ranking appears nowhere on the page.
    expect(flat(article().textContent!)).not.toContain(S.companies[1].company)
  })

  it('lists the five insurer fields per trucking insurer, each equal to the JSON and naming its population (fixtures)', () => {
    const dir = join(process.cwd(), 'test/fixtures/trucking-insurers')
    const docs = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TruckingInsurer)
    const fam = dataFamily(INSURER_FAMILY, docs, [insurerHubPage(docs), ...docs.map(insurerPage)])!
    const get = (d: unknown, path: string) => path.split('.').reduce<any>((o, k) => o?.[k], d)
    expect(Object.keys(INSURER_STAT_LABELS)).toHaveLength(5)
    for (const d of docs) {
      const page = insurerPage(d)
      const rows = fam.stats.filter((s) => s.href === page.path)
      expect(rows, d.slug).toHaveLength(5)
      for (const [path, label] of Object.entries(INSURER_STAT_LABELS)) {
        const claim = page.claims.find((c) => c.path === path)!
        expect(claim.value, `${d.slug} ${path}`).toBe(get(d, path))
        const row = rows.find((r) => r.label === label(d))!
        expect(row.value).toBe(claim.text)
        expect(row.label).toContain(d.insurer)
      }
      expect(rows.some((r) => /ended in [A-Z][a-z]+ \d{4}$/.test(r.label))).toBe(true)
    }
  })

  it('a data family appears only when its JSON files exist, and every data folder with JSON is registered', () => {
    const root = join(process.cwd(), 'content/data')
    const live = readdirSync(root).filter((d) => statSync(join(root, d)).isDirectory() && readdirSync(join(root, d)).some((f) => f.endsWith('.json') && !f.startsWith('_')))
    for (const d of live) expect(DATA_FAMILIES.map((f) => f.id), `content/data/${d} has JSON but no stats family`).toContain(d)
    for (const f of DATA_FAMILIES) {
      const has = existsSync(join(root, f.id)) && readdirSync(join(root, f.id)).some((x) => x.endsWith('.json') && !x.startsWith('_'))
      expect(families.some((x) => x.id === f.id), f.id).toBe(has)
    }
    if (benefitsStates().length === 0) expect(all.some((s) => s.href.startsWith('/data/employee-benefits') && !s.href.startsWith('/data/employee-benefits/industry'))).toBe(false)
  })

  it('every family has a methodology note, a Dataset node, and the ItemList names every source page once', () => {
    const html = renderToStaticMarkup(<Page />)
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
      const j = JSON.parse(m[1])
      return j['@graph'] ?? [j]
    })
    const datasets = graph.filter((n: Record<string, unknown>) => n['@type'] === 'Dataset')
    expect(datasets.length).toBe(families.length)
    for (const d of datasets) expect((d as { license?: string }).license).toBe('https://creativecommons.org/licenses/by/4.0/')
    for (const f of families) {
      expect(f.method.length, f.id).toBeGreaterThan(40)
      expect(article().querySelector(`[data-method="${f.id}"]`)?.textContent, f.id).toContain(f.method)
    }
    const list = graph.find((n: Record<string, unknown>) => n['@type'] === 'ItemList') as { itemListElement: { url: string }[] }
    const want = [...new Set(all.map((s) => `${SITE}${s.href}`))].sort()
    expect(list.itemListElement.map((i) => i.url).sort()).toEqual(want)
  })

  it('has a self canonical, one h1, an Updated date, and is registered in the sitemap, Markdown copies and llms.txt', () => {
    expect(metadata.alternates?.canonical).toBe(`${SITE}${STATS_PATH}`)
    expect(JSON.stringify(metadata.alternates)).toContain(`${STATS_PATH}.md`)
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(STATS_HUB.description.length).toBeLessThanOrEqual(160)
    const html = renderToStaticMarkup(<Page />)
    expect(html.match(/<h1/g)?.length).toBe(1)
    expect(STATS_HUB.updated).toBe(STATS_UPDATED)
    expect(flat(article().textContent!)).toContain(`Updated ${STATS_UPDATED}`)
    expect(allPages().filter((p) => p.path === STATS_PATH)).toHaveLength(1)
    expect(sitemap().map((e) => e.url)).toContain(`${SITE}${STATS_PATH}`)
    expect(MD_PATHS).toContain(STATS_PATH)
    expect(markdownFor(STATS_PATH)).toContain(CITE_LINE)
    const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(llms).toContain(`${SITE}${STATS_PATH}\n`)
    expect(llms).toContain(`${SITE}${STATS_PATH}.md`)
  })

  it('no dashes, no superlatives, no Maxionlabs price, and no call id in the page', () => {
    const html = renderToStaticMarkup(<Page />)
    const t = flat(article().textContent!)
    for (const d of [EM_DASH, EN_DASH]) expect(html).not.toContain(d)
    expect(t).not.toMatch(/best rated|most proven|highest rated|best overall|number one|\btop \d+\b|lowest price|largest|leading/i)
    expect(t).not.toContain('4,725')
    expect(t).not.toMatch(/packet/i)
  })
})

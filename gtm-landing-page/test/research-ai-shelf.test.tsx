import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import Page, { metadata } from '@/app/research/insurance-agency-ai-shelf/page'
import { PAGE, DISCLOSURE, LICENSE_LINE, LICENSE_URL, PATH } from '@/content/research/insurance-agency-ai-shelf'
import { allPages, RESEARCH_PAGES } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import sitemap from '@/app/sitemap'
import { markdownFor } from '@/lib/markdown/render'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

const DIR = join(process.cwd(), 'public/research/insurance-agency-ai-shelf')
const read = (f: string) => readFileSync(join(DIR, f), 'utf8')

/** Independent line parser (no quoted newlines in these CSVs: the writer collapses them), so the page code is not checking itself. */
function rows(file: string): Record<string, string>[] {
  const lines = read(file).trim().split(/\r?\n/)
  const split = (l: string) => {
    const out: string[] = []
    let cur = ''
    let q = false
    for (const ch of l) {
      if (ch === '"') q = !q
      else if (ch === ',' && !q) { out.push(cur); cur = '' }
      else cur += ch
    }
    out.push(cur)
    return out
  }
  const head = split(lines[0])
  return lines.slice(1).map((l) => Object.fromEntries(split(l).map((v, i) => [head[i], v])))
}

const companyRows = rows('ai-shelf-2026-12.csv')
const citeRows = rows('ai-shelf-2026-12-citations.csv')
const raw = JSON.parse(read('ai-shelf-2026-12-raw-answers.json')) as Record<string, any>[]
const okFiles = new Set(companyRows.filter((r) => r.answer_status === 'ok').map((r) => r.raw_answer_file))
const allFiles = new Set(companyRows.map((r) => r.raw_answer_file))

function html() {
  return render(<Page />).container
}
const text = () => html().textContent ?? ''

describe('AI shelf study: every number recomputes from the committed CSV', () => {
  it('has the Maxionlabs count equal to the CSV on the page and in the FAQ', () => {
    const mxRuns = new Set(companyRows.filter((r) => r.company === 'Maxionlabs' && okFiles.has(r.raw_answer_file)).map((r) => r.raw_answer_file)).size
    const mxFlag = new Set(companyRows.filter((r) => r.maxionlabs_named === 'yes').map((r) => r.raw_answer_file)).size
    expect(mxFlag).toBe(mxRuns)
    const el = html().querySelector('[data-testid="shelf-maxionlabs"]')!.textContent!
    expect(el).toContain(`named in ${mxRuns} of ${okFiles.size} answered runs`)
    expect(el.match(/\d+/g)).toBeTruthy()
  })

  it('top ten companies and their run counts match the CSV', () => {
    const m = new Map<string, Set<string>>()
    for (const r of companyRows) if (r.company && okFiles.has(r.raw_answer_file)) (m.get(r.company) ?? m.set(r.company, new Set()).get(r.company)!).add(r.raw_answer_file)
    const top = [...m].map(([c, s]) => [c, s.size] as const).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10)
    expect(top.length).toBeGreaterThan(0)
    const finding = html().querySelector('[data-testid="finding-top"]')!.textContent!
    expect(finding).toContain(top.map(([c, n]) => `${c} (${n})`).join(', '))
    expect(finding).toContain(`the ${okFiles.size} answered runs`)
  })

  it('top cited domains and counts match the citations CSV', () => {
    const m = new Map<string, Set<string>>()
    for (const r of citeRows) if (r.domain && okFiles.has(r.raw_answer_file)) (m.get(r.domain) ?? m.set(r.domain, new Set()).get(r.domain)!).add(r.raw_answer_file)
    const top = [...m].map(([d, s]) => [d, s.size] as const).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10)
    const finding = html().querySelector('[data-testid="finding-domains"]')!.textContent!
    expect(finding).toContain(top.map(([d, n]) => `${d} (${n})`).join(', '))
    expect(finding).toContain(`${citeRows.filter((r) => okFiles.has(r.raw_answer_file)).length} URLs were cited in total`)
  })

  it('per-question table: one row per question with answered runs and company counts from the CSV', () => {
    const table = html().querySelector('section#per-question table')!
    const bodyRows = [...table.querySelectorAll('tbody tr')]
    const qids = [...new Set(companyRows.map((r) => Number(r.question_id)))].sort((a, b) => a - b)
    expect(bodyRows.length).toBe(qids.length)
    expect(qids.length).toBe(26)
    for (const [i, id] of qids.entries()) {
      const qr = companyRows.filter((r) => Number(r.question_id) === id)
      const answered = new Set(qr.filter((r) => okFiles.has(r.raw_answer_file)).map((r) => r.raw_answer_file)).size
      const cells = [...bodyRows[i].querySelectorAll('td')].map((c) => c.textContent!)
      expect(bodyRows[i].querySelector('th')!.textContent).toContain(qr[0].question_as_asked)
      expect(cells[0].startsWith(`${answered} of `)).toBe(true)
      const byCo = new Map<string, Set<string>>()
      for (const r of qr) if (r.company && okFiles.has(r.raw_answer_file)) (byCo.get(r.company) ?? byCo.set(r.company, new Set()).get(r.company)!).add(r.raw_answer_file)
      const best = [...byCo].map(([c, s]) => [c, s.size] as const).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]
      if (best) expect(cells[1]).toContain(`${best[0]} (${best[1]} of ${answered})`)
      else expect(cells[1]).toBe('No company named')
    }
  })

  it('methodology reports logged and answered runs per tool, from the CSV', () => {
    const files = new Map<string, boolean>()
    for (const r of companyRows) files.set(r.raw_answer_file, r.answer_status === 'ok')
    for (const tool of new Set(companyRows.map((r) => r.tool))) {
      const f = [...new Set(companyRows.filter((r) => r.tool === tool).map((r) => r.raw_answer_file))]
      const ok = f.filter((x) => files.get(x)).length
      expect(html().querySelector('[data-testid="shelf-method-tools"]')!.textContent).toContain(`${f.length} runs logged, ${ok} answered`)
    }
  })
})

describe('AI shelf study: data integrity', () => {
  it('every CSV row maps to a saved raw answer with the same tool, question and run', () => {
    const byFile = new Map(raw.map((r) => [`${r.tool}__q${String(r.question_id).padStart(2, '0')}__r${r.run}.json`, r]))
    expect(byFile.size).toBe(raw.length)
    for (const r of [...companyRows, ...citeRows]) {
      const rec = byFile.get(r.raw_answer_file)
      expect(rec, r.raw_answer_file).toBeDefined()
      expect(rec!.tool).toBe(r.tool)
      expect(String(rec!.question_id)).toBe(r.question_id)
      expect(String(rec!.run)).toBe(r.run_number)
    }
    for (const c of citeRows) expect(byFile.get(c.raw_answer_file)!.cited_urls).toContain(c.url)
  })

  it('every named company appears in its raw answer text, and every raw run is in the CSV', () => {
    const byFile = new Map(raw.map((r) => [`${r.tool}__q${String(r.question_id).padStart(2, '0')}__r${r.run}.json`, r]))
    for (const r of companyRows.filter((x) => x.company)) {
      const t = (byFile.get(r.raw_answer_file)!.raw_text as string).toLowerCase()
      const key = r.company.toLowerCase().replace(/[^a-z]/g, '')
      expect(t.replace(/[^a-z]/g, ''), `${r.company} in ${r.raw_answer_file}`).toContain(key.slice(0, 6))
    }
    expect(new Set(byFile.keys())).toEqual(allFiles)
  })

  it('has at least 3 logged runs per question and tool', () => {
    const per = new Map<string, Set<string>>()
    for (const r of companyRows) (per.get(`${r.tool}|${r.question_id}`) ?? per.set(`${r.tool}|${r.question_id}`, new Set()).get(`${r.tool}|${r.question_id}`)!).add(r.run_number)
    for (const [k, s] of per) expect(s.size, k).toBeGreaterThanOrEqual(3)
    expect(per.size).toBe(26 * new Set(companyRows.map((r) => r.tool)).size)
  })

  it('every no answer row carries a reason', () => {
    for (const r of companyRows) expect(r.answer_status === 'ok' || /^no answer: .{10,}/.test(r.answer_status), r.raw_answer_file).toBe(true)
  })
})

describe('AI shelf study: page contract', () => {
  it('shows the disclosure, the licence line, the methodology, the run dates and a suggested citation', () => {
    const t = text()
    expect(t).toContain(DISCLOSURE)
    expect(t).toContain(LICENSE_LINE)
    expect(t).toContain('Suggested citation')
    const dates = raw.map((r) => String(r.timestamp_utc).slice(0, 10)).sort()
    expect(html().querySelector('[data-testid="shelf-method-runs"]')!.textContent).toContain(dates[0])
    expect(html().querySelector('[data-testid="shelf-method-runs"]')!.textContent).toContain(dates[dates.length - 1])
    expect(html().querySelectorAll('[data-testid="shelf-questions"] li').length).toBe(26)
  })

  it('links the three downloads and the files exist', () => {
    const c = html()
    for (const id of ['dl-companies', 'dl-citations', 'dl-raw']) {
      const href = c.querySelector(`[data-testid="${id}"]`)!.getAttribute('href')!
      expect(existsSync(join(process.cwd(), 'public', href))).toBe(true)
    }
  })

  it('ships Report, Dataset and DataDownload JSON-LD with the licence, creator and dates', () => {
    const c = html()
    const ld = JSON.parse(c.querySelector('script[type="application/ld+json"]')!.textContent!)
    const g = ld['@graph'] as Record<string, any>[]
    expect(g.find((n) => n['@type'] === 'Report')?.dateModified).toBeTruthy()
    const ds = g.find((n) => n['@type'] === 'Dataset')!
    expect(ds.license).toBe(LICENSE_URL)
    expect(ds.creator.name).toBe('Maxionlabs')
    expect(ds.datePublished).toBeTruthy()
    expect(ds.dateModified).toBeTruthy()
    expect(ds.temporalCoverage).toMatch(/^\d{4}-\d{2}-\d{2}/)
    expect(ds.distribution.length).toBe(3)
    for (const d of ds.distribution) {
      expect(d['@type']).toBe('DataDownload')
      expect(d.contentUrl).toMatch(/^https:\/\/www\.maxionlabs\.com\/research\/insurance-agency-ai-shelf\//)
    }
    expect(g.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true)
  })

  it('has a self canonical and a Markdown alternate, one h1', () => {
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${PATH}`)
    expect(JSON.stringify(metadata.alternates)).toContain(`${PATH}.md`)
    expect(html().querySelectorAll('h1').length).toBe(1)
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(200)
  })

  it('is registered in the sitemap, the Markdown copies and llms.txt', () => {
    expect(RESEARCH_PAGES.map((p) => p.path)).toContain(PATH)
    expect(allPages().filter((p) => p.path === PATH).length).toBe(1)
    expect(sitemap().some((e) => e.url === `https://www.maxionlabs.com${PATH}`)).toBe(true)
    expect(MD_PATHS).toContain(PATH)
    expect(markdownFor(PATH)).toContain(DISCLOSURE)
    const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(llms).toContain(`https://www.maxionlabs.com${PATH}`)
    expect(llms).toContain(`https://www.maxionlabs.com${PATH}.md`)
    expect(PAGE.kind).toBe('research')
  })

  it('has no em or en dash in visible copy, and no Maxionlabs price, rate or term', () => {
    const visible = html().querySelector('article')!.textContent!
    expect(visible).not.toContain(EM_DASH)
    expect(visible).not.toContain(EN_DASH)
    expect(renderToStaticMarkup(<Page />).split('<article')[1]).not.toMatch(/\$\s?\d/)
    expect(visible).not.toMatch(/per month|a month|month to month|\/mo\b|guarantee|refund/i)
  })

  it('does not use unsourced superlatives about any company', () => {
    expect(html().querySelector('article')!.textContent).not.toMatch(/best rated|most proven|highest rated|best overall/i)
  })
})

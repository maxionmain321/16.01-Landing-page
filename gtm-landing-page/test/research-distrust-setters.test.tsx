import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import Page, { metadata } from '@/app/research/why-agency-owners-distrust-appointment-setters/page'
import { PAGE, PATH, CALLS, FINDINGS, METHODOLOGY, EXAMPLES } from '@/content/research/why-agency-owners-distrust-appointment-setters'
import * as tried from '@/content/research/what-agency-owners-tried-before'
import TriedPage from '@/app/research/what-agency-owners-tried-before/page'
import { allPages, ANSWER_PAGES, RESEARCH_PAGES } from '@/lib/site-pages'
import { GUIDE_LINKS } from '@/lib/guide-links'
import { MD_PATHS } from '@/lib/markdown/paths'
import sitemap from '@/app/sitemap'
import { markdownFor, htmlFor } from '@/lib/markdown/render'
import { EM_DASH, EN_DASH, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * /research/why-agency-owners-distrust-appointment-setters (MAX-738, 2026-12-13). Same rules as the tried-before page: 25 calls,
 * 3-call floor, "N of 25", anonymous examples mapped to a qualifying packet. Findings the two pages share must carry the same
 * count (one recount, two pages), and every example must differ from the tried-before examples (no duplicated page).
 */
const article = () => render(<Page />).container.querySelector('article')!
const text = () => article().textContent!.replace(/\s+/g, ' ')

describe(PATH, () => {
  it('uses 25 recorded calls as the only denominator, and every finding is 3 or more calls', () => {
    expect(CALLS).toBe(25)
    for (const f of FINDINGS) {
      expect(f.calls, f.id).toBeGreaterThanOrEqual(3)
      expect(f.calls, f.id).toBeLessThanOrEqual(CALLS)
    }
    expect(text()).not.toMatch(/\b52\b/)
    expect(text()).not.toMatch(/ of (?!25\b)\d+ (owners|calls|agencies)/)
  })

  it('states every finding as "N of 25" on an element that carries data-calls with the same N', () => {
    const el = article()
    for (const f of FINDINGS) {
      const node = el.querySelector(`[data-finding="${f.id}"]`)
      expect(node, f.id).not.toBeNull()
      expect(node!.getAttribute('data-calls'), f.id).toBe(String(f.calls))
      expect(node!.textContent!.replace(/\s+/g, ' '), f.id).toContain(`${f.calls} of ${CALLS}`)
    }
  })

  it('has no percentages, no quotation marks and none of the dropped figures', () => {
    const t = text()
    expect(t).not.toMatch(/\d\s?%|percent/i)
    expect(t).not.toMatch(/["“”]/)
    expect(t).not.toMatch(/1 in 10|75|30 to 40|most common way/i)
    expect(t).not.toMatch(/sound local|accent/i)
  })

  it('carries the methodology line verbatim, with the outreach selection note and the floor', () => {
    expect(text()).toContain(METHODOLOGY)
    expect(METHODOLOGY).toContain('replied to our cold outreach')
    expect(METHODOLOGY).toContain('counts are a floor')
    expect(METHODOLOGY).toContain('3 or more calls')
  })

  it('says owners and senior producers, never "52 owners", and names no person, agency or call id', () => {
    expect(text()).toMatch(/owners and senior producers/)
    expect(text()).not.toMatch(/\b0[0-5]\d\b/)
    expect(renderToStaticMarkup(<Page />).split('<article')[1]).not.toMatch(/\$\s?\d/)
  })

  it('has no em or en dash anywhere in the page or its Markdown copy', () => {
    const html = renderToStaticMarkup(<Page />)
    for (const d of [EM_DASH, EN_DASH]) {
      expect(html).not.toContain(d)
      expect(markdownFor(PATH) ?? '').not.toContain(d)
      expect(String(metadata.title)).not.toContain(d)
      expect(String(metadata.description)).not.toContain(d)
    }
  })

  it('has one h1, a self canonical, a Markdown alternate and Article JSON-LD', () => {
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${PATH}`)
    expect(JSON.stringify(metadata.alternates)).toContain(`${PATH}.md`)
    expect(String(metadata.title).length).toBeGreaterThanOrEqual(30)
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(200)
    const html = renderToStaticMarkup(<Page />)
    expect(html.match(/<h1/g)?.length).toBe(1)
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
      const j = JSON.parse(m[1])
      return j['@graph'] ?? [j]
    })
    const art = graph.find((n: Record<string, unknown>) => n['@type'] === 'Article')
    expect(art?.datePublished).toBe(PAGE.updated)
    expect(art?.mainEntityOfPage).toBe(`https://www.maxionlabs.com${PATH}`)
  })

  it('is registered in RESEARCH_PAGES, the sitemap, the footer, the Markdown copies and llms.txt', () => {
    expect(PAGE.kind).toBe('research')
    expect(RESEARCH_PAGES.map((p) => p.path)).toContain(PATH)
    expect(allPages().filter((p) => p.path === PATH).length).toBe(1)
    expect(sitemap().some((e) => e.url === `https://www.maxionlabs.com${PATH}`)).toBe(true)
    expect(GUIDE_LINKS.map((g) => g.path)).toContain(PATH)
    expect(MD_PATHS).toContain(PATH)
    expect(markdownFor(PATH)).toContain(METHODOLOGY)
    const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(llms).toContain(`https://www.maxionlabs.com${PATH}\n`)
    expect(llms).toContain(`https://www.maxionlabs.com${PATH}.md`)
  })

  it('is linked from the tried-before study body and from the best appointment setting companies page body', () => {
    const t = render(<TriedPage />).container.querySelector('article')!
    expect([...t.querySelectorAll('a')].some((a) => a.getAttribute('href') === PATH)).toBe(true)
    const body = (htmlFor('/best-appointment-setting-companies-commercial-insurance') ?? '').split('<article')[1] ?? ''
    expect(body).toContain(`href="${PATH}"`)
    expect(ANSWER_PAGES.some((p) => ((htmlFor(p.path) ?? '').split('<article')[1] ?? '').includes(`href="${PATH}"`))).toBe(true)
  })

  it('has the 8 findings Fable kept (who reaches out dropped 2026-12-14), and how the meeting is made is 12 on both pages', () => {
    expect(FINDINGS.map((f) => f.id)).not.toContain('who-reaches-out')
    expect(FINDINGS).toHaveLength(8)
    expect(FINDINGS.find((f) => f.id === 'how-meeting')!.calls).toBe(12)
    expect(tried.FINDINGS.find((f) => f.id === 'how-meeting')!.calls).toBe(12)
    expect(text()).not.toMatch(/talking to (my|their) prospects/i)
  })

  it('shares counts with the tried-before page where the finding is the same, and repeats none of its examples', () => {
    for (const f of FINDINGS) {
      const same = tried.FINDINGS.find((x) => x.id === f.id)
      if (same) expect(f.calls, f.id).toBe(same.calls)
    }
    expect(FINDINGS.some((f) => !tried.FINDINGS.find((x) => x.id === f.id))).toBe(true)
    const theirs = new Set(tried.EXAMPLES.map((e) => e.text))
    for (const e of EXAMPLES) expect(theirs.has(e.text), e.id).toBe(false)
    expect(PAGE.title).not.toBe(tried.PAGE.title)
  })

  it('uses owner words and no label-colon openers (seo-guide gates 2 and 4)', () => {
    expect(() => assertOwnerLanguage(text())).not.toThrow()
    const nodes = [...article().querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((x) => !x.closest('#sources') && !x.closest('nav[aria-label="Contents"]'))
    expect(nodes.map((x) => (x.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every described example is anonymous: no capitalised word outside the generic allowlist, no digits beyond a size band', () => {
    const ALLOW = new Set(['A', 'An', 'He', 'His', 'It', 'The', 'Then', 'Most', 'P&C', 'AI', 'VP', 'People', 'Wrong'])
    expect(EXAMPLES.length).toBeGreaterThanOrEqual(FINDINGS.length)
    for (const e of EXAMPLES) {
      const caps = (e.text.match(/\b[A-Z][\w&']*/g) ?? []).filter((w) => !ALLOW.has(w))
      expect(caps, e.id).toEqual([])
      expect(e.text, e.id).not.toMatch(/["“”$%]/)
      for (const d of e.text.match(/\d+/g) ?? []) expect(['10', '15', '20', '30', '50'], `${e.id}: ${d}`).toContain(d)
    }
  })

  it('every example sits under its finding on the page, and each maps to one qualifying packet id in the content file', () => {
    const QUALIFYING = '001 002 009 010 012 013 019 020 021 022 023 028 029 030 031 034 035 036 040 043 046 047 049 051 052'.split(' ')
    const src = readFileSync(join(process.cwd(), 'content/research/why-agency-owners-distrust-appointment-setters.tsx'), 'utf8')
    const map = new Map([...src.matchAll(/^\s*\*\s+([a-z-]+-\d+) -> (\d{3})\s*$/gm)].map((m) => [m[1], m[2]]))
    const el = article()
    for (const f of FINDINGS) expect(EXAMPLES.some((e) => e.finding === f.id), f.id).toBe(true)
    for (const e of EXAMPLES) {
      expect(QUALIFYING, e.id).toContain(map.get(e.id))
      const node = el.querySelector(`[data-example="${e.id}"]`)
      expect(node, e.id).not.toBeNull()
      expect(node!.closest('[data-examples]')!.getAttribute('data-examples'), e.id).toBe(e.finding)
      expect(text(), e.id).toContain(e.text)
    }
    expect(map.size).toBe(EXAMPLES.length)
  })

  it('stays under the 1,500 word cap', () => {
    expect(text().split(' ').length).toBeLessThanOrEqual(1500)
  })
})

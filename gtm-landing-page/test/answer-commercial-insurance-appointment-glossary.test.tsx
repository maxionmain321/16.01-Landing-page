import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/commercial-insurance-appointment-glossary/page'
import { PAGE, CONTENT } from '@/content/answers/commercial-insurance-appointment-glossary'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/commercial-insurance-appointment-glossary'

/** Each term and the page (and section) its definition sends the reader to. */
const TERMS: [string, string][] = [
  ['qualified-appointment', '/pricing#qualified'],
  ['premium-floor', '/why-insurance-agency-stopped-growing#the-check'],
  ['held-vs-booked', '/pricing#qualified'],
  ['show-rate', '/commercial-insurance-appointment-setting#what-counts'],
  ['no-show-replacement', '/best-appointment-setting-companies-commercial-insurance#in-writing'],
  ['x-date', '/commercial-insurance-leads#aged-and-lists'],
  ['renewal-window', '/commercial-insurance-appointment-setting#four-jobs'],
  ['exclusive-vs-shared', '/commercial-insurance-leads#shared-and-exclusive'],
  ['live-transfer', '/commercial-insurance-leads#transfers-and-appointments'],
  ['territory-lock', '/pricing#cost'],
  ['appetite', '/commercial-insurance-appointment-setting#what-counts'],
  ['decision-maker', '/pricing#producer'],
  ['cost-per-qualified-meeting', '/cost-per-qualified-meeting-calculator'],
  ['producer-validation', '/new-commercial-producer-validation'],
]

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, text: container.textContent ?? '', articleText: article.textContent ?? '', markup: container.innerHTML }
}

const words = (s: string) => s.split(/\s+/).filter(Boolean)

function firstScreen(article: Element): string {
  let text = ''
  let node: Element | null = article.querySelector('h1')
  while (node && node.tagName !== 'NAV') {
    text += ' ' + (node.textContent ?? '')
    node = node.nextElementSibling
  }
  return text
}

describe('/commercial-insurance-appointment-glossary (backlog item 11, 2026-11-30)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('commercial insurance appointment glossary')
    expect(String(metadata.title).length).toBeLessThan(60)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 that names the glossary', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/glossary/i)
    expect(h1s[0].textContent ?? '').toMatch(/appointment/i)
  })

  it('opens with what the page is for, and says who it is not for inside 200 words', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    expect(first.slice(0, 100).join(' ').toLowerCase()).toContain('qualified sales meeting')
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(4)
    expect(CONTENT.lede).toMatch(/^This page/)
  })

  it('defines all 14 terms as dt/dd pairs, each in 2 to 3 sentences, each with one link to its deeper page', () => {
    const { article } = renderPage()
    const items = [...article.querySelectorAll('[data-testid="glossary-term"]')]
    expect(items).toHaveLength(TERMS.length)
    for (const [id, target] of TERMS) {
      const item = items.find((i) => i.querySelector('dt')?.id === id)
      expect(item, `term ${id}`).toBeDefined()
      expect(item!.querySelector('dt')!.textContent!.trim().length).toBeGreaterThan(3)
      const dd = item!.querySelector('dd')!
      expect(dd, `dd for ${id}`).not.toBeNull()
      const links = [...dd.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
      expect(links, id).toEqual([target])
      const definition = (dd.cloneNode(true) as Element)
      definition.querySelector('[data-testid="glossary-deeper"]')?.remove()
      const sentences = (definition.textContent ?? '').trim().split(/(?<=[.?!])\s+(?=[A-Z"$])/)
      expect(sentences.length, `${id}: ${definition.textContent}`).toBeGreaterThanOrEqual(2)
      expect(sentences.length, `${id}: ${definition.textContent}`).toBeLessThanOrEqual(3)
    }
  })

  it('uses a plain definition list, no DefinedTermSet structured data (the repo has no such pattern)', () => {
    const { article, markup } = renderPage()
    expect(article.querySelectorAll('dl').length).toBeGreaterThanOrEqual(1)
    expect(markup).not.toContain('DefinedTerm')
  })

  it('links pricing, two or more other guides and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/commercial-insurance-appointment-setting', '/commercial-insurance-leads', '/hire-producer-or-book-meetings', '/#book-call']) expect(hrefs, h).toContain(h)
  })

  it('never states the price or a derived total, never sells leads, never uses banned owner words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175|\$12,500|\$315/)
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call/)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, dd, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('only carries numbers already on the site with a source', () => {
    // The call data box is excluded: its counts and examples come from content/research/call-findings.tsx (recounted from
    // the call packets, MAX-738) and are pinned by test/call-data-boxes.test.tsx.
    const { article } = renderPage()
    const clone = article.cloneNode(true) as Element
    clone.querySelectorAll('[data-call-box]').forEach((b) => b.remove())
    const articleText = clone.textContent ?? ''
    // 2 is "2 or more producers" (the eyebrow on the sibling guides). 30 and 120 are "a renewal in 30 to 120 days" (was "inside 3 months" until 2026-12-18). $25,000 and 20 are the floor on /pricing.
    const sourced = new Set(['$25,000', '3', '20', '14', '2', '30', '120'])
    const nums = (articleText.replace(/Updated \d{4}-\d{2}-\d{2}/, '').match(/\$?\d[\d,]*/g) ?? []).filter((n) => !/^\d{4}$/.test(n))
    for (const n of nums) expect(sourced.has(n), `unexpected number ${n}`).toBe(true)
  })

  it('has 3 to 4 FAQ items, 3+ https sources, and stays at 700 to 1,500 words of reader copy', () => {
    const { container, article } = renderPage()
    const faq = container.querySelectorAll('[data-testid="faq-item"]').length
    expect(faq).toBeGreaterThanOrEqual(3)
    expect(faq).toBeLessThanOrEqual(4)
    const sources = [...container.querySelectorAll('[data-testid="source-item"] a')].map((a) => a.getAttribute('href') ?? '')
    expect(sources.filter((h) => h.startsWith('https://')).length).toBeGreaterThanOrEqual(3)
    const clone = article.cloneNode(true) as Element
    clone.querySelector('#sources')?.remove()
    const n = words(clone.textContent ?? '').length
    expect(n).toBeGreaterThanOrEqual(700)
    expect(n).toBeLessThanOrEqual(1500)
  })
})

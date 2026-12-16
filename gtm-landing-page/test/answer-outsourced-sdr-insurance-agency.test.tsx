import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/outsourced-sdr-insurance-agency/page'
import { PAGE, CONTENT } from '@/content/answers/outsourced-sdr-insurance-agency'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/outsourced-sdr-insurance-agency'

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

describe('/outsourced-sdr-insurance-agency (AI-check gap 2026-11-28)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('outsourced SDR for an independent insurance agency')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the words the owner typed', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/outsourced SDR/i)
    expect(h1s[0].textContent ?? '').toMatch(/insurance agency/i)
  })

  it('answers in the first 100 words with a checkable number, and says who it is not for inside 200', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toMatch(/\$53,192/)
    expect(first100).toMatch(/outsourced SDR/i)
    expect(first100.toLowerCase()).toContain('qualified sales meeting')
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(4)
  })

  it('carries the in-house vs outsourced vs per-appointment comparison table', () => {
    const { container } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const heads = [...table.querySelectorAll('thead th')].map((h) => h.textContent ?? '')
    expect(heads.join(' ')).toMatch(/in-house SDR/i)
    expect(heads.join(' ')).toMatch(/per-appointment/i)
    expect(heads.join(' ')).toMatch(/Maxionlabs/)
  })

  it('links the sibling pages, pricing, the matching case page and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/commercial-insurance-appointment-setting', '/hire-producer-or-book-meetings', '/pricing', '/case-studies/eu-tender-software', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes proof only as the funnel-tracker row writes it', () => {
    const { articleText } = renderPage()
    expect(articleText).toContain('19 qualified meetings held in one month')
    expect(articleText).not.toMatch(/\b358\b|1\.54M|\b94\b/)
  })

  it('never states the price or a derived total, never sells leads, never uses banned owner words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175|\$12,500/)
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call/)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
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

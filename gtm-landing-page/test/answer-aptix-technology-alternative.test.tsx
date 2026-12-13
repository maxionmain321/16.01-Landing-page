import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/aptix-technology-alternative/page'
import { PAGE, CONTENT } from '@/content/answers/aptix-technology-alternative'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/aptix-technology-alternative'
const READ = '2026-12-13'
const RIVAL = 'Aptix'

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

const isRival = (href: string) => href.startsWith('http') && new URL(href).hostname.endsWith('aptixtechnology.com')

describe('/aptix-technology-alternative (AI-check cited rival 2026-12-05)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.changeFrequency).toBe('monthly')
    expect(PAGE.targetQuery).toBe('aptix technology alternative')
    expect(String(metadata.title).length).toBeLessThan(60)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 that names the rival and the alternative', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toContain(RIVAL)
    expect(h1s[0].textContent ?? '').toMatch(/alternative|compared/i)
  })

  it('answers in the first 100 words (model, price status, term), says who it is not for inside 200, and links /pricing', () => {
    const { container, article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toContain(RIVAL)
    expect(first100).toMatch(/\$149 a week/)
    expect(first100).toMatch(/leads you supply/)
    expect(first100).toMatch(/not guaranteed/)
    expect(first100).toMatch(/does not say commercial/i)
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(first.slice(0, 200).join(' ')).toMatch(/plans sized to your agency/)
    expect(first.slice(0, 200).join(' ')).toMatch(/not published/)
    expect(container.querySelector('a[href="/pricing"]')).not.toBeNull()
    expect(container.querySelector('a[href="/#book-call"]')).not.toBeNull()
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(5)
  })

  it('states what the rival publishes, each fact as the page says it', () => {
    const { articleText } = renderPage()
    for (const s of ['software engineering studio', 'Human appointment setting for U.S. insurance agencies', '$149 one-week paid pilot', '$49 balance', 'No guaranteed bookings', 'genuine, consented appointments', 'does not source prospects or sell lead lists', '$149/week', '$159/week', '$279/week', '$299/week', '$9/hour', '$18/hour', '$100 advance', 'credited to your first week', 'non-refundable', 'Dialer, telephony and calling-minute costs', 'Appointment volume and show rates are not guaranteed', 'separate written agreements', 'trading as Aptix Technology']) {
      expect(articleText.toLowerCase(), s).toContain(s.toLowerCase())
    }
    expect(articleText).toMatch(/not published/i)
  })

  it('every link to the rival is nofollow noopener, every one is dated 2026-12-13, and the sources list marks the rival nofollow', () => {
    const { container, articleText } = renderPage()
    const links = [...container.querySelectorAll('a')].filter((a) => isRival(a.getAttribute('href') ?? ''))
    expect(links.length).toBeGreaterThanOrEqual(8)
    for (const a of links) {
      expect(a.getAttribute('rel') ?? '', a.getAttribute('href') ?? '').toContain('nofollow')
      expect(a.getAttribute('rel') ?? '').toContain('noopener')
      expect(a.textContent ?? '', a.getAttribute('href') ?? '').toContain(READ)
    }
    const srcLinks = [...container.querySelectorAll('[data-testid="source-item"] a')].filter((a) => isRival(a.getAttribute('href') ?? ''))
    expect(srcLinks.length).toBeGreaterThanOrEqual(3)
    for (const a of srcLinks) expect(a.getAttribute('rel') ?? '').toContain('nofollow')
    expect(articleText).toContain(READ)
    expect(articleText).toContain('maksym@maxionlabs.com')
  })

  it('holds the original element, in the five-bullet shape: what to confirm with either provider, exactly five bullets, no rival recommended', () => {
    const { container } = renderPage()
    const sec = container.querySelector('section#confirm')!
    expect(sec).not.toBeNull()
    expect(sec.querySelector('h2')!.textContent).toBe('What to confirm with either provider')
    const items = [...sec.querySelectorAll('ul > li')].map((l) => l.textContent ?? '')
    expect(items).toHaveLength(5)
    const joined = items.join(' ')
    for (const s of [/commercial insurance only/i, /price/i, /qualified meeting/i, /no-show/i, /notice|cancel/i]) expect(joined).toMatch(s)
  })

  it('holds the original element: a published-terms table, Aptix read 2026-12-13 vs ours, every Aptix cell filled or marked not published', () => {
    const { container } = renderPage()
    const sec = container.querySelector('section#published-terms')!
    expect(sec).not.toBeNull()
    const table = sec.querySelector('table')!
    expect(table.querySelector('caption')!.textContent).toContain(READ)
    const heads = [...table.querySelectorAll('thead th')].map((t) => t.textContent ?? '')
    expect(heads.join(' ')).toMatch(/Aptix/)
    expect(heads.join(' ')).toMatch(/Maxionlabs/)
    const rows = [...table.querySelectorAll('tbody tr')]
    expect(rows.length).toBeGreaterThanOrEqual(10)
    const labels = rows.map((r) => r.querySelector('th')!.textContent ?? '').join(' | ')
    for (const l of [/what counts as a meeting/i, /what you buy/i, /who finds the prospects/i, /price/i, /to start/i, /guarantee/i, /term/i, /refund/i, /extra costs/i, /where the team works/i]) expect(labels).toMatch(l)
    for (const r of rows) {
      const cells = [...r.querySelectorAll('td')].map((c) => (c.textContent ?? '').trim())
      expect(cells).toHaveLength(2)
      for (const c of cells) expect(c.length, r.textContent ?? '').toBeGreaterThan(0)
    }
    const theirs = rows.map((r) => r.querySelectorAll('td')[0].textContent ?? '').join(' ')
    expect(theirs).toMatch(/not published/i)
    expect(theirs).toContain('$149')
    const ours = rows.map((r) => r.querySelectorAll('td')[1].textContent ?? '').join(' ')
    expect(ours).not.toMatch(/\$\d/)
  })

  it('names Maxionlabs as our pick with the disclosure and the four checks, keeps a comparison table, no ranking claim and no adjectives about the rival', () => {
    const { container, text } = renderPage()
    expect(text).toMatch(/Maxionlabs wrote this page/)
    expect(text).toMatch(/Maxionlabs is our pick/)
    expect(text).toMatch(/commercial insurance only, a price, a written meeting definition and a no-show policy/)
    expect(text).not.toMatch(/choose [^.]{0,60} if|fits better|not a ranking|where another provider|pick by buyer/i)
    expect(text).not.toMatch(/best rated|most proven|highest rated|best overall/i)
    expect(container.querySelectorAll('table').length).toBeGreaterThanOrEqual(1)
    expect(text).not.toMatch(/#1\b/)
    expect(text.toLowerCase()).not.toMatch(/\btop \d+\b/)
    expect(text.toLowerCase()).not.toMatch(/\bbest\b/)
    const unquoted = text.toLowerCase().replace(/“[^”]*”|"[^"]*"/g, '')
    for (const w of ['clunky', 'outdated', 'scam', 'fraud', 'cheap', 'pricey', 'slow', 'aggressive', 'shady', 'misleading', 'vague', 'dated', 'old']) {
      expect(unquoted).not.toMatch(new RegExp(`\\b${w}\\b`))
    }
  })

  it('never states our price or a derived total, never sells leads, passes the copy and owner-language guards, no label openers', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175|\$12,500|lifetime/i)
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call|our callers/)
    expect(articleText).toMatch(/\$25,000 in premium or 20 (enrolled )?lives is a floor/i)
    expect(articleText).toMatch(/no-show/i)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    expect(text).not.toContain(';')
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('keeps paragraphs to four sentences, 7 or more FAQ items, 3+ https sources and 900 to 1,500 words of reader copy', () => {
    const { container, article } = renderPage()
    const faq = container.querySelectorAll('[data-testid="faq-item"]').length
    expect(faq).toBeGreaterThanOrEqual(7)
    const sources = [...container.querySelectorAll('[data-testid="source-item"] a')].map((a) => a.getAttribute('href') ?? '')
    expect(sources.filter((h) => h.startsWith('https://')).length).toBeGreaterThanOrEqual(3)
    const clone = article.cloneNode(true) as Element
    clone.querySelector('#sources')?.remove()
    // The Compare providers and Keep reading link blocks are navigation, not reader copy (MAX-738, 2026-12-13).
    clone.querySelector('#related')?.remove()
    clone.querySelector('nav[aria-label="Contents"]')?.remove()
    const n = words(clone.textContent ?? '').length
    expect(n).toBeGreaterThanOrEqual(900)
    expect(n).toBeLessThanOrEqual(1500)
    const long: string[] = []
    for (const s of article.querySelectorAll('section')) {
      if (s.id === 'sources' || s.id === 'faq') continue
      for (const p of s.querySelectorAll('p')) {
        const t = (p.textContent ?? '').replace(/\bU\.S\. /g, 'US ')
        if (t.split(/[.?!]["”]?\s+(?=[A-Z$0-9“"])/).filter((x) => x.trim()).length > 4) long.push(t.slice(0, 60))
      }
    }
    expect(long).toEqual([])
  })

  it('links /pricing and the sibling guides from inside the article', () => {
    const { article } = renderPage()
    const hrefs = [...article.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/commercial-insurance-appointment-setting', '/outsourced-sdr-insurance-agency', '/virtual-assistant-cold-calling-insurance-agency']) expect(hrefs, h).toContain(h)
  })
})

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { PAY_SENTENCE, PRICE_STANDARD_LINE } from '@/lib/pricing-copy'
import { MD_PATHS, mdUrlPath } from '@/lib/markdown/paths'
import { markdownFor } from '@/lib/markdown/render'
import { ANSWER_PAGES } from '@/lib/site-pages'
import { PAGE as reviews } from '@/content/reviews'
import { CASE_STUDIES } from '@/content/case-studies'
import { EM_DASH, EN_DASH } from './helpers/copy-guards'
import robots from '@/app/robots'
import { BEST_PAGES } from '@/content/answers/best-pages'

/** Plain Markdown copies of the money pages (MAX-738), generated from the same components the pages render. */

const FORBIDDEN = [EM_DASH, EN_DASH, ';', 'closer', 'booked', 'first meeting', 'sales appointment', '$500']

describe('markdown paths', () => {
  it('maps a page path to its .md URL', () => {
    expect(mdUrlPath('/')).toBe('/index.md')
    expect(mdUrlPath('/pricing')).toBe('/pricing.md')
    expect(mdUrlPath('/case-studies/inframail')).toBe('/case-studies/inframail.md')
  })
  it('covers the money pages, every case and every answer page', () => {
    for (const p of ['/', '/pricing', '/about', '/reviews', '/case-studies', '/abstrakt-alternative', '/best-appointment-setting-companies-commercial-insurance'])
      expect(MD_PATHS).toContain(p)
    for (const c of CASE_STUDIES) expect(MD_PATHS).toContain(`/case-studies/${c.slug}`)
    for (const a of ANSWER_PAGES) expect(MD_PATHS).toContain(a.path)
  })
})

describe('markdown copies', () => {
  it('/pricing.md carries the dated price line and starts with the title', () => {
    const md = markdownFor('/pricing')!
    expect(md.startsWith('# ')).toBe(true)
    expect(md).toContain(PRICE_STANDARD_LINE)
    expect(md).toContain('## ')
    expect(md).toMatch(/Sources/)
  })

  it('every answer page .md starts with title then its answer line, and has no forbidden words', () => {
    for (const a of ANSWER_PAGES) {
      const md = markdownFor(a.path)!
      expect(md, a.path).toBeTruthy()
      const [first, second] = md.split('\n\n')
      expect(first.startsWith('# ')).toBe(true)
      expect(second.length).toBeGreaterThan(40)
      // A competitor's own words in quotation marks may carry them (the Abstrakt page quotes "meetings booked"), as in the page tests.
      const ours = md.replace(/\u201C[^\u201D]*\u201D|"[^"]*"/g, ' ').toLowerCase()
      for (const f of FORBIDDEN) expect(/^\w/.test(f) ? new RegExp(`\\b${f.replace(/[$]/g, '\\$')}`, 'i').test(ours) : ours.includes(f.toLowerCase()), `${a.path} has "${f}"`).toBe(false)
    }
  })

  it('every markdown copy is clean of dashes and semicolons, with no HTML left', () => {
    for (const p of MD_PATHS) {
      const md = markdownFor(p)!
      expect(md, p).toBeTruthy()
      expect(md.startsWith('# '), p).toBe(true)
      for (const f of [EM_DASH, EN_DASH, ';']) expect(md.includes(f), `${p} has ${f}`).toBe(false)
      expect(md, p).not.toMatch(/<\/?(div|p|span|section|svg)\b/)
    }
  })

  it('keeps the price rule: the exact price only on pricing, reviews, the comparison page (best-appointment-setting-companies)', () => {
    const allowed = new Set(['/pricing', reviews.path, '/best-appointment-setting-companies-commercial-insurance', '/best/outsourced-sdr-companies-for-insurance-agencies', '/best/lead-generation-companies-for-commercial-insurance', ...BEST_PAGES.map((b) => b.path)])
    for (const p of MD_PATHS) {
      if (allowed.has(p)) continue
      expect(markdownFor(p)!.split(PAY_SENTENCE).join('').includes('4,725'), `${p} quotes the price`).toBe(false)
    }
  })

  it('case page .md carries its answer line', () => {
    for (const c of CASE_STUDIES) expect(markdownFor(`/case-studies/${c.slug}`)).toContain(c.answer.slice(0, 60))
  })
})

describe('robots and llms.txt', () => {
  it('names the AI crawlers with allow /', () => {
    const r = robots()
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules]
    const named = rules.filter((x) => x.allow === '/' || (Array.isArray(x.allow) && x.allow.includes('/'))).flatMap((x) => (Array.isArray(x.userAgent) ? x.userAgent : [x.userAgent]))
    for (const bot of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'])
      expect(named).toContain(bot)
    expect(r.sitemap).toBe('https://www.maxionlabs.com/sitemap.xml')
  })
  it('llms.txt lists every .md URL', () => {
    const txt = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(txt).toContain('## Markdown versions')
    for (const p of MD_PATHS) expect(txt).toContain(`https://www.maxionlabs.com${mdUrlPath(p)}`)
  })
})

describe('roi.md and llms-full.txt', () => {
  const pub = (f: string) => readFileSync(join(process.cwd(), 'public', f), 'utf8')
  it('/roi.md is Markdown, listed in llms.txt and linked from roi.html', () => {
    const md = pub('roi.md')
    expect(md.startsWith('# ')).toBe(true)
    for (const f of [EM_DASH, EN_DASH, ';']) expect(md.includes(f)).toBe(false)
    expect(pub('llms.txt')).toContain('https://www.maxionlabs.com/roi.md')
    expect(pub('roi.html')).toContain('<link rel="alternate" type="text/markdown" href="https://www.maxionlabs.com/roi.md">')
  })
  it('llms-full.txt (written by the build-markdown step) has a URL header and the text of every .md copy, in order', () => {
    // Written by `npm run prebuild`; run it here when a fresh checkout has not built yet.
    // Always regenerate: llms-full.txt is a gitignored build output, so a copy left from an older build is stale, not wrong.
    execFileSync('node', ['scripts/build-markdown.mjs'], { cwd: process.cwd(), stdio: 'ignore' })
    const full = pub('llms-full.txt')
    expect(pub('llms.txt')).toContain('https://www.maxionlabs.com/llms-full.txt')
    let at = 0
    for (const p of [...MD_PATHS.map(mdUrlPath), '/roi.md']) {
      const header = `===== https://www.maxionlabs.com${p} =====`
      const i = full.indexOf(header, at)
      expect(i, `missing or out of order: ${header}`).toBeGreaterThanOrEqual(0)
      at = i
    }
    for (const p of MD_PATHS) expect(full, p).toContain(markdownFor(p)!.trim())
    expect(full).toContain(pub('roi.md').trim())
  }, 60000)
})

describe('alternate link', () => {
  it('every md page declares <link rel="alternate" type="text/markdown"> in its metadata', async () => {
    const mods: Record<string, () => Promise<{ metadata?: any; generateMetadata?: any }>> = {
      '/best/cold-email-agencies-for-insurance-agencies': () => import('@/app/best/cold-email-agencies-for-insurance-agencies/page'),
      '/best/lead-generation-companies-for-independent-insurance-agencies': () => import('@/app/best/lead-generation-companies-for-independent-insurance-agencies/page'),
      '/best/appointment-setting-companies-for-employee-benefits-brokers': () => import('@/app/best/appointment-setting-companies-for-employee-benefits-brokers/page'),
      '/best/appointment-setting-companies-for-workers-comp-agencies': () => import('@/app/best/appointment-setting-companies-for-workers-comp-agencies/page'),
      '/best/cold-calling-companies-for-insurance-agencies': () => import('@/app/best/cold-calling-companies-for-insurance-agencies/page'),
      '/best/telemarketing-companies-for-insurance-agencies': () => import('@/app/best/telemarketing-companies-for-insurance-agencies/page'),
      '/': () => import('@/app/page'),
      '/pricing': () => import('@/app/pricing/page'),
      '/about': () => import('@/app/about/page'),
      '/reviews': () => import('@/app/reviews/page'),
      '/case-studies': () => import('@/app/case-studies/page'),
      '/abstrakt-alternative': () => import('@/app/abstrakt-alternative/page'),
      '/best-appointment-setting-companies-commercial-insurance': () => import('@/app/best-appointment-setting-companies-commercial-insurance/page'),
      '/commercial-insurance-appointment-setting': () => import('@/app/commercial-insurance-appointment-setting/page'),
      '/commercial-insurance-leads': () => import('@/app/commercial-insurance-leads/page'),
      '/hire-producer-or-book-meetings': () => import('@/app/hire-producer-or-book-meetings/page'),
      '/why-insurance-agency-stopped-growing': () => import('@/app/why-insurance-agency-stopped-growing/page'),
      '/insurance-agency-valuation': () => import('@/app/insurance-agency-valuation/page'),
      '/outsourced-sdr-insurance-agency': () => import('@/app/outsourced-sdr-insurance-agency/page'),
      '/cfe-marketing-alternative': () => import('@/app/cfe-marketing-alternative/page'),
      '/leadsurex-alternative': () => import('@/app/leadsurex-alternative/page'),
      '/getinsureleads-alternative': () => import('@/app/getinsureleads-alternative/page'),
      '/lead-orchard-alternative': () => import('@/app/lead-orchard-alternative/page'),
      '/quality-contact-solutions-alternative': () => import('@/app/quality-contact-solutions-alternative/page'),
      '/aptix-technology-alternative': () => import('@/app/aptix-technology-alternative/page'),
      '/sets-and-shows-alternative': () => import('@/app/sets-and-shows-alternative/page'),
      '/workers-comp-appointment-setting': () => import('@/app/workers-comp-appointment-setting/page'),
      '/new-commercial-producer-validation': () => import('@/app/new-commercial-producer-validation/page'),
      '/cost-per-qualified-meeting-calculator': () => import('@/app/cost-per-qualified-meeting-calculator/page'),
      '/commercial-insurance-appointment-glossary': () => import('@/app/commercial-insurance-appointment-glossary/page'),
      '/target-list-nobody-to-call': () => import('@/app/target-list-nobody-to-call/page'),
      '/appointment-setting-pilot-insurance-agency': () => import('@/app/appointment-setting-pilot-insurance-agency/page'),
      '/virtual-assistant-cold-calling-insurance-agency': () => import('@/app/virtual-assistant-cold-calling-insurance-agency/page'),
      '/employee-benefits-prospecting-switch-brokers': () => import('@/app/employee-benefits-prospecting-switch-brokers/page'),
      '/prospecting-when-incumbent-agent-finds-out': () => import('@/app/prospecting-when-incumbent-agent-finds-out/page'),
      '/owner-top-producer-add-outbound': () => import('@/app/owner-top-producer-add-outbound/page'),
      '/commercial-insurance-producer-pay-structure': () => import('@/app/commercial-insurance-producer-pay-structure/page'),
      '/win-commercial-accounts-before-renewal': () => import('@/app/win-commercial-accounts-before-renewal/page'),
      '/cold-email-commercial-insurance-agency': () => import('@/app/cold-email-commercial-insurance-agency/page'),
    }
    for (const [p, load] of Object.entries(mods)) {
      const m = await load()
      expect(m.metadata.alternates.types['text/markdown'], p).toBe(`https://www.maxionlabs.com${mdUrlPath(p)}`)
    }
    const slug = await import('@/app/case-studies/[slug]/page')
    const meta = await slug.generateMetadata({ params: Promise.resolve({ slug: CASE_STUDIES[0].slug }) })
    expect(meta.alternates?.types?.['text/markdown']).toBe(`https://www.maxionlabs.com/case-studies/${CASE_STUDIES[0].slug}.md`)
  })
})

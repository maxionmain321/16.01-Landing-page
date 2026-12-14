/**
 * Deterministic best-practice gate for every answer page (MAX-738).
 *
 * Every page in ANSWER_PAGES is rendered to its final server HTML (react-dom/server, no client effects) and run through
 * CHECKS below: 24 classic SEO rules and 12 AI-search (AEO) rules. A new page cannot ship, and an old one cannot drift,
 * without passing all of them. Nobody has to remember the list.
 *
 * Shape: each check is a pure function of `Facts` (strings in, violations out). That is what makes the mutation proof
 * possible: `describe('mutation proof')` feeds a deliberately broken fixture to every check and asserts it FAILS, and
 * asserts the clean fixture passes all of them, so a check that can never fail is caught.
 *
 * Known failures on real pages live in KNOWN_TODO, one named row per page and rule with the reason it needs Max. A TODO
 * row is not an allowlist: the test fails if the row stops being true (the page got fixed), so the list can only shrink.
 *
 * NOT AUTOMATABLE (no honest unit test exists, so none is faked here):
 *  - Whether the first paragraph actually ANSWERS the query. We count words (<= 70) and presence, not meaning.
 *  - Whether an H2 phrased as a question is the question owners really ask (that is the search-targets / owner-language
 *    work, gate 1 and 2 of the seo-guide skill). We check the grammar, not the demand.
 *  - Whether a percentage is TRUE or its source says what the page says (needs opening the source; seo-guide gate 5).
 *  - Whether a source URL is live and says the claim. A unit test must not hit the network.
 *  - Content quality: an original element, Max's voice, no AI slop (stop-slop and Max's localhost review, gates 3, 4, 7).
 *  - Core Web Vitals, rendered layout, mobile usability and whether Google indexes the page (Lighthouse, Search Console).
 *  - Whether the Organization node in app/layout.tsx is present on the live page; here the Article publisher
 *    Organization is what is checked.
 *  - Whether the author byline is the right person (we check the name and the /about link, not the truth).
 */
/// <reference types="vite/client" />
import { describe, it, expect, vi, beforeAll } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { renderToStaticMarkup } from 'react-dom/server'
import { ANSWER_PAGES, DATA_PAGES, RESEARCH_PAGES } from '@/lib/site-pages'
import sitemap from '@/app/sitemap'
import { markdownFor } from '@/lib/markdown/render'
import { BANNED_TERMS, EM_DASH, EN_DASH } from './helpers/copy-guards'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

const SITE = 'https://www.maxionlabs.com'
/** Answer pages plus the programmatic /data/trucking pages (hub and one per state): the same 36 checks run on all of them. */
const GATED_PAGES = [...ANSWER_PAGES, ...DATA_PAGES]
/** A /data/<family>/<state> page: reached through its hub (test/data-trucking.test.tsx and test/data-employee-benefits.test.tsx assert the hub links every one), not the footer. */
const isDataStatePage = (path: string) => /^\/data\/(trucking|employee-benefits)\/[a-z]{2}$/.test(path) || /^\/data\/trucking-insurers\/[a-z0-9-]+$/.test(path) || /^\/data\/benefits-carriers\/[a-z0-9-]+$/.test(path) || /^\/data\/employee-benefits\/industry\/[a-z-]+$/.test(path) || /^\/data\/contractor-licenses\/[a-z]{2}$/.test(path) || /^\/data\/business-counts\/[a-z0-9-]+$/.test(path)
/** The benefits carriers and industry hubs are linked from the employee benefits hub (once live), not the footer (the footer labels were decided in MAX-928). */
const isBenefitsSubHub = (path: string) => path === '/data/benefits-carriers' || path === '/data/employee-benefits/industry'
/** The dynamic route file and param key behind a data page: [state] for trucking and benefits states, [carrier], [sector]. */
const dynamicRoute = (path: string): { file: string; key: string; value: string } | undefined => {
  if (!isDataStatePage(path)) return undefined
  const value = path.split('/').pop()!
  if (path.startsWith('/data/trucking-insurers/')) return { file: '../app/data/trucking-insurers/[insurer]/page.tsx', key: 'insurer', value }
  if (path.startsWith('/data/business-counts/')) return { file: '../app/data/business-counts/[industry]/page.tsx', key: 'industry', value }
  if (path.startsWith('/data/benefits-carriers/')) return { file: '../app/data/benefits-carriers/[carrier]/page.tsx', key: 'carrier', value }
  if (path.startsWith('/data/employee-benefits/industry/')) return { file: '../app/data/employee-benefits/industry/[sector]/page.tsx', key: 'sector', value }
  return { file: `../app/data/${path.split('/')[2]}/[state]/page.tsx`, key: 'state', value }
}
/** The site's reader-copy cap (plain-book band, seo-guide gate 4 and the per-page tests: 900 to 1,500 words). */
const MAX_READER_WORDS = 1500
/**
 * Max, 2026-12-13 (MAX-738): the pages AI answers cite for these queries run 1,900 to 2,700 words, so the /best/ pages and the
 * best-companies page may run to 2,700. Every other page keeps the 1,500 cap.
 */
const MAX_READER_WORDS_BEST = 2700
const capFor = (path: string) => (path.startsWith('/best/') || path === '/best-appointment-setting-companies-commercial-insurance' ? MAX_READER_WORDS_BEST : MAX_READER_WORDS)
const MONEY_PAGES = ['/pricing', '/insurance', '/commercial-insurance-appointment-setting']

// ---------------------------------------------------------------------------------------------------------------------
// Facts and helpers
// ---------------------------------------------------------------------------------------------------------------------

export type Facts = {
  path: string
  /** The SitePage registry row. */
  site: { title: string; description: string; updated?: string; targetQuery?: string }
  /** What the page's `metadata` export ships in <head>. */
  meta: { title: string; description: string; canonical: string; robots?: unknown }
  /** The final server HTML of the whole route (header, article, footer, JSON-LD). */
  html: string
  markdown: string | null
  sitemapUrls: string[]
  /** Sitemap lastmod per full URL (G1). */
  sitemapLastmod: Record<string, string>
  llmsTxt: string
}

type Ctx = Facts & { doc: Document; article: Element | null }

const STOP = new Set(
  'a an and are can do does for how i in is it my of on or should the to what when which who why with you your'.split(' '),
)
/** Key words of a query as stems (same rule as test/seo-gates.test.tsx): "growing" and "grow" share "grow". */
function keyStems(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length <= 5 ? w.slice(0, 4) : w.slice(0, w.length - 3)))
}

const words = (s: string) => s.split(/\s+/).filter(Boolean)
// One parsed document per Facts object (checks only read it): with ~60 pages x 36 checks, re-parsing per check ran the worker out of memory.
const ctxCache = new WeakMap<Facts, Ctx>()
const ctxOf = (f: Facts): Ctx => {
  const hit = ctxCache.get(f)
  if (hit) return hit
  const doc = new DOMParser().parseFromString(f.html, 'text/html')
  const ctx = { ...f, doc, article: doc.querySelector('article') }
  ctxCache.set(f, ctx)
  return ctx
}

/** The copy a reader reads: h1, lede, sections with captions, FAQ. No SVG internals, no sources, no contents nav. */
function readerCopy(article: Element): string {
  const clone = article.cloneNode(true) as Element
  clone.querySelectorAll('svg').forEach((s) => s.remove())
  const parts = [
    clone.querySelector('h1')?.textContent,
    clone.querySelector('h1 + p')?.textContent,
    ...[...clone.querySelectorAll('section')].filter((s) => s.id !== 'sources').map((s) => s.textContent),
  ]
  return parts.join(' ')
}

type LdNode = Record<string, any>
function ldScripts(doc: Document): Element[] {
  return [...doc.querySelectorAll('script[type="application/ld+json"]')]
}
function ldNodes(doc: Document): LdNode[] {
  const out: LdNode[] = []
  for (const s of ldScripts(doc)) {
    try {
      const j = JSON.parse(s.textContent ?? '')
      for (const n of Array.isArray(j) ? j : j['@graph'] ?? [j]) out.push(n)
    } catch {
      /* reported by the jsonld-parse check */
    }
  }
  return out
}

/** Article body copy outside the contents nav, sources and the FAQ list: where tables, lists and steps count. */
function bodySections(article: Element): Element[] {
  return [...article.querySelectorAll('section')].filter((s) => s.id !== 'sources' && s.id !== 'faq')
}

const QUESTION_H2 = /\?\s*$|^(how|what|why|when|where|which|who|whom|whose|can|could|should|do|does|did|is|are|will|would|am)\b/i
/** An attribution a reader can see inside the section that carries the percentage. */
const SOURCE_LABEL = /\b(source|sources|according to|reported by|survey|study|published|illustration|assum\w+)\b/i

// ---------------------------------------------------------------------------------------------------------------------
// Explicit allowlists (named pages, each justified; stale rows fail the test)
// ---------------------------------------------------------------------------------------------------------------------

/** Pages that make no external factual claims, so a 3-URL sources section is not required (checked live: each fails the rule today). */
const SOURCES_ALLOWLIST: Record<string, string> = {
  // A calculator on the reader's own inputs: its two sources are our own pages (/pricing, /hire-producer-or-book-meetings) and it makes
  // no outside factual claim, so a third URL would be padding. Waived for this page only; the stale test drops it if it gains 3 sources.
  '/cost-per-qualified-meeting-calculator': "calculator on the reader's own inputs; both sources are our own pages, no outside factual claim",
}
/** Pages whose percentages are the reader's own inputs or our own definitions, not claims about the world. */
const PERCENT_ALLOWLIST: Record<string, string> = {}


// ---------------------------------------------------------------------------------------------------------------------
// Round-1 gate helpers (MAX-738, 2026-12-08): G1 to G7 of knowledge_base/maxionlabs-acquisition/seo-bulletproof-round1-2026-12-08.md
// ---------------------------------------------------------------------------------------------------------------------

/** G2: hosts a page may load a script or iframe from. Relative URLs (our own bundle) are always fine. */
const EMBED_ALLOWLIST = ['cal.com', 'posthog.com']
const hostOk = (host: string) => EMBED_ALLOWLIST.some((d) => host === d || host.endsWith(`.${d}`))

/** G3: a page may say "owners on our calls / tell us / say" only on an element carrying data-calls="N" with N of 3 or more. */
const CALL_WORDING = /\bowners (on our calls|tell us|say (on|in) (our |the )?calls)\b/i
/**
 * Real pages that carry the wording today without data-calls, on pages still locked (changes.csv). Not KNOWN_TODO rows: the
 * G7 cap forbids new ones. Each entry EXPIRES: after `until` the check fails again, so the fix cannot be forgotten.
 * Remove the entry the day the page gets data-calls (the stale test below fails if the page already passes).
 */
export const CALL_WORDING_PENDING: Record<string, { until: string; why: string }> = {}

/** G4: an -alternative or best- page marks each rival fact with data-rival, and each must carry a data-read date. */
const RIVAL_READ_MAX_DAYS = 45
const isRivalPage = (path: string) => path.endsWith('-alternative') || path.startsWith('/best-')
const dayNum = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000

/** G5: sha256 of a lowercase "first last" bigram. The names themselves never live in the repo, only hashes. */
const bigramHash = (a: string, b: string) => createHash('sha256').update(`${a} ${b}`).digest('hex')
type NameHashFile = { scheme: string; hashes: string[] }
const NAME_HASHES = new Set(
  (JSON.parse(readFileSync(join(process.cwd(), 'test/fixtures/name-hashes.json'), 'utf8')) as NameHashFile).hashes,
)
function nameBigramHits(text: string, hashes: Set<string>): number {
  const toks = text.toLowerCase().split(/[^a-z']+/).filter(Boolean)
  let n = 0
  for (let i = 0; i + 1 < toks.length; i++) if (hashes.has(bigramHash(toks[i], toks[i + 1]))) n++
  return n
}

/** G6 (suite level): every answer page is linked from the BODY of at least one other answer page. */
export const INBOUND_PENDING_UNTIL = '2026-12-19'
/**
 * Pages with no body inbound link today (measured 2026-12-08). Fixing one means editing ANOTHER page, and every page with
 * impressions is locked (changes.csv), so the links batch after the last lock on 2026-12-19. Not KNOWN_TODO rows (G7 cap).
 * The exception EXPIRES on INBOUND_PENDING_UNTIL; a page that gains a link must be dropped (stale test).
 */
export const INBOUND_PENDING = new Set([
  '/owner-top-producer-add-outbound',
  '/commercial-insurance-producer-pay-structure',
])
export function inboundViolations(
  bodyHrefs: Record<string, string[]>,
  pending: Set<string> = new Set(),
  today = new Date().toISOString().slice(0, 10),
): string[] {
  const out: string[] = []
  const waived = today <= INBOUND_PENDING_UNTIL ? pending : new Set<string>()
  for (const path of Object.keys(bodyHrefs)) {
    if (waived.has(path)) continue
    const linkedBy = Object.entries(bodyHrefs).filter(([from, hrefs]) => from !== path && hrefs.includes(path))
    if (!linkedBy.length) out.push(`${path} is not linked from any other page's article body`)
  }
  return out
}

/** G7 (suite level): the known-failure list may only shrink, and a page published after the cutoff may not have a row. */
export const TODO_CAP = 49
export const TODO_NEW_PAGE_CUTOFF = '2026-12-07'
export function todoRatchetViolations(todos: { path: string }[], published: Record<string, string>, cap = TODO_CAP): string[] {
  const out: string[] = []
  if (todos.length > cap) out.push(`KNOWN_TODO has ${todos.length} rows, cap is ${cap}; fix a page instead of adding a row`)
  for (const t of todos) {
    const d = published[t.path]
    if (d && d > TODO_NEW_PAGE_CUTOFF) out.push(`${t.path} was published ${d}, after ${TODO_NEW_PAGE_CUTOFF}, so it may not have a KNOWN_TODO row`)
  }
  return out
}

type Todo = { path: string; rule: string; why: string }
/** Real pages that fail a rule and need Max's words or a product decision. Each row must still be true (see the stale test). */
export const KNOWN_TODO: Todo[] = [
  { path: '/new-commercial-producer-validation', rule: 'title-length', why: 'title 65+ chars; locked until 2026-12-14, shorten after the lock ends' },
  { path: '/virtual-assistant-cold-calling-insurance-agency', rule: 'title-length', why: 'title 65+ chars; locked until 2026-12-14, shorten after the lock ends' },
  { path: '/win-commercial-accounts-before-renewal', rule: 'title-length', why: 'title 65+ chars; locked until 2026-12-19, shorten after the lock ends' },
  { path: '/abstrakt-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/appointment-setting-pilot-insurance-agency', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/aptix-technology-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/cfe-marketing-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/cold-email-commercial-insurance-agency', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/commercial-insurance-appointment-glossary', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/commercial-insurance-appointment-setting', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/commercial-insurance-leads', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/commercial-insurance-producer-pay-structure', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/cost-per-qualified-meeting-calculator', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/employee-benefits-prospecting-switch-brokers', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/getinsureleads-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/lead-orchard-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/leadsurex-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/new-commercial-producer-validation', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/outsourced-sdr-insurance-agency', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/quality-contact-solutions-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/sets-and-shows-alternative', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/target-list-nobody-to-call', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/virtual-assistant-cold-calling-insurance-agency', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/win-commercial-accounts-before-renewal', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/workers-comp-appointment-setting', rule: 'first-paragraph-answer', why: "lede is over 70 words; cutting it rewrites Max's opening line, so it needs his words" },
  { path: '/abstrakt-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/aptix-technology-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/cfe-marketing-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/commercial-insurance-leads', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/employee-benefits-prospecting-switch-brokers', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/lead-orchard-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/leadsurex-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/quality-contact-solutions-alternative', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/why-insurance-agency-stopped-growing', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/win-commercial-accounts-before-renewal', rule: 'question-h2s', why: "section H2s are statements; rephrasing them as the owner's question changes Max's headings and the search target, so it needs his call" },
  { path: '/appointment-setting-pilot-insurance-agency', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/cold-email-commercial-insurance-agency', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/commercial-insurance-appointment-setting', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/commercial-insurance-leads', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/commercial-insurance-producer-pay-structure', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/hire-producer-or-book-meetings', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/insurance-agency-valuation', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/leadsurex-alternative', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/new-commercial-producer-validation', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/outsourced-sdr-insurance-agency', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/sets-and-shows-alternative', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/why-insurance-agency-stopped-growing', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
  { path: '/workers-comp-appointment-setting', rule: 'sourced-percentages', why: "a percentage sits in a section with no source label; each needs an opened source link or the number cut (seo-guide gate 5), so it needs Max or a fact check" },
]

// ---------------------------------------------------------------------------------------------------------------------
// The checks. Each returns a list of violations; empty means pass.
// ---------------------------------------------------------------------------------------------------------------------

type Check = { id: string; kind: 'seo' | 'aeo'; rule: string; run: (c: Ctx) => string[] }

export const CHECKS: Check[] = [
  // ---- Classic SEO ----
  {
    id: 'title-length',
    kind: 'seo',
    rule: 'metadata title is 30 to 65 characters',
    run: (c) => (c.meta.title.length >= 30 && c.meta.title.length <= 65 ? [] : [`title is ${c.meta.title.length} chars: "${c.meta.title}"`]),
  },
  {
    id: 'title-keywords',
    kind: 'seo',
    rule: "title contains the target query's main words",
    run: (c) => {
      if (!c.site.targetQuery) return ['page has no targetQuery']
      const t = c.meta.title.toLowerCase()
      const missing = keyStems(c.site.targetQuery).filter((s) => !t.includes(s))
      return missing.length ? [`title "${c.meta.title}" lacks stems ${missing.join(', ')} of "${c.site.targetQuery}"`] : []
    },
  },
  {
    id: 'description-length',
    kind: 'seo',
    rule: 'meta description is 70 to 165 characters',
    run: (c) =>
      c.meta.description.length >= 70 && c.meta.description.length <= 165 ? [] : [`description is ${c.meta.description.length} chars`],
  },
  {
    id: 'one-h1',
    kind: 'seo',
    rule: 'exactly one h1',
    run: (c) => {
      const n = c.doc.querySelectorAll('h1').length
      return n === 1 ? [] : [`${n} h1 elements`]
    },
  },
  {
    id: 'heading-order',
    kind: 'seo',
    rule: 'heading levels never skip (h2 then h4)',
    run: (c) => {
      const out: string[] = []
      let prev = 0
      for (const h of c.doc.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
        const level = Number(h.tagName[1])
        if (level > prev + 1) out.push(`h${prev} then h${level} ("${(h.textContent ?? '').slice(0, 40)}")`)
        prev = level
      }
      return out
    },
  },
  {
    id: 'canonical',
    kind: 'seo',
    rule: "canonical equals the page's own URL",
    run: (c) => (c.meta.canonical === `${SITE}${c.path}` ? [] : [`canonical is "${c.meta.canonical}", want ${SITE}${c.path}`]),
  },
  {
    id: 'no-noindex',
    kind: 'seo',
    rule: 'page is not noindex',
    run: (c) => {
      const out: string[] = []
      const r = c.meta.robots
      if (r && (JSON.stringify(r).toLowerCase().includes('noindex') || (typeof r === 'object' && (r as any).index === false)))
        out.push('metadata.robots says noindex')
      for (const m of c.doc.querySelectorAll('meta[name="robots"], meta[name="googlebot"]'))
        if (/noindex/i.test(m.getAttribute('content') ?? '')) out.push('meta robots tag says noindex')
      return out
    },
  },
  {
    id: 'in-sitemap',
    kind: 'seo',
    rule: 'page is in the sitemap',
    run: (c) => (c.sitemapUrls.includes(`${SITE}${c.path}`) ? [] : [`${SITE}${c.path} is not in sitemap.xml`]),
  },
  {
    id: 'in-llms-txt',
    kind: 'seo',
    rule: 'page is in public/llms.txt',
    run: (c) => (c.llmsTxt.includes(`${SITE}${c.path}`) ? [] : [`${SITE}${c.path} is not in public/llms.txt`]),
  },
  {
    id: 'image-alt',
    kind: 'seo',
    rule: 'every image has alt text (img alt, svg with a title or aria-label unless decorative)',
    run: (c) => {
      const out: string[] = []
      for (const img of c.doc.querySelectorAll('img')) {
        const decorative = img.getAttribute('aria-hidden') === 'true' || img.getAttribute('role') === 'presentation'
        const alt = img.getAttribute('alt')
        if (alt === null || (alt.trim() === '' && !decorative)) out.push(`img ${img.getAttribute('src')} has no alt`)
      }
      for (const svg of c.doc.querySelectorAll('svg')) {
        if (svg.getAttribute('aria-hidden') === 'true') continue
        const named = svg.getAttribute('role') === 'img' && (svg.querySelector('title') || svg.getAttribute('aria-label'))
        if (!named) out.push(`svg without aria-hidden has no role=img plus title or aria-label (${(svg.getAttribute('class') ?? '').slice(0, 30)})`)
      }
      return out
    },
  },
  {
    id: 'jsonld-parse',
    kind: 'seo',
    rule: 'every JSON-LD block parses as JSON',
    run: (c) => {
      const scripts = ldScripts(c.doc)
      if (!scripts.length) return ['no JSON-LD block']
      const out: string[] = []
      for (const s of scripts)
        try {
          JSON.parse(s.textContent ?? '')
        } catch (e) {
          out.push(`JSON-LD does not parse: ${(e as Error).message}`)
        }
      return out
    },
  },
  {
    id: 'article-jsonld',
    kind: 'seo',
    rule: 'Article JSON-LD has author, datePublished, dateModified and a publisher Organization',
    run: (c) => {
      const a = ldNodes(c.doc).find((n) => n['@type'] === 'Article')
      if (!a) return ['no Article node in JSON-LD']
      const out: string[] = []
      if (a.author?.['@type'] !== 'Person' || !a.author?.name || !a.author?.url) out.push('Article.author needs @type Person, name and url')
      if (!/^\d{4}-\d{2}-\d{2}/.test(a.datePublished ?? '')) out.push('Article.datePublished missing or not ISO')
      if (!/^\d{4}-\d{2}-\d{2}/.test(a.dateModified ?? '')) out.push('Article.dateModified missing or not ISO')
      if (a.publisher?.['@type'] !== 'Organization' || !a.publisher?.name || !a.publisher?.url)
        out.push('Article.publisher needs @type Organization, name and url')
      return out
    },
  },
  {
    id: 'faq-jsonld-matches-visible',
    kind: 'seo',
    rule: 'FAQPage JSON-LD questions equal the visible FAQ questions exactly',
    run: (c) => {
      const visible = [...c.doc.querySelectorAll('[data-testid="faq-item"] dt')].map((n) => (n.textContent ?? '').trim())
      const faq = ldNodes(c.doc).find((n) => n['@type'] === 'FAQPage')
      if (!faq) return ['no FAQPage node in JSON-LD']
      const ld = (faq.mainEntity ?? []).map((q: LdNode) => String(q.name ?? '').trim())
      if (!visible.length) return ['no visible FAQ items']
      return JSON.stringify(visible) === JSON.stringify(ld) ? [] : [`visible FAQ ${JSON.stringify(visible)} vs JSON-LD ${JSON.stringify(ld)}`]
    },
  },
  {
    id: 'date-modified-fresh',
    kind: 'seo',
    rule: 'Article dateModified is not older than the registry `updated` date',
    run: (c) => {
      const a = ldNodes(c.doc).find((n) => n['@type'] === 'Article')
      if (!c.site.updated) return ['registry row has no `updated`']
      if (!a?.dateModified) return ['no dateModified']
      return a.dateModified >= c.site.updated ? [] : [`dateModified ${a.dateModified} is older than updated ${c.site.updated}`]
    },
  },
  {
    id: 'internal-links',
    kind: 'seo',
    rule: 'at least 2 distinct internal links in the article body',
    run: (c) => {
      const hrefs = new Set(
        [...(c.article?.querySelectorAll('a[href^="/"]') ?? [])]
          .map((a) => (a.getAttribute('href') ?? '').split('#')[0])
          // /about is the byline link, not a body link.
          .filter((h) => h && h !== '/' && h !== '/about' && h !== c.path),
      )
      return hrefs.size >= 2 ? [] : [`${hrefs.size} distinct internal links (${[...hrefs].join(', ')})`]
    },
  },
  {
    id: 'money-link',
    kind: 'seo',
    rule: 'at least 1 link to a money page (/pricing, /insurance or /commercial-insurance-appointment-setting)',
    run: (c) => {
      const hrefs = [...(c.article?.querySelectorAll('a[href^="/"]') ?? [])].map((a) => (a.getAttribute('href') ?? '').split('#')[0])
      return hrefs.some((h) => MONEY_PAGES.includes(h) && h !== c.path) ? [] : ['no link to a money page']
    },
  },
  {
    id: 'external-links',
    kind: 'seo',
    rule: 'every external link is https and carries a source label (anchor text that is not a bare URL)',
    run: (c) => {
      const out: string[] = []
      for (const a of c.article?.querySelectorAll('a[href]') ?? []) {
        const href = a.getAttribute('href') ?? ''
        if (!/^(https?:)?\/\//i.test(href) || /^https:\/\/(www\.)?maxionlabs\.com/i.test(href)) continue
        const label = (a.textContent ?? '').trim()
        if (!href.startsWith('https://')) out.push(`${href} is not https`)
        if (label.length < 3 || /^(https?:)?\/\//i.test(label)) out.push(`${href} has no source label ("${label}")`)
      }
      return out
    },
  },
  {
    id: 'not-orphan',
    kind: 'seo',
    rule: 'page is linked from the footer guide links',
    run: (c) =>
      isDataStatePage(c.path) || isBenefitsSubHub(c.path) || c.doc.querySelector(`[data-testid="footer-guides"] a[href="${c.path}"]`) ? [] : [`no footer-guides link to ${c.path} (add it to lib/guide-links.ts)`],
  },
  {
    id: 'markdown-copy',
    kind: 'seo',
    rule: 'the markdown alternate route renders and is non-empty',
    run: (c) => (c.markdown && c.markdown.startsWith('# ') && c.markdown.length > 300 ? [] : [`markdown copy is ${c.markdown ? c.markdown.length + ' chars' : 'missing'}`]),
  },
  {
    id: 'no-details',
    kind: 'seo',
    rule: 'no <details> element hides FAQ or body answers',
    run: (c) => {
      const n = c.doc.querySelectorAll('details').length
      return n ? [`${n} <details> element(s)`] : []
    },
  },
  {
    id: 'server-html',
    kind: 'seo',
    rule: 'the body is in the server HTML (no client-only render)',
    run: (c) => {
      const out: string[] = []
      if (c.html.includes('BAILOUT_TO_CLIENT_SIDE_RENDERING')) out.push('a client-only bailout marker is in the HTML')
      const n = c.article ? words(c.article.textContent ?? '').length : 0
      if (n < 300) out.push(`only ${n} words of article text in the server HTML`)
      return out
    },
  },
  {
    id: 'word-cap',
    kind: 'seo',
    rule: `reader word count is at or under ${MAX_READER_WORDS} (${MAX_READER_WORDS_BEST} on /best/ pages and the best-companies page)`,
    run: (c) => {
      if (!c.article) return ['no <article>']
      const n = words(readerCopy(c.article)).length
      const cap = capFor(c.path)
      return n <= cap ? [] : [`${n} reader words, cap ${cap}`]
    },
  },
  {
    id: 'sitemap-lastmod',
    kind: 'seo',
    rule: 'sitemap lastmod equals the registry `updated` date',
    run: (c) => {
      const lm = c.sitemapLastmod[`${SITE}${c.path}`]
      if (!c.site.updated) return ['registry row has no `updated`']
      if (!lm) return [`${SITE}${c.path} has no lastmod in the sitemap`]
      return lm === c.site.updated ? [] : [`sitemap lastmod ${lm} vs registry updated ${c.site.updated}`]
    },
  },
  {
    id: 'no-foreign-embeds',
    kind: 'seo',
    rule: 'no <script src> or <iframe> loads from outside the allowlist (cal.com, posthog)',
    run: (c) => {
      const out: string[] = []
      for (const el of c.doc.querySelectorAll('script[src], iframe')) {
        const src = el.getAttribute('src')
        if (!src) {
          if (el.tagName === 'IFRAME') out.push('<iframe> with no src')
          continue
        }
        if (src.startsWith('/') && !src.startsWith('//')) continue
        let host = ''
        try {
          host = new URL(src.startsWith('//') ? `https:${src}` : src).hostname
        } catch {
          out.push(`${el.tagName.toLowerCase()} src "${src}" does not parse`)
          continue
        }
        if (!hostOk(host)) out.push(`${el.tagName.toLowerCase()} loads from ${host}`)
      }
      return out
    },
  },

  // ---- AI search (AEO) ----
  {
    id: 'first-paragraph-answer',
    kind: 'aeo',
    rule: 'the first paragraph under the h1 is a direct answer of at most 70 words',
    run: (c) => {
      const p = c.article?.querySelector('h1 + p')
      if (!p) return ['no paragraph straight after the h1']
      const n = words(p.textContent ?? '').length
      return n >= 10 && n <= 70 ? [] : [`first paragraph is ${n} words (want 10 to 70)`]
    },
  },
  {
    id: 'question-h2s',
    kind: 'aeo',
    rule: 'at least 3 H2s are phrased as the owner question or sub-question',
    run: (c) => {
      const h2s = bodySections(c.article ?? c.doc.body).map((s) => (s.querySelector('h2')?.textContent ?? '').trim())
      const q = h2s.filter((h) => QUESTION_H2.test(h))
      return q.length >= 3 ? [] : [`${q.length} of ${h2s.length} section H2s are questions: ${JSON.stringify(h2s)}`]
    },
  },
  {
    id: 'table-or-list',
    kind: 'aeo',
    rule: 'the body has at least one table, list or numbered steps',
    run: (c) => {
      const has = bodySections(c.article ?? c.doc.body).some((s) => s.querySelector('table, ul, ol, dl'))
      return has ? [] : ['no table, ul, ol or dl in the body sections']
    },
  },
  {
    id: 'sources-section',
    kind: 'aeo',
    rule: 'a sources section lists at least 3 https source URLs',
    run: (c) => {
      if (SOURCES_ALLOWLIST[c.path]) return []
      const links = [...c.doc.querySelectorAll('#sources a[href^="https://"]')]
      return links.length >= 3 ? [] : [`${links.length} https source links in #sources`]
    },
  },
  {
    id: 'visible-byline',
    kind: 'aeo',
    rule: 'a visible author byline links to /about',
    run: (c) => {
      const by = [...(c.article?.querySelectorAll('a[href="/about"]') ?? [])].find((a) => /Max Pidvalnyi/.test(a.parentElement?.textContent ?? ''))
      return by && /\bBy\b/.test(by.parentElement?.textContent ?? '') ? [] : ['no visible "By <author>" byline linking to /about']
    },
  },
  {
    id: 'visible-date',
    kind: 'aeo',
    rule: 'a visible "Updated YYYY-MM-DD" date that equals the registry `updated`',
    run: (c) => {
      const m = (c.article?.textContent ?? '').match(/Updated (\d{4}-\d{2}-\d{2})/)
      if (!m) return ['no visible "Updated YYYY-MM-DD" date']
      return m[1] === c.site.updated ? [] : [`visible date ${m[1]} vs registry ${c.site.updated}`]
    },
  },
  {
    id: 'no-retired-terms',
    kind: 'aeo',
    rule: 'no retired price or offer strings (BANNED_TERMS)',
    run: (c) => {
      const hay = (c.html + ' ' + (c.markdown ?? '')).toLowerCase()
      return BANNED_TERMS.filter((t) => hay.includes(t.toLowerCase())).map((t) => `banned term "${t}"`)
    },
  },
  {
    id: 'no-dashes',
    kind: 'aeo',
    rule: 'no em or en dashes in page copy, metadata or markdown',
    run: (c) => {
      const out: string[] = []
      const surfaces: [string, string][] = [
        ['html', c.html],
        ['title', c.meta.title],
        ['description', c.meta.description],
        ['markdown', c.markdown ?? ''],
      ]
      for (const [name, s] of surfaces)
        for (const d of [EM_DASH, EN_DASH]) {
          const i = s.indexOf(d)
          if (i >= 0) out.push(`${name} has U+${d.charCodeAt(0).toString(16).toUpperCase()} near "${s.slice(Math.max(0, i - 25), i + 25).replace(/\s+/g, ' ')}"`)
        }
      return out
    },
  },
  {
    id: 'sourced-percentages',
    kind: 'aeo',
    rule: 'every section that states a percentage carries a source label or an external link in the same section',
    run: (c) => {
      if (PERCENT_ALLOWLIST[c.path] || !c.article) return []
      const out: string[] = []
      for (const s of [...c.article.querySelectorAll('section')].filter((x) => x.id !== 'sources')) {
        const clone = s.cloneNode(true) as Element
        clone.querySelectorAll('svg').forEach((x) => x.remove())
        const text = clone.textContent ?? ''
        const pct = text.match(/\d[\d,.]*\s?%/g)
        if (!pct) continue
        const labelled =
          SOURCE_LABEL.test(text) || !!clone.querySelector('a[href^="https://"], a[href="#sources"]')
        if (!labelled) out.push(`section #${s.id} states ${[...new Set(pct)].join(', ')} with no source label`)
      }
      return out
    },
  },

  {
    id: 'call-count-wording',
    kind: 'aeo',
    rule: '"owners on our calls / tell us / say" sits on an element with data-calls of 3 or more',
    run: (c) => {
      const out: string[] = []
      const pending = CALL_WORDING_PENDING[c.path]
      if (pending && new Date().toISOString().slice(0, 10) <= pending.until) return []
      for (const el of c.article?.querySelectorAll('*') ?? []) {
        const t = (el.textContent ?? '').replace(/\s+/g, ' ')
        if (!CALL_WORDING.test(t)) continue
        // Only the deepest element that holds the phrase, not every ancestor.
        if ([...el.children].some((k) => CALL_WORDING.test((k.textContent ?? '').replace(/\s+/g, ' ')))) continue
        const n = Number(el.closest('[data-calls]')?.getAttribute('data-calls'))
        if (!(n >= 3)) out.push(`"${t.match(CALL_WORDING)![0]}" without data-calls of 3+ (got ${Number.isNaN(n) ? 'none' : n})`)
      }
      return out
    },
  },
  {
    id: 'rival-claims-dated',
    kind: 'aeo',
    rule: `rival facts (data-rival) on -alternative and best- pages carry a data-read date within ${RIVAL_READ_MAX_DAYS} days of \`updated\``,
    run: (c) => {
      if (!isRivalPage(c.path)) return []
      const out: string[] = []
      for (const el of c.article?.querySelectorAll('[data-rival]') ?? []) {
        const read = el.getAttribute('data-read') ?? ''
        const label = (el.textContent ?? '').trim().slice(0, 30)
        if (!/^\d{4}-\d{2}-\d{2}$/.test(read)) {
          out.push(`rival cell "${label}" has no data-read date`)
          continue
        }
        if (!c.site.updated) continue
        const age = dayNum(c.site.updated) - dayNum(read)
        if (age > RIVAL_READ_MAX_DAYS || age < 0) out.push(`rival cell "${label}" read ${read} is ${age} days from updated ${c.site.updated} (want 0 to ${RIVAL_READ_MAX_DAYS})`)
      }
      return out
    },
  },
  {
    id: 'no-prospect-names',
    kind: 'aeo',
    rule: 'no two-word bigram of page text hashes into test/fixtures/name-hashes.json (prospect names stay off pages)',
    run: (c) => {
      const n = nameBigramHits(`${readerCopy(c.article ?? c.doc.body)} ${c.meta.title} ${c.meta.description}`, NAME_HASHES)
      return n ? [`${n} word pair(s) match a hashed prospect name`] : []
    },
  },
]

export function violationsFor(f: Facts): Record<string, string[]> {
  const ctx = ctxOf(f)
  return Object.fromEntries(CHECKS.map((ch) => [ch.id, ch.run(ctx)]))
}

// ---------------------------------------------------------------------------------------------------------------------
// Real pages
// ---------------------------------------------------------------------------------------------------------------------

const loaders = import.meta.glob('../app/**/page.tsx') as Record<string, () => Promise<any>>
const realFacts = new Map<string, Facts>()
/** G6: the hrefs inside each real page's <article> (header, footer and nav are outside it). */
function realBodyHrefs(): Record<string, string[]> {
  return Object.fromEntries(
    [...realFacts].map(([path, f]) => [
      path,
      [...(ctxOf(f).article?.querySelectorAll('a[href^="/"]') ?? [])].map((a) => (a.getAttribute('href') ?? '').split('#')[0]),
    ]),
  )
}
/** G7: each real page's Article datePublished. */
function realPublished(): Record<string, string> {
  return Object.fromEntries(
    [...realFacts].map(([path, f]) => [path, String(ldNodes(ctxOf(f).doc).find((n) => n['@type'] === 'Article')?.datePublished ?? '').slice(0, 10)]),
  )
}

function metaTitle(t: unknown): string {
  if (typeof t === 'string') return t
  const o = t as { absolute?: string; default?: string } | undefined
  return o?.absolute ?? o?.default ?? ''
}

beforeAll(async () => {
  const llmsTxt = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
  const sitemapUrls = sitemap().map((s) => s.url)
  const sitemapLastmod = Object.fromEntries(sitemap().map((s) => [s.url, String(s.lastModified ?? '').slice(0, 10)]))
  for (const p of GATED_PAGES) {
    // Dynamic data routes: app/data/<family>/[state]/page.tsx with params { state }.
    const dyn = dynamicRoute(p.path)
    const load = loaders[dyn ? dyn.file : `../app${p.path}/page.tsx`]
    if (!load) throw new Error(`no app route for ${p.path}`)
    const mod = await load()
    const params = dyn ? Promise.resolve({ [dyn.key]: dyn.value }) : undefined
    const m = mod.metadata ?? (await mod.generateMetadata?.({ params }))
    const Page = mod.default as (props?: { params?: Promise<Record<string, string>> }) => React.ReactElement | Promise<React.ReactElement>
    const element = dyn ? await Page({ params }) : <Page />
    realFacts.set(p.path, {
      path: p.path,
      site: { title: p.title, description: p.description, updated: p.updated, targetQuery: p.targetQuery },
      meta: {
        title: metaTitle(m.title),
        description: String(m.description ?? ''),
        canonical: String(m.alternates?.canonical ?? ''),
        robots: m.robots,
      },
      html: renderToStaticMarkup(element),
      markdown: markdownFor(p.path) ?? null,
      sitemapUrls,
      sitemapLastmod,
      llmsTxt,
    })
  }
}, 120_000)

describe('every answer page passes the best-practice checklist', () => {
  it('has the checks it says it has', () => {
    expect(CHECKS.length).toBe(36)
    expect(new Set(CHECKS.map((c) => c.id)).size).toBe(CHECKS.length)
    expect(CHECKS.filter((c) => c.kind === 'seo').length).toBe(24)
    expect(CHECKS.filter((c) => c.kind === 'aeo').length).toBe(12)
  })

  describe.each(GATED_PAGES.map((p) => [p.path] as const))('%s', (path) => {
    it.each(CHECKS.map((c) => [c.id, c] as const))('%s', (_id, check) => {
      const f = realFacts.get(path)!
      const found = check.run(ctxOf(f))
      const todo = KNOWN_TODO.find((t) => t.path === path && t.rule === check.id)
      if (todo) {
        expect(found.length, `TODO row for ${path} / ${check.id} is stale: the page now passes, delete the row (${todo.why})`).toBeGreaterThan(0)
        return
      }
      expect(found, `${path} breaks "${check.rule}"`).toEqual([])
    })
  })

  it('KNOWN_TODO and the allowlists only name real pages and real rules, with a reason', () => {
    const paths = GATED_PAGES.map((p) => p.path)
    for (const t of KNOWN_TODO) {
      expect(paths, t.path).toContain(t.path)
      expect(CHECKS.map((c) => c.id), t.rule).toContain(t.rule)
      expect(t.why.length).toBeGreaterThan(15)
    }
    for (const [list, name] of [[SOURCES_ALLOWLIST, 'sources'], [PERCENT_ALLOWLIST, 'percent']] as const)
      for (const [p, why] of Object.entries(list)) {
        expect(paths, `${name} allowlist ${p}`).toContain(p)
        expect(why.length).toBeGreaterThan(15)
      }
  })

  it('G6 in-body-inbound: every answer page is linked from another answer page body', () => {
    expect(inboundViolations(realBodyHrefs(), INBOUND_PENDING)).toEqual([])
    const raw = new Set(inboundViolations(realBodyHrefs()).map((v) => v.split(' ')[0]))
    for (const p of INBOUND_PENDING) expect(raw.has(p), `${p} now has a body inbound link, drop it from INBOUND_PENDING`).toBe(true)
  })

  it('G6 research pages: every research page is linked from the body of an answer page', () => {
    const hrefs = realBodyHrefs()
    for (const r of RESEARCH_PAGES) {
      const from = Object.entries(hrefs).filter(([path, h]) => path !== r.path && h.includes(r.path))
      expect(from.length, `${r.path} has no body inbound link`).toBeGreaterThan(0)
    }
  })

  it('G7 todo-ratchet: KNOWN_TODO is at or under the cap and no page published after the cutoff has a row', () => {
    expect(todoRatchetViolations(KNOWN_TODO, realPublished())).toEqual([])
  })

  it('G3 pending entries name real pages, still need the exception, and are not past their date', () => {
    for (const [p, e] of Object.entries(CALL_WORDING_PENDING)) {
      expect(GATED_PAGES.map((x) => x.path), p).toContain(p)
      expect(e.why.length).toBeGreaterThan(15)
      const raw = CHECKS.find((c) => c.id === 'call-count-wording')!
      const pending = CALL_WORDING_PENDING[p]
      delete CALL_WORDING_PENDING[p]
      const found = raw.run(ctxOf(realFacts.get(p)!))
      CALL_WORDING_PENDING[p] = pending
      expect(found.length, `${p} now passes call-count-wording, drop it from CALL_WORDING_PENDING`).toBeGreaterThan(0)
    }
  })

  it('allowlisted pages still need the allowlist (a page that passes the rule is removed from it)', () => {
    for (const p of Object.keys(SOURCES_ALLOWLIST)) {
      const links = realFacts.get(p)!.html.match(/id="sources"[\s\S]*?<\/section>/)?.[0].match(/href="https:\/\//g) ?? []
      expect(links.length, `${p} has 3+ sources, drop it from SOURCES_ALLOWLIST`).toBeLessThan(3)
    }
  })
})

// ---------------------------------------------------------------------------------------------------------------------
// Mutation proof: a check that can never fail is not a check. Each check gets a broken fixture it must reject, and the
// clean fixture must pass all of them (so a broken fixture fails for the intended reason only).
// ---------------------------------------------------------------------------------------------------------------------

function ld(over: (g: LdNode[]) => void = () => {}): string {
  const g: LdNode[] = [
    {
      '@type': 'Article',
      headline: 'How to hire a producer',
      datePublished: '2026-11-15',
      dateModified: '2026-12-01',
      author: { '@type': 'Person', name: 'Max Pidvalnyi', url: `${SITE}/about` },
      publisher: { '@type': 'Organization', name: 'Maxionlabs', url: SITE },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'How long does a producer take to pay back?', acceptedAnswer: { '@type': 'Answer', text: 'About a year.' } },
        { '@type': 'Question', name: 'What should a producer cost?', acceptedAnswer: { '@type': 'Answer', text: 'Depends on book.' } },
      ],
    },
  ]
  over(g)
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g })}</script>`
}

const FILLER = Array.from({ length: 340 }, (_, i) => `word${i}`).join(' ')
const GOOD_PATH = '/good-page'
const GOOD_BODY = `<header><a href="/">Home</a></header><main><article>
<div><span>Guide</span>
<h1>How to hire a commercial insurance producer</h1>
<p>A commercial producer pays back in about a year when the agency gives them qualified sales meetings with owners from day one.</p>
<p>By <a href="/about" rel="author">Max Pidvalnyi</a>. Updated 2026-12-01</p>
<nav aria-label="Contents"><ol><li><a href="#a">How much does a producer cost?</a></li></ol></nav></div>
<section id="a"><h2>How much does a producer cost?</h2><div>
<p>${FILLER}</p>
<p>Roughly 40% of a new producer's first year is ramp, per the <a href="https://www.bls.gov/ooh/">BLS outlook</a>.</p>
<ul><li>Base pay</li><li>Split</li></ul>
<a href="/pricing">See how pricing compares</a> <a href="/other-guide">Read the other guide</a>
<figure><svg role="img" aria-label="chart"><title>Chart</title></svg><img src="/x.png" alt="A producer at a desk" /></figure>
</div></section>
<section id="b"><h2>What should I pay a new producer?</h2><div><p>Pay a base plus a split.</p></div></section>
<section id="c"><h2>When does a producer break even?</h2><div><p>After about a year.</p></div></section>
<section id="faq"><h2>Questions owners ask</h2><dl>
<div data-testid="faq-item"><dt>How long does a producer take to pay back?</dt><dd>About a year.</dd></div>
<div data-testid="faq-item"><dt>What should a producer cost?</dt><dd>Depends on book.</dd></div></dl></section>
<section id="sources"><span>Sources</span><ol>
<li data-testid="source-item"><a href="https://www.bls.gov/ooh/">BLS outlook</a></li>
<li data-testid="source-item"><a href="https://www.iii.org/facts">Insurance Information Institute</a></li>
<li data-testid="source-item"><a href="https://www.naic.org/data">NAIC data</a></li></ol></section>
</article></main>
<footer data-testid="home-footer"><div data-testid="footer-guides"><a href="${GOOD_PATH}">How to hire a producer</a></div></footer>`

const good = (): Facts => ({
  path: GOOD_PATH,
  site: {
    title: 'How to hire a commercial insurance producer',
    description: 'What a commercial insurance producer costs, how long they take to pay back, and how to fill their calendar from day one.',
    updated: '2026-12-01',
    targetQuery: 'hire commercial insurance producer',
  },
  meta: {
    title: 'How to hire a commercial insurance producer in 90 days',
    description: 'What a commercial insurance producer costs, how long they take to pay back, and how to fill their calendar from day one.',
    canonical: `${SITE}${GOOD_PATH}`,
  },
  html: GOOD_BODY + ld(),
  markdown: '# How to hire a commercial insurance producer\n\n' + FILLER,
  sitemapUrls: [`${SITE}${GOOD_PATH}`],
  sitemapLastmod: { [`${SITE}${GOOD_PATH}`]: '2026-12-01' },
  llmsTxt: `- Guide: ${SITE}${GOOD_PATH}`,
})

const swap = (f: Facts, from: string | RegExp, to: string): Facts => {
  const html = f.html.replace(from, to)
  if (html === f.html) throw new Error(`mutation did not change the fixture: ${String(from)}`)
  return { ...f, html }
}
const editLd = (f: Facts, fn: (g: LdNode[]) => void): Facts => ({ ...f, html: f.html.replace(/<script type="application\/ld\+json">[\s\S]*<\/script>/, ld(fn)) })

/** One deliberately broken fixture per check id. The test below fails if a check has none. */
export const MUTATIONS: Record<string, (f: Facts) => Facts> = {
  'title-length': (f) => ({ ...f, meta: { ...f.meta, title: 'Hire a producer' } }),
  'title-keywords': (f) => ({ ...f, meta: { ...f.meta, title: 'Why your agency stopped growing last year' } }),
  'description-length': (f) => ({ ...f, meta: { ...f.meta, description: 'Too short.' } }),
  'one-h1': (f) => swap(f, '<section id="b">', '<h1>A second h1</h1><section id="b">'),
  'heading-order': (f) => swap(f, '<section id="b"><h2>', '<section id="b"><h4>Skipped</h4><h2>'),
  canonical: (f) => ({ ...f, meta: { ...f.meta, canonical: `${SITE}/some-other-page` } }),
  'no-noindex': (f) => ({ ...f, meta: { ...f.meta, robots: { index: false, follow: false } } }),
  'in-sitemap': (f) => ({ ...f, sitemapUrls: [`${SITE}/other`] }),
  'in-llms-txt': (f) => ({ ...f, llmsTxt: '- nothing here' }),
  'image-alt': (f) => swap(f, ' alt="A producer at a desk"', ''),
  'jsonld-parse': (f) => swap(f, '"@context"', '"@context" broken'),
  'article-jsonld': (f) => editLd(f, (g) => delete g[0].publisher),
  'faq-jsonld-matches-visible': (f) => editLd(f, (g) => (g[1].mainEntity[0].name = 'A different question?')),
  'date-modified-fresh': (f) => editLd(f, (g) => (g[0].dateModified = '2026-11-01')),
  'internal-links': (f) => swap(f, '<a href="/other-guide">Read the other guide</a>', ''),
  'money-link': (f) => swap(f, 'href="/pricing"', 'href="/some-guide"'),
  'external-links': (f) => swap(f, 'per the <a href="https://www.bls.gov/ooh/">BLS outlook</a>', 'per the <a href="http://www.bls.gov/ooh/">BLS outlook</a>'),
  'not-orphan': (f) => swap(f, `<a href="${GOOD_PATH}">How to hire a producer</a>`, ''),
  'markdown-copy': (f) => ({ ...f, markdown: '' }),
  'no-details': (f) => swap(f, '<dd>About a year.</dd>', '<dd><details><summary>Answer</summary>About a year.</details></dd>'),
  'server-html': (f) => swap(f, '<header>', '<template data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING"></template><header>'),
  'word-cap': (f) => swap(f, FILLER, Array.from({ length: 1700 }, (_, i) => `w${i}`).join(' ')),
  'first-paragraph-answer': (f) => swap(f, /<p>A commercial producer pays back[^<]*<\/p>/, `<p>${Array.from({ length: 90 }, () => 'long').join(' ')}</p>`),
  'question-h2s': (f) => swap(swap(f, 'What should I pay a new producer?', 'Producer pay'), 'When does a producer break even?', 'Break even'),
  'table-or-list': (f) => swap(f, '<ul><li>Base pay</li><li>Split</li></ul>', ''),
  'sources-section': (f) => swap(f, /<li data-testid="source-item"><a href="https:\/\/www\.naic\.org\/data">NAIC data<\/a><\/li>/, ''),
  'visible-byline': (f) => swap(f, 'By <a href="/about" rel="author">Max Pidvalnyi</a>. ', ''),
  'visible-date': (f) => swap(f, 'Updated 2026-12-01', 'Updated 2026-01-01'),
  'no-retired-terms': (f) => swap(f, '<li>Base pay</li>', '<li>Pay per meeting</li>'),
  'no-dashes': (f) => swap(f, '<li>Split</li>', `<li>Split ${EM_DASH} base</li>`),
  'sourced-percentages': (f) => swap(f, /<p>Roughly 40%.*?<\/p>/, '<p>Roughly 40% of a new producer first year is ramp.</p>'),
  'sitemap-lastmod': (f) => ({ ...f, sitemapLastmod: { [`${SITE}${GOOD_PATH}`]: '2026-11-01' } }),
  'no-foreign-embeds': (f) => swap(f, '<header>', '<script src="https://evil.example.net/x.js"></script><header>'),
  'call-count-wording': (f) => swap(f, '<p>Pay a base plus a split.</p>', '<p data-calls="2">Owners on our calls say pay a base plus a split.</p>'),
  'rival-claims-dated': (f) => ({
    ...swap({ ...f, path: '/good-alternative' }, '<p>Pay a base plus a split.</p>', '<p><span data-rival="price">Rival charges more</span></p>'),
  }),
  'no-prospect-names': (f) => swap(f, '<p>Pay a base plus a split.</p>', '<p>Pay a base plus a split, says Zzfixture Person.</p>'),
}

describe('mutation proof: every check fails on a deliberately broken page', () => {
  it('the clean fixture passes all 36 checks (so each broken fixture fails for its own reason)', () => {
    const v = violationsFor(good())
    expect(Object.fromEntries(Object.entries(v).filter(([, x]) => x.length))).toEqual({})
  })

  it('has a broken fixture for every check, and none for a check that does not exist', () => {
    expect(Object.keys(MUTATIONS).sort()).toEqual(CHECKS.map((c) => c.id).sort())
  })

  it.each(CHECKS.map((c) => [c.id, c] as const))('%s fails on its broken fixture', (id, check) => {
    const broken = MUTATIONS[id](good())
    expect(check.run(ctxOf(broken)).length, `${id} did not fail on its broken fixture`).toBeGreaterThan(0)
  })

  it('G6 in-body-inbound fails when the only body link to a page is deleted', () => {
    const ok = { '/a': ['/b'], '/b': ['/a'], '/c': ['/a'] }
    expect(inboundViolations(ok)).toEqual(["/c is not linked from any other page's article body"])
    expect(inboundViolations({ '/a': ['/b'], '/b': ['/a'] })).toEqual([])
    // a self-link does not count
    expect(inboundViolations({ '/a': ['/a'], '/b': ['/a'] }).length).toBe(1)
  })

  it('G6 pending exception expires', () => {
    const h = { '/a': ['/b'], '/b': ['/a'], '/c': ['/a'] }
    expect(inboundViolations(h, new Set(['/c']), '2026-12-10')).toEqual([])
    expect(inboundViolations(h, new Set(['/c']), '2026-12-20').length).toBe(1)
  })

  it('G7 todo-ratchet fails on a row over the cap, and on a row for a page published after 2026-12-07', () => {
    const rows = Array.from({ length: TODO_CAP }, (_, i) => ({ path: `/p${i}` }))
    expect(todoRatchetViolations(rows, {})).toEqual([])
    expect(todoRatchetViolations([...rows, { path: '/extra' }], {}).length).toBe(1)
    expect(todoRatchetViolations([{ path: '/new' }], { '/new': '2026-12-08' }).length).toBe(1)
    expect(todoRatchetViolations([{ path: '/old' }], { '/old': '2026-12-07' })).toEqual([])
  })

  it('G3 pending exception expires', () => {
    // The last real pending page (/win-commercial-accounts-before-renewal) got its data box on 2026-12-13, so the waiver is
    // proven on the broken fixture: waived while `until` is ahead, failing again once it has passed.
    const f = MUTATIONS['call-count-wording'](good())
    const check = CHECKS.find((c) => c.id === 'call-count-wording')!
    try {
      CALL_WORDING_PENDING[f.path] = { until: '2999-12-31', why: 'fixture' }
      expect(check.run(ctxOf(f))).toEqual([])
      CALL_WORDING_PENDING[f.path] = { until: '2026-01-01', why: 'fixture' }
      expect(check.run(ctxOf(f)).length).toBeGreaterThan(0)
    } finally {
      delete CALL_WORDING_PENDING[f.path]
    }
  })
})

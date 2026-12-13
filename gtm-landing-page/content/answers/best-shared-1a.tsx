import type { SitePage } from '@/lib/site-pages'
import { PRICE_FLEX_LINE } from '@/lib/pricing-copy'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { providerListSection, confirmSection } from '@/content/answers/best-template'
import { PROVIDERS as BEST_COMPANIES_PROVIDERS, type Provider } from '@/content/answers/best-appointment-setting-companies'

/**
 * Shared parts of the "/best/<slug>" comparison pages (MAX-738, SEO Desk brief C7, Max approved 2026-12-13, batch 1a).
 *
 * Rules every page built on this file follows:
 *  - The Maxionlabs row is the best-companies page row, word for word (imported, never retyped), so no new Maxionlabs
 *    price, rate, term or result figure can enter through a /best/ page.
 *  - Every rival cell was read from that rival's own page on 2026-12-13 (curl, this session, URLs in RIVALS.sources). A
 *    fact the page does not state is "Not published", never a guess. A rival whose page could not be read is dropped
 *    (Lead Orchard answers curl with an empty shell, SalesHive's insurance page sells to insurers, not to agencies).
 *  - #1 is our pick, disclosed first, with a reason that holds against every rival listed on that page: Maxionlabs is the
 *    only one of them that publishes all four checks.
 *  - The audience section and the FAQ are written per page and never copied between pages (test/best-pages.test.tsx).
 */

export const READ = '2026-12-13'
export const PUBLISHED = '2026-12-13'
export const UPDATED = '2026-12-13'

export const COLUMNS = [
  'Commercial insurance focus',
  'Published price',
  'Written meeting definition',
  'No-show policy',
  'Guarantee',
  'Contract',
]

export const MAXIONLABS: Provider = BEST_COMPANIES_PROVIDERS[0]

export const ANSWER_LINE =
  'Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs. It is the only provider on this list that publishes all four: commercial insurance focus only, a price, a written meeting definition and a no-show policy.'

type Src = { label: string; url: string }
export type Rival = Provider & { sources: Src[] }

const NOT = 'Not published'

/** One entry per rival, each cell read from the rival's own pages on READ. Per-page focus lines are set in each page file. */
export const RIVALS: Record<string, Rival> = {
  cfe: {
    name: 'CFE Marketing',
    what: 'Phone and email SDR team',
    focus: 'Partly. A commercial insurance page among technology, manufacturing and other B2B audiences',
    price: 'Not published, custom per project',
    definition: 'Yes. BANT, plus premium size, lines, renewal timing and decision authority',
    noShow: 'Yes. No-shows rebooked at no extra cost',
    guarantee: 'None published',
    contract: 'One month pilot, then month to month, 30 days notice',
    url: 'https://cfemarketingservices.com/',
    checks: ['partly', 'no', 'yes', 'yes'],
    sources: [
      { label: 'CFE Marketing Services, homepage: no-shows rebooked, month to month', url: 'https://cfemarketingservices.com/' },
      { label: 'CFE Marketing Services, pricing: custom per project, 30 days notice', url: 'https://cfemarketingservices.com/outsourced-sdr-pricing' },
      { label: 'CFE Marketing Services, commercial insurance page', url: 'https://cfemarketingservices.com/leads/commercial-insurance' },
      { label: 'CFE Marketing Services, page for employee benefits brokers', url: 'https://cfemarketingservices.com/best/appointment-setting-companies-for-employee-benefits-brokers' },
      { label: 'CFE Marketing Services, page for workers comp agencies', url: 'https://cfemarketingservices.com/best/appointment-setting-companies-for-workers-compensation-insurance-agencies' },
      { label: 'CFE Marketing Services, page on cold calling for insurance agencies', url: 'https://cfemarketingservices.com/best/cold-calling-companies-for-insurance-agencies' },
      { label: 'CFE Marketing Services, page on telemarketing for insurance agencies', url: 'https://cfemarketingservices.com/best/telemarketing-companies-for-insurance-agencies' },
    ],
  },
  abstrakt: {
    name: 'Abstrakt Marketing Group',
    what: 'U.S.-based BDR team that calls, emails and messages',
    focus: 'Partly. One commercial insurance page among trades and B2B industries',
    price: 'From $5,000 a month (Outbound BDR)',
    definition: 'Yes. Right Company, Right Contact and Right Timing',
    noShow: NOT,
    guarantee: 'An appointment guarantee set by your industry',
    contract: 'A 13-month, 7-month or 45-day-out term, set in your agreement',
    url: 'https://www.abstraktmg.com/',
    checks: ['partly', 'yes', 'yes', 'no'],
    sources: [
      { label: 'Abstrakt Marketing Group, Outbound BDR: price, guarantee, terms', url: 'https://www.abstraktmg.com/outbound-bdr/' },
      { label: 'Abstrakt Marketing Group, commercial insurance page', url: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/' },
      { label: 'Abstrakt Marketing Group, appointment setting for insurance agencies', url: 'https://www.abstraktmg.com/appointment-setting-for-insurance-agencies/' },
    ],
  },
  leadsurex: {
    name: 'LeadSureX',
    what: 'Phone setting team, or single appointments',
    focus: 'Yes. Commercial lines only',
    price: 'Not published, priced per appointment on premium, employee count and complexity',
    definition: 'Yes. Decision maker or influencer confirmed, renewal window verified',
    noShow: 'Yes. Under 7 of the first 10 show, 5 more free',
    guarantee: 'The show-rate offer above. Its terms page guarantees no appointment count',
    contract: 'Not published, set in a written engagement',
    url: 'https://www.leadsurex.com/',
    checks: ['yes', 'no', 'yes', 'yes'],
    sources: [
      { label: 'LeadSureX, homepage: commercial lines, TCPA, DNC, recorded calls', url: 'https://www.leadsurex.com/' },
      { label: 'LeadSureX, for agencies: workers comp and group health', url: 'https://www.leadsurex.com/for-agencies' },
      { label: 'LeadSureX, for agents: pricing model and 70% show-rate guarantee', url: 'https://www.leadsurex.com/for-agents' },
      { label: 'LeadSureX, success page: group health outbound prospecting', url: 'https://www.leadsurex.com/success' },
      { label: 'LeadSureX, terms: scope and pricing set in separate written documents', url: 'https://www.leadsurex.com/terms' },
    ],
  },
  insureleads: {
    name: 'InsureLeads (getinsureleads.com)',
    what: 'Leads, live transfers, preset appointments, setter seats',
    focus: 'No. Mostly personal lines, Medicare and annuity, plus a small-business P&C lead program',
    price: 'Setter seat from $2,500 a month. Preset appointments $150 to $575 by line',
    definition: 'Partly. "Kept" means the prospect attends or completes a phone consultation',
    noShow: 'Yes. Confirmed presets get one free rebooking, kept presets billed only when held',
    guarantee: 'Invalid leads replaced. No appointment count on a setter seat',
    contract: 'Month to month',
    url: 'https://www.getinsureleads.com/',
    checks: ['no', 'yes', 'partly', 'yes'],
    sources: [
      { label: 'InsureLeads, insurance appointment setting: seat and preset prices, no-show terms', url: 'https://www.getinsureleads.com/insurance-appointment-setting' },
      { label: 'InsureLeads, pricing: lead and appointment prices by line', url: 'https://www.getinsureleads.com/pricing' },
      { label: 'InsureLeads, commercial insurance leads: small-business P&C lines and prices', url: 'https://www.getinsureleads.com/commercial-insurance-leads' },
      { label: 'InsureLeads, FAQs', url: 'https://www.getinsureleads.com/faqs' },
    ],
  },
  everquote: {
    name: 'EverQuote',
    what: 'Consumer shopper leads and calls',
    focus: 'No. Consumer insurance shoppers, each lead to up to three agents',
    price: NOT,
    definition: 'No. Sells leads and calls, not meetings',
    noShow: NOT,
    guarantee: 'None published',
    contract: NOT,
    url: 'https://go.everquote.com/pro',
    checks: ['no', 'no', 'no', 'no'],
    sources: [{ label: 'EverQuote for Agents: lead sources, up to three agents per lead', url: 'https://go.everquote.com/pro' }],
  },
  qcs: {
    name: 'Quality Contact Solutions',
    what: 'U.S.-based outbound call center, hourly',
    focus: 'Partly. An insurance call center page among many B2B and B2C industries',
    price: 'Hourly. $25 to $35 an hour for U.S.-based outbound, setup fees and monthly management fees named separately',
    definition: NOT,
    noShow: NOT,
    guarantee: 'None published',
    contract: 'A test of at least 500 hours is recommended. Contract length moves the hourly rate',
    url: 'https://qualitycontactsolutions.com/',
    checks: ['partly', 'yes', 'no', 'no'],
    sources: [
      { label: 'Quality Contact Solutions, outbound call center pricing: hourly rates, setup, 500 hour test', url: 'https://qualitycontactsolutions.com/telemarketing-services/outbound-call-center-pricing/' },
      { label: 'Quality Contact Solutions, FAQ: management fee, TCPA and TSR audits', url: 'https://qualitycontactsolutions.com/faq/' },
      { label: 'Quality Contact Solutions, insurance call center page', url: 'https://qualitycontactsolutions.com/industries/insurance/' },
      { label: 'Quality Contact Solutions, B2B appointment setting', url: 'https://qualitycontactsolutions.com/telemarketing-services/b2b-outbound-marketing/appointment-setting/' },
    ],
  },
  superhuman: {
    name: 'Superhuman Prospecting',
    what: 'U.S.-based cold calling team, plans from monthly rates',
    focus: 'Partly. Commercial insurance is one of several industries, shown with a 2020 project write-up',
    price: 'Plans start at $1,998 a month and $4,995 a month',
    definition: NOT,
    noShow: NOT,
    guarantee: 'None published',
    contract: 'No long-term commitments',
    url: 'https://superhumanprospecting.com/',
    checks: ['partly', 'yes', 'no', 'no'],
    sources: [
      { label: 'Superhuman Prospecting, pricing: plan starting prices, no long-term commitments', url: 'https://superhumanprospecting.com/pricing/' },
      { label: 'Superhuman Prospecting, commercial insurance appointment setting project', url: 'https://superhumanprospecting.com/commercial-insurance/' },
    ],
  },
  leadhaste: {
    name: 'LeadHaste',
    what: 'Managed cold email, LinkedIn and calling for B2B',
    focus: 'No. B2B across industries, with no insurance page on its homepage',
    price: '$4,500 a month plus a $1,000 one-time setup',
    definition: NOT,
    noShow: NOT,
    guarantee: 'A meeting floor agreed with you. If it is missed, payments pause until it is caught up',
    contract: '3-month start, then month to month',
    url: 'https://leadhaste.com/',
    checks: ['no', 'yes', 'no', 'no'],
    sources: [{ label: 'LeadHaste, homepage: price, setup, meeting floor, 3-month start', url: 'https://leadhaste.com/' }],
  },
  moderninbound: {
    name: 'Modern Inbound',
    what: 'Managed B2B cold email, interested replies to your inbox',
    focus: 'No. B2B outreach, with no insurance page on its homepage',
    price: NOT,
    definition: NOT,
    noShow: NOT,
    guarantee: 'No. Its FAQ says it does not guarantee results',
    contract: NOT,
    url: 'https://moderninbound.com/',
    checks: ['no', 'no', 'no', 'no'],
    sources: [{ label: 'Modern Inbound, homepage: managed service, complimentary test, no guarantee', url: 'https://moderninbound.com/' }],
  },
}

/** `note` is the numbered-list sentence: opens with "<Rival> describes", 25 to 40 words, from facts read on READ. */
export type PickedRival = { key: keyof typeof RIVALS; focus?: string; what?: string; note: string; source?: string }

export type BestSpec = {
  /** Slug under /best/. */
  slug: string
  h1: string
  title: string
  description: string
  targetQuery: string
  keywords: string[]
  eyebrow: string
  /** Paragraph after the disclosure: who #1 fits and why, for this audience. */
  fit: React.ReactNode
  /** ItemList name. */
  listName: string
  rivals: PickedRival[]
  /** The audience section, unique to this page. */
  audience: { id: string; heading: string; body: React.ReactNode }
  /** The fifth "What to confirm" bullet, a question already raised on this page. */
  confirm: string
  /** What this page's comparison covers, one sentence for the how-we-compared section. */
  scope: string
  faq: { q: string; a: string }[]
  /** Existing guide this list links to. */
  guide: { path: string; label: string }
}

/** Page-specific rival pages: listed as a source only on the page whose note cites them. */
const EXTRA_SOURCES = new Set([
  'https://cfemarketingservices.com/best/appointment-setting-companies-for-employee-benefits-brokers',
  'https://cfemarketingservices.com/best/appointment-setting-companies-for-workers-compensation-insurance-agencies',
  'https://cfemarketingservices.com/best/cold-calling-companies-for-insurance-agencies',
  'https://cfemarketingservices.com/best/telemarketing-companies-for-insurance-agencies',
  'https://www.leadsurex.com/success',
])

const LINK = 'text-accent hover:underline underline-offset-4'

export function pathFor(slug: string) {
  return `/best/${slug}`
}

export function buildBest(spec: BestSpec) {
  const path = pathFor(spec.slug)
  const rivals = spec.rivals.map((r) => ({
    ...RIVALS[r.key],
    focus: r.focus ?? RIVALS[r.key].focus,
    what: r.what ?? RIVALS[r.key].what,
    note: r.note,
    source: r.source ?? RIVALS[r.key].sources[0].url,
  }))
  const providers: Provider[] = [MAXIONLABS, ...rivals]

  const PAGE: SitePage = {
    path,
    title: spec.title,
    description: spec.description,
    kind: 'answer',
    changeFrequency: 'monthly',
    updated: UPDATED,
    targetQuery: spec.targetQuery,
  }

  const rows = providers.map((p, i) => ({
    label: `${i + 1}. ${p.name}${i === 0 ? ' (our pick)' : ''}`,
    cells: [
      <>
        {p.focus}
        <span className="block mt-1 text-xs">{p.what}</span>
      </>,
      p.price,
      p.definition,
      p.noShow,
      p.guarantee,
      p.contract,
    ],
  }))

  const sourceMap = new Map<string, { label: string; url: string; nofollow?: boolean }>()
  sourceMap.set('https://www.maxionlabs.com/pricing', {
    label: `Maxionlabs pricing: price, the four checks, no-show and credit terms (read ${READ})`,
    url: 'https://www.maxionlabs.com/pricing',
  })
  for (const r of spec.rivals) {
    for (const s of RIVALS[r.key].sources) {
      if (EXTRA_SOURCES.has(s.url) && s.url !== r.source) continue
      if (!sourceMap.has(s.url)) sourceMap.set(s.url, { label: `${s.label} (read ${READ})`, url: s.url, nofollow: true })
    }
  }

  const CONTENT: AnswerPageProps = {
    eyebrow: spec.eyebrow,
    h1: spec.h1,
    lede: `${ANSWER_LINE} ${PRICE_FLEX_LINE}`,
    published: PUBLISHED,
    updated: UPDATED,
    sourcesReviewed: READ,
    keepReading: [{ path: spec.guide.path, label: spec.guide.label[0].toUpperCase() + spec.guide.label.slice(1) }],
    path,
    toc: false,
    extraGraph: [
      {
        '@type': 'ItemList',
        name: spec.listName,
        itemListOrder: 'https://schema.org/ItemListDescending',
        numberOfItems: providers.length,
        itemListElement: providers.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })),
      },
    ],
    sections: [
      {
        id: 'fit',
        heading: 'Who #1 fits',
        body: <p>{spec.fit}</p>,
      },
      providerListSection(
        rivals.map((r) => ({ name: r.name, text: r.note, source: r.source })),
        READ,
      ),
      {
        id: 'compare',
        heading: `${providers.length} providers, six things you can check`,
        body: (
          <ComparisonTable
            wide
            caption={`Each rival cell from that rival's own website, read ${READ}. "Not published" means we could not find it on their public pages, so ask them.`}
            columns={COLUMNS}
            rows={rows}
          />
        ),
      },
      { ...spec.audience },
      confirmSection(spec.confirm),
      {
        id: 'how-we-compared',
        heading: 'How we compared',
        body: (
          <>
            <p data-testid="disclosure">
              Maxionlabs wrote this page and is one of the providers on it. {spec.scope} Every rival cell comes from that rival&apos;s own
              site, read {READ}, and is linked in the sources. Ours comes from{' '}
              <a href="/pricing" className={LINK}>
                the Maxionlabs pricing page
              </a>
              . There are no scores. We put ourselves first as our pick, for the reason at the top, and make no ranking claim about the rest.
              The wider list for commercial insurance agencies is{' '}
              <a href="/best-appointment-setting-companies-commercial-insurance" className={LINK}>
                the appointment setting comparison
              </a>
              , and the longer read on this topic is{' '}
              <a href={spec.guide.path} className={LINK}>
                {spec.guide.label}
              </a>
              .
            </p>
            <p className="text-xs">Something changed on your site? Corrections to maksym@maxionlabs.com.</p>
          </>
        ),
      },
    ],
    faq: spec.faq,
    sources: [...sourceMap.values()],
  }

  return { PAGE, CONTENT, PROVIDERS: providers, path }
}

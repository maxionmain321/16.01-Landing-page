import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import { FINDINGS as TRIED, CALLS, METHODOLOGY, PATH as TRIED_PATH, UPDATED as TRIED_UPDATED } from '@/content/research/what-agency-owners-tried-before'
import { FINDINGS as DISTRUST, PATH as DISTRUST_PATH, UPDATED as DISTRUST_UPDATED } from '@/content/research/why-agency-owners-distrust-appointment-setters'
import { CALL_FINDINGS, BENEFITS_METHODOLOGY, type CallFindingId } from '@/content/research/call-findings'
import { PATH as SHELF_PATH, UPDATED as SHELF_UPDATED, LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'
import { computeShelf } from '@/lib/ai-shelf'
import { CASE_STUDIES, CASE_STUDIES_PATH, AGGREGATE } from '@/content/case-studies'
import { dataPages as truckingDataPages } from '@/content/data/trucking'
import { dataPages as benefitsDataPages } from '@/content/data/employee-benefits'
import { dataPages as insurerDataPages } from '@/content/data/trucking-insurers'
import { dataPages as carrierDataPages } from '@/content/data/benefits-carriers'
import { dataPages as industryDataPages } from '@/content/data/benefits-industry'
import { benefitsCarriers, type BenefitsCarrier } from '@/lib/benefits-carriers-data'
import { benefitsIndustries, type BenefitsIndustry } from '@/lib/benefits-industry-data'
import { truckingInsurers, truckingGroups, groupPath, INSURER_STAT_LABELS, type TruckingInsurer } from '@/lib/trucking-insurers-data'
import { truckingStates, monthLabel, type TruckingState } from '@/lib/trucking-data'
import { benefitsStates, monthName, type BenefitsState } from '@/lib/benefits-data'
import { dataPages as licenseDataPages } from '@/content/data/contractor-licenses'
import { licenseStates, monthLabel as licenseMonthLabel, type LicenseState } from '@/lib/licenses-data'
import { dataPages as countsDataPages } from '@/content/data/business-counts'
import { businessCounts, type BusinessCount } from '@/lib/business-counts-data'

/**
 * /statistics, "Commercial insurance agency prospecting statistics" (MAX-738, 2026-12-13). Every unique number we already publish,
 * one row each: value, date, and a link to the page that publishes it. This page types no number: each value is read from the
 * same source its page renders (call findings constants, the AI shelf CSVs, the data JSON files, the case study files), and
 * test/statistics-hub.test.tsx proves the linked page carries it. A finding printed on two pages is listed once.
 *
 * Data families come from DATA_FAMILIES. A family shows up the moment its first JSON file exists (benefits has none yet, so it
 * shows nothing), and the test fails if a folder in content/data/ holds JSON with no entry here, so a new family cannot go live
 * without its rows. CC BY 4.0 is printed only for the AI shelf family, the one dataset already licensed that way.
 */

export const STATS_PATH = '/statistics'
export const STATS_PUBLISHED = '2026-12-13'
export const LICENSED_FAMILY = 'ai-shelf'
export const CITE_LINE = `To cite a number, name the page it links to, or this one: Maxionlabs (2026), Commercial insurance agency prospecting statistics, ${SITE_URL}${STATS_PATH}.`

export type Stat = { label: string; value: string; date: string; href: string; findingId?: string }
export type StatFamily = { id: string; heading: string; method: string; stats: Stat[]; license?: string }

/** The slice of a family's DataPage this page reads; every family's own DataPage type fits it. */
type FamilyPage = { path: string; headline: string[]; claims: { path: string; text: string; op?: string }[] }

/** A programmatic data family: hub page first, then one page per state JSON file, in the same order as states(). */
type DataFamily<S> = {
  id: string
  heading: string
  pages: () => FamilyPage[]
  states: () => S[]
  date: (s: S) => string
  hubLabel: (n: number) => string
  /** Paths to list per page; defaults to the page's headline. */
  paths?: (s: S) => string[]
  /** Label for one headline path on a state page. undefined = not listed (an unknown path is never guessed at). */
  label: (s: S, path: string) => string | undefined
  method: (states: S[]) => string
}

const trucking: DataFamily<TruckingState> = {
  id: 'trucking',
  heading: 'Trucking carriers and their insurers, by state',
  pages: truckingDataPages,
  states: truckingStates,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Active for-hire trucking carriers with operating authority, across the ${n} states covered`,
  label: (s, path) => {
    const mo = monthLabel(s.last_full_month)
    const name = s.state_name
    return {
      'metrics.active_carriers.value': `Active for-hire trucking carriers with operating authority, ${name}`,
      'metrics.new_carriers.last_full_month.count': `New carrier records added in ${mo}, ${name}`,
      'metrics.insurer_share.top.0.pct': `Share of active liability filings held by ${s.metrics.insurer_share.top[0]?.insurer}, ${name}`,
      'metrics.ended_filings.ended': `Liability filings that ended in ${mo}, ${name}`,
      'metrics.suspensions.carriers': `Carriers with an authority suspension notice taking effect in ${mo}, ${name}`,
    }[path]
  },
  method: (states) =>
    `FMCSA open data on data.transportation.gov (company census, operating authority, active insurance filings, filing history and suspension notices), pulled ${states[0].pulled_at.slice(0, 10)} and joined on USDOT number. State is the carrier's census address. Five headline numbers per state are listed here. Every number is in the CSV on each state page.`,
}

const benefits: DataFamily<BenefitsState> = {
  id: 'employee-benefits',
  heading: 'Employee benefits plans, by state',
  pages: benefitsDataPages,
  states: benefitsStates,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Health and welfare plans filing a Form 5500, across the ${n} states covered`,
  label: (s, path) => {
    const name = s.state_name
    const m = s.metrics
    return {
      'metrics.welfare_plans.value': `Health and welfare plans filing a Form 5500, ${name}, plan year ${s.plan_year}`,
      'metrics.renewal_months.peak_pct': `Share of plans whose plan year starts in ${monthName(m.renewal_months.peak_month)}, the peak month, ${name}`,
      'metrics.broker_compensation.share_reporting_pct': `Share of plans with a Schedule A that report broker commissions or fees, ${name}`,
      'metrics.broker_compensation.median_per_reporting_plan': `Median broker commissions and fees per reporting plan, ${name}`,
      'metrics.carriers.by_plans.0.plans': `Plans with ${m.carriers.by_plans[0]?.carrier} on the Schedule A, ${name}`,
    }[path]
  },
  method: (states) =>
    `Department of Labor Form 5500 bulk files (EFAST2), plan year ${states[0].plan_year}, pulled ${states[0].pulled_at.slice(0, 10)}. Five headline numbers per state are listed here. Every number is in the CSV on each state page.`,
}

/** Fable 5.2 (2026-12-14): five fields per insurer, each with a clear population; fleet mix and trend are skipped. Labels are the shared constant in lib/trucking-insurers-data.ts. */
const insurers: DataFamily<TruckingInsurer> = {
  id: 'trucking-insurers',
  heading: 'Trucking liability insurers, by insurer',
  // The insurance group pages sit between the hub and the insurer pages in dataPages(); this family lists per insurer, so they are left out and the pages stay aligned with the insurer files.
  pages: () => insurerDataPages().filter((p) => !truckingGroups().some((g) => groupPath(g.slug) === p.path)),
  states: truckingInsurers,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Active trucking carriers on the liability filings of the ${n} insurers covered`,
  paths: () => Object.keys(INSURER_STAT_LABELS),
  label: (s, path) => INSURER_STAT_LABELS[path]?.(s),
  method: (list) =>
    `FMCSA active insurance filings and filing history on data.transportation.gov, pulled ${list[0].pulled_at.slice(0, 10)}. Insurer names are grouped as on each insurer page. Every number is in the CSV on each insurer page.`,
}

/** Carrier pages: plans on a carrier's Schedule A and the shares read from the same headline paths the page tests pin. */
const benefitsCarriersFamily: DataFamily<BenefitsCarrier> = {
  id: 'benefits-carriers',
  heading: 'Employee benefits carriers, by carrier',
  pages: carrierDataPages,
  states: benefitsCarriers,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Employee benefits plans on the Schedule A of the ${n} carriers covered, counted once per carrier`,
  label: (s, path) => {
    const n = s.carrier_name.split(' (')[0]
    const m = s.metrics
    return {
      'metrics.plans.value': `Employee benefits plans with a ${n} contract on the Schedule A, plan year ${s.plan_year}`,
      'metrics.plans.persons': `Persons covered on ${n} contracts, counted once per contract`,
      'metrics.states.top.0.share_pct': `Share of ${n} plans in ${m.states.top[0]?.state_name}, its top state`,
      'metrics.renewal_months.peak_pct': `Share of ${n} plans whose plan year starts in ${monthName(m.renewal_months.peak_month)}`,
      'metrics.broker_compensation.share_reporting_pct': `Share of ${n} plans reporting broker commissions or fees on its contracts`,
      'metrics.broker_compensation.median_per_reporting_plan': `Median broker commissions and fees per reporting ${n} plan`,
    }[path]
  },
  method: (list) =>
    `Department of Labor Form 5500 and Schedule A bulk files (EFAST2), plan year ${list[0].plan_year}, pulled ${list[0].pulled_at.slice(0, 10)}. Carrier names are normalised and spellings of one carrier group merged. Six headline numbers per carrier are listed here. Every number is in the CSV on each carrier page.`,
}

const benefitsIndustryFamily: DataFamily<BenefitsIndustry> = {
  id: 'benefits-industry',
  heading: 'Employee benefits plans, by industry',
  pages: industryDataPages,
  states: benefitsIndustries,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Health and welfare plans filing a Form 5500, across the ${n} industry sectors covered`,
  label: (s, path) => {
    const n = s.sector_short.toLowerCase()
    const m = s.metrics
    return {
      'metrics.welfare_plans.value': `Health and welfare plans filing a Form 5500, ${n} sector, plan year ${s.plan_year}`,
      'metrics.renewal_months.peak_pct': `Share of ${n} plans whose plan year starts in ${monthName(m.renewal_months.peak_month)}`,
      'metrics.broker_compensation.share_reporting_pct': `Share of ${n} plans with a Schedule A that report broker commissions or fees`,
      'metrics.broker_compensation.median_per_reporting_plan': `Median broker commissions and fees per reporting plan, ${n}`,
      'metrics.carriers.by_plans.0.plans': `${n} plans with ${m.carriers.by_plans[0]?.carrier} on the Schedule A`,
      'metrics.states.top.0.share_pct': `Share of ${n} plans in ${m.states.top[0]?.state_name}, its top state`,
    }[path]
  },
  method: (list) =>
    `Department of Labor Form 5500 bulk files (EFAST2), plan year ${list[0].plan_year}, pulled ${list[0].pulled_at.slice(0, 10)}. Sector is the first two digits of the NAICS code the plan sponsor typed on the form. Six headline numbers per sector are listed here. Every number is in the CSV on each sector page.`,
}

/** Contractor licence pages: four headline numbers per state; the new-licence count is listed only for states whose board file has an issue date. */
const licenses: DataFamily<LicenseState> = {
  id: 'contractor-licenses',
  heading: 'Contractor licences, by state',
  pages: licenseDataPages,
  states: licenseStates,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Active contractor licence records on the public files of the ${n} states covered`,
  label: (s, path) => {
    const name = s.state_name
    const m = s.metrics
    return {
      'metrics.active.value': `Active ${s.board.noun} on the state board file, ${name}`,
      'metrics.expiring.total': `Active ${s.board.noun} expiring within ${m.expiring.window_days} days of the pull, ${name}`,
      'metrics.new.last_full_month.count': `${s.board.noun.charAt(0).toUpperCase()}${s.board.noun.slice(1)} issued in ${licenseMonthLabel(s.last_full_month)}, ${name}`,
      'metrics.places.top.0.count': `Active records in ${m.places.top[0]?.place}${m.places.kind === 'county' ? ' County' : ''}, the ${m.places.kind} with the most records, ${name}`,
      'metrics.active.classes.0.pct': `Share of active ${name} records in the most common class, ${m.active.classes[0]?.label}`,
    }[path]
  },
  method: (states) =>
    `Each state licensing board's own public file, pulled ${states[0].pulled_at.slice(0, 10)}. Boards license different trades and publish different fields, so counts are not comparable across states. Four headline numbers per state are listed here. Every number is in the CSV on each state page.`,
}

/** Business counts: five headline numbers per industry, each in the Census population it comes from. Payroll per employee is full-year payroll over employees at the March pay period. */
const businessCountsFamily: DataFamily<BusinessCount> = {
  id: 'business-counts',
  heading: 'Business counts, by industry',
  pages: countsDataPages,
  states: businessCounts,
  date: (s) => s.pulled_at.slice(0, 10),
  hubLabel: (n) => `Industries covered by Census County Business Patterns establishment counts: ${n}`,
  label: (s, path) => {
    const n = s.title.toLowerCase()
    return {
      'metrics.totals.establishments': `US establishments, ${n}, ${s.data_year}`,
      'metrics.totals.employees': `Employees at ${n} establishments, pay period including March 12, ${s.data_year}`,
      'metrics.totals.payroll_per_employee': `Annual payroll per employee, ${n}, ${s.data_year}`,
      'metrics.size.under_20.pct': `Share of ${n} establishments with fewer than 20 employees`,
      'metrics.size.band_20_99.establishments': `${s.title} establishments with 20 to 99 employees`,
    }[path]
  },
  method: (list) =>
    `Census County Business Patterns ${list[0].data_year}, the latest year Census has published, national bulk file, pulled ${list[0].pulled_at.slice(0, 10)}. An establishment is one location with paid employees. Employment and payroll are shown only where Census puts the noise under 2%. Five headline numbers per industry are listed here. Every number is in the CSV on each industry page.`,
}

/** Every programmatic data family. A new family under content/data/ adds one entry here (test/statistics-hub.test.tsx enforces it). */
export const DATA_FAMILIES: DataFamily<any>[] = [trucking, benefits, insurers, benefitsCarriersFamily, benefitsIndustryFamily, licenses, businessCountsFamily]
export const INSURER_FAMILY = insurers

export function dataFamily<S>(f: DataFamily<S>, states: S[] = f.states(), pages: FamilyPage[] = f.pages()): StatFamily | null {
  if (states.length === 0) return null
  const [hub, ...statePages] = pages
  const stats: Stat[] = []
  const total = hub.claims.find((c) => c.op === 'sum')
  if (total) stats.push({ label: f.hubLabel(states.length), value: total.text, date: f.date(states[0]), href: hub.path })
  statePages.forEach((p, i) => {
    for (const h of f.paths ? f.paths(states[i]) : p.headline) {
      const claim = p.claims.find((c) => c.path === h)
      const label = f.label(states[i], h)
      if (claim && label) stats.push({ label, value: claim.text, date: f.date(states[i]), href: p.path })
    }
  })
  return { id: f.id, heading: f.heading, method: f.method(states), stats }
}

/** What each tried-before finding counts, in that page's own terms. */
const TRIED_LABELS: Record<(typeof TRIED)[number]['id'], string> = {
  referrals: 'Calls where referrals or word of mouth bring in most of their new business',
  'paid-before': 'Calls where they had paid for or tried an outside source of new business that did not deliver',
  setters: 'Calls describing appointment setters whose meetings did not hold up',
  'not-warm': 'Calls describing leads sold as warm or exclusive that were not',
  'ads-agencies': 'Calls describing ads or a marketing agency that did not convert',
  'proof-first': 'Calls where they asked for proof before paying the full amount',
  'no-lock-in': 'Calls where they asked whether they would be locked into a long contract',
  'how-meeting': 'Calls where they asked how the meeting actually gets made',
  'peer-proof': 'Calls where they wanted to hear from an agency like theirs',
  shared: 'Calls where shared leads came up as a dealbreaker or as how they got burned',
  pitched: 'Calls where they said lead and marketing companies pitch them constantly',
}
const DISTRUST_LABELS: Partial<Record<(typeof DISTRUST)[number]['id'], string>> = {
  doubted: 'Calls where they said out loud they did not believe it would work',
}
/** The answer page that prints each call-data box finding (Fable 5.2's map, content/research/call-findings.tsx). */
const CALL_FINDING_PAGE: Record<CallFindingId, string> = {
  'q4-busy': '/win-commercial-accounts-before-renewal',
  'jan-1': '/win-commercial-accounts-before-renewal',
  'months-before': '/win-commercial-accounts-before-renewal',
  incumbent: '/win-commercial-accounts-before-renewal',
  referrals: '/why-insurance-agency-stopped-growing',
  'one-seller': '/why-insurance-agency-stopped-growing',
  'names-no-door': '/why-insurance-agency-stopped-growing',
  'outbound-stopped': '/why-insurance-agency-stopped-growing',
  'size-floor': '/commercial-insurance-appointment-glossary',
  'headcount-proxy': '/commercial-insurance-appointment-glossary',
  'decision-maker': '/commercial-insurance-appointment-glossary',
  'why-talking': '/commercial-insurance-appointment-glossary',
  'in-person': '/commercial-insurance-appointment-glossary',
  'roi-out-loud': '/cost-per-qualified-meeting-calculator',
  'money-personal': '/cost-per-qualified-meeting-calculator',
  'new-producers': '/new-commercial-producer-validation',
  'too-many': '/owner-top-producer-add-outbound',
  'benefits-size-floor': '/employee-benefits-prospecting-switch-brokers',
  'benefits-incumbent': '/employee-benefits-prospecting-switch-brokers',
}

function callFamily(): StatFamily {
  const stats: Stat[] = TRIED.map((f) => ({ label: TRIED_LABELS[f.id], value: `${f.calls} of ${CALLS}`, date: TRIED_UPDATED, href: TRIED_PATH, findingId: f.id }))
  for (const f of DISTRUST) {
    const label = DISTRUST_LABELS[f.id]
    // A finding the tried-before page already prints (same count, test-enforced) is listed once, from that page.
    if (label) stats.push({ label, value: `${f.calls} of ${CALLS}`, date: DISTRUST_UPDATED, href: DISTRUST_PATH, findingId: f.id })
  }
  for (const [id, f] of Object.entries(CALL_FINDINGS) as [CallFindingId, (typeof CALL_FINDINGS)[CallFindingId]][]) {
    if (TRIED.some((t) => t.id === id && t.calls === f.calls)) continue
    const text = f.text.replace(/\.$/, '')
    // ", all recorded in Q4, said ..." reads as "Calls, all recorded in Q4, where they said ...".
    const m = text.match(/^,\s*([^,]+),\s*(.*)$/)
    const label = `${m ? `Calls, ${m[1]}, where they ${m[2]}` : `Calls where they ${text}`}${f.of === 9 ? ' (benefits calls only)' : ''}`
    stats.push({ label, value: `${f.calls} of ${f.of}`, date: TRIED_UPDATED, href: CALL_FINDING_PAGE[id], findingId: id })
  }
  return {
    id: 'sales-calls',
    heading: 'What agency owners say on recorded sales calls',
    method: `${METHODOLOGY} Benefits-only counts use 9 calls: ${BENEFITS_METHODOLOGY.split('.')[0]}.`,
    stats,
  }
}

function shelfFamily(): StatFamily {
  const S = computeShelf()
  const per = S.tools.find((t) => t.tool === 'chatgpt-codex')?.perQuestion ?? 0
  const date = SHELF_UPDATED
  const stats: Stat[] = [
    { label: 'Buying questions an insurance agency owner asks, put to an AI answer tool', value: `${S.questions.length}`, date, href: SHELF_PATH },
    { label: `Answered runs counted, ${per} runs per question`, value: `${S.answeredRuns}`, date, href: SHELF_PATH },
    { label: 'Answered runs that named no company from the list', value: `${S.noCompanyRuns} of ${S.answeredRuns}`, date, href: SHELF_PATH },
    { label: 'Answered runs that named Maxionlabs', value: `${S.maxionlabs.runs} of ${S.answeredRuns}`, date, href: SHELF_PATH },
    // Fable 5.2 (2026-12-14): one rival row, the most-named company, read from the shelf ranking (never typed). No top-ten list here.
    ...(S.companies[0] ? [{ label: `Answered runs that named the most-named company, ${S.companies[0].company}`, value: `${S.companies[0].runs} of ${S.answeredRuns}`, date, href: SHELF_PATH }] : []),
    { label: 'URLs cited across the answered runs', value: `${S.citedUrls}`, date, href: SHELF_PATH },
  ]
  const when = S.firstRun === S.lastRun ? S.firstRun : `${S.firstRun} to ${S.lastRun}`
  return {
    id: LICENSED_FAMILY,
    heading: 'Which companies AI answer tools name for insurance agencies',
    method: `We put each buying question to an AI answer tool ${per} times and counted which companies each saved answer named and which URLs it cited. A snapshot of one tool, ${when}. Maxionlabs ran the study and is one of the companies that can be named. This data is licensed CC BY 4.0.`,
    stats,
    license: LICENSE_URL,
  }
}

function resultsFamily(): StatFamily {
  const stats: Stat[] = [
    { label: AGGREGATE.meetings.label, value: AGGREGATE.meetings.value, date: AGGREGATE.meetings.verified, href: CASE_STUDIES_PATH },
    { label: AGGREGATE.pipeline.label, value: AGGREGATE.pipeline.value, date: AGGREGATE.pipeline.verified, href: CASE_STUDIES_PATH },
  ]
  for (const c of CASE_STUDIES) {
    const who = c.client.naming === 'named' ? `${c.client.name}, ${c.industry.toLowerCase()}` : c.industry.toLowerCase()
    for (const r of c.results) {
      const l = r.label.replace(/^in /, '')
      stats.push({ label: `${l.charAt(0).toUpperCase()}${l.slice(1)}, ${who}`, value: r.value, date: c.updated, href: `${CASE_STUDIES_PATH}/${c.slug}` })
    }
  }
  return {
    id: 'client-results',
    heading: 'Results we counted for our clients',
    method:
      "Counted by us from each client's own records (their CRM, calendar or payment records) on the date shown. Each case study says what counted and who counted it. Pipeline value is meetings times each client's deal size, not revenue. These are clients in several industries, not only insurance.",
    stats,
  }
}

/** Families in page order: our calls, the AI study, every live data family, then client results. */
export function statFamilies(): StatFamily[] {
  const data = DATA_FAMILIES.map((f) => dataFamily(f)).filter((f): f is StatFamily => f !== null)
  return [callFamily(), shelfFamily(), ...data, resultsFamily()]
}

/** The newest date on any listed number: the page changes when one of its sources does. */
export const STATS_UPDATED = statFamilies()
  .flatMap((f) => f.stats.map((s) => s.date))
  .reduce((a, b) => (b > a ? b : a), STATS_PUBLISHED)

export const STATS_HUB: SitePage = {
  path: STATS_PATH,
  title: 'Commercial insurance agency prospecting statistics',
  description: 'Every number Maxionlabs publishes on prospecting for commercial insurance agencies, each with its date and a link to its source page.',
  kind: 'hub',
  changeFrequency: 'weekly',
  updated: STATS_UPDATED,
}

const LINK = 'text-accent hover:underline underline-offset-4'

export function buildStatsContent(families: StatFamily[] = statFamilies()): AnswerPageProps {
  const total = families.reduce((a, f) => a + f.stats.length, 0)
  const lede = `Every number we publish about prospecting for commercial insurance agencies, in one place. ${total} numbers, each with the date it was counted and a link to the page it comes from. It's our own data only: recorded sales calls, an AI answer study, public filing data we pulled and counted, and results for our clients.`

  const sections: AnswerPageProps['sections'] = families.map((f) => ({
    id: f.id,
    heading: f.heading,
    body: (
      <>
        <DataTable
          caption={`${f.heading}. One row per number, with the date it was counted and the page that publishes it.`}
          columns={['What was counted', 'Number', 'Date', 'Source page']}
          numeric={[1]}
          rows={f.stats.map((s) => [
            <span key="l" data-stat={f.id}>{s.label}</span>,
            <span key="v" data-stat-value>{s.value}</span>,
            s.date,
            <a key="a" href={s.href} className={LINK}>{s.href}</a>,
          ])}
        />
        <p data-method={f.id}>{f.method}</p>
      </>
    ),
  }))
  sections.push({
    id: 'cite',
    heading: 'How to cite these numbers',
    body: (
      <>
        <p data-testid="cite-line">{CITE_LINE}</p>
        <p>
          The date on each row is when that number was counted or pulled. Where a page publishes a CSV, the CSV has every number on it. Nothing on this page is new: if a number isn&apos;t on its source page, it isn&apos;t here either.
        </p>
      </>
    ),
  })

  const faq = [
    { q: 'Where do these statistics come from?', a: 'From four kinds of our own data: recorded sales calls with agency owners, an AI answer study, public filing data we pulled and counted, and results we counted for our clients. Each row links the page that publishes it.' },
    { q: 'Can I quote these numbers?', a: 'Yes. Name the page the row links to, or this page, with the date on the row. The AI shelf data is the one dataset under an open licence, and its own page says so.' },
    { q: 'How current is this page?', a: `It changes when a source page changes. The newest number listed is dated ${STATS_UPDATED}. Data families appear here as soon as their first state file is published.` },
  ]

  const sourceUrls = [...new Set(families.flatMap((f) => f.stats.map((s) => s.href)))]
  const sources: AnswerPageProps['sources'] = [
    { label: 'Maxionlabs research: what insurance agency owners tried before (25 recorded sales calls)', url: `${SITE_URL}${TRIED_PATH}` },
    { label: 'Maxionlabs research: the insurance agency AI shelf study', url: `${SITE_URL}${SHELF_PATH}` },
    { label: 'Maxionlabs case studies', url: `${SITE_URL}${CASE_STUDIES_PATH}` },
    { label: 'Creative Commons Attribution 4.0 International licence (AI shelf data)', url: LICENSE_URL, nofollow: true },
  ]

  const datasets = families.map((f) => ({
    '@type': 'Dataset',
    '@id': `${SITE_URL}${STATS_PATH}#${f.id}`,
    name: `${f.heading}, Maxionlabs`,
    description: f.method,
    url: `${SITE_URL}${STATS_PATH}#${f.id}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    isBasedOn: [...new Set(f.stats.map((s) => `${SITE_URL}${s.href}`))],
    isAccessibleForFree: true,
    ...(f.license ? { license: f.license } : {}),
  }))
  const itemList = {
    '@type': 'ItemList',
    name: 'Source pages for the numbers on this page',
    itemListElement: sourceUrls.map((href, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${href}` })),
  }

  return {
    eyebrow: 'Statistics',
    h1: 'Commercial insurance agency prospecting statistics',
    lede,
    sections,
    faq,
    faqHeading: 'Questions about these numbers',
    sources,
    published: STATS_PUBLISHED,
    updated: STATS_UPDATED,
    authorRole: 'founder',
    path: STATS_PATH,
    extraGraph: [...datasets, itemList],
    toc: true,
  }
}

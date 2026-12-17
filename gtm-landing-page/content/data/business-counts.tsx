import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import type { Claim, DataPage } from '@/content/data/trucking'
import { COUNTS_PATH, businessCounts, countsPath, countsCsvPath, type BusinessCount } from '@/lib/business-counts-data'
import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'

/**
 * /data/business-counts and /data/business-counts/<industry> (MAX-738). Every number is read from content/data/business-counts/<slug>.json
 * through the recorder below, so test/data-business-counts.test.tsx can prove each one equals the JSON. A cell Census does not publish
 * renders as "not published by Census", never 0. No Maxionlabs price, rate, term, client name or result appears on these pages.
 * With no JSON file there are no pages.
 */

const LINK = 'underline underline-offset-2'
export const HUB_PATH = COUNTS_PATH
const NOT_PUBLISHED = 'not published by Census'

const fi = (v: number) => v.toLocaleString('en-US')
const fp = (v: number) => `${v.toFixed(1)}%`
const f1 = (v: number) => v.toFixed(1)
const fd = (v: number) => `$${fi(v)}`
const fb = (v: number) => `$${(v / 1e9).toFixed(1)} billion`

/** Reads numbers out of a JSON document and records each one that reaches the page. */
function recorder(doc: unknown) {
  const claims: Claim[] = []
  const get = (p: string) => p.split('.').reduce<any>((o, k) => o?.[k], doc)
  const rec = (p: string, text: (v: number) => string) => {
    const v = get(p)
    if (typeof v !== 'number') throw new Error(`no number at ${p}`)
    const t = text(v)
    claims.push({ path: p, value: v, text: t })
    return t
  }
  return {
    claims,
    str: (p: string): string => String(get(p)),
    N: (p: string) => rec(p, fi),
    P: (p: string) => rec(p, fp),
    D: (p: string) => rec(p, fd),
    B: (p: string) => rec(p, fb),
    F: (p: string) => rec(p, f1),
    /** A cell that may be null: the number, or the plain words when Census did not publish it. */
    MAYBE: (p: string, text: (v: number) => string = fi) => (get(p) === null ? NOT_PUBLISHED : rec(p, text)),
    isNull: (p: string) => get(p) === null,
  }
}

const SOURCE_LINKS = [
  { label: 'Census County Business Patterns 2023, national file cbp23us (census.gov)', url: 'https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip' },
  { label: 'Census County Business Patterns 2023, state file cbp23st (census.gov)', url: 'https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23st.zip' },
  { label: 'Census County Business Patterns, about the data and noise flags (census.gov)', url: 'https://www.census.gov/programs-surveys/cbp/about.html' },
  { label: '2022 NAICS codes and titles (census.gov)', url: 'https://www.census.gov/naics/' },
]

const dateOf = (d: BusinessCount) => d.pulled_at.slice(0, 10)

/** The longest title that fits the 60 character cap, with the words the target query uses. */
function titleAndQuery(name: string, noun: string): { title: string; targetQuery: string } {
  for (const t of [`${name}: US business counts, employees, payroll`, `${name}: US business counts`, `${name} business counts`]) if (t.length <= 60) return { title: t, targetQuery: `${noun} business counts` }
  return { title: name.slice(0, 60), targetQuery: noun }
}

export function industryPage(d: BusinessCount): DataPage {
  const r = recorder(d)
  const { N, P, D, B, F, str, MAYBE } = r
  const name = d.title
  const noun = name.toLowerCase()
  const path = countsPath(d.slug)
  const yr = d.data_year
  const pulled = dateOf(d)
  const T = 'metrics.totals'
  const S = 'metrics.size'
  const G = 'metrics.states'
  const states = d.metrics.states.top
  const emp2099 = d.metrics.size.employment_20_99
  const srcLine = `Source: Census County Business Patterns ${yr}, pulled ${pulled}.`
  const derived = d.metrics.size.bands.some((b) => b.derived)

  const totalsText = `${name} (NAICS ${d.naics}) had ${N(`${T}.establishments`)} establishments in the US in ${yr}, the latest year Census has published. They employed ${N(`${T}.employees`)} people and paid ${B(`${T}.annual_payroll_usd`)} in annual payroll, ${D(`${T}.payroll_per_employee`)} per employee.`
  const sizeText = `${P(`${S}.under_20.pct`)} of ${noun} establishments have fewer than 20 employees. ${N(`${S}.band_20_99.establishments`)} (${P(`${S}.band_20_99.pct`)}) have 20 to 99, and ${N(`${S}.band_100_plus.establishments`)} (${P(`${S}.band_100_plus.pct`)}) have 100 or more.`
  const lede = `${totalsText} ${P(`${S}.under_20.pct`)} of the establishments have fewer than 20 employees.`

  const faq = [
    { q: `How many ${noun} businesses are there in the US?`, a: `${totalsText} A business with several locations counts once per location. ${srcLine}` },
    { q: `How many people do ${noun} businesses employ?`, a: `${N(`${T}.employees`)} people worked at ${noun} establishments in ${yr}, an average of ${F(`${T}.employees_per_establishment`)} per establishment. Employment is the pay period including March 12. ${srcLine}` },
    { q: `What is the average payroll per employee in ${noun}?`, a: `Annual payroll of ${B(`${T}.annual_payroll_usd`)} over ${N(`${T}.employees`)} employees is ${D(`${T}.payroll_per_employee`)} per employee. Payroll is before taxes and includes bonuses and, in most cases, the employer's share of benefits only where it is paid as wages. ${srcLine}` },
    { q: `What share of ${noun} businesses have fewer than 20 employees?`, a: `${sizeText} ${srcLine}` },
    { q: `Which state has the most ${noun} businesses?`, a: `${states[0].state_name} has the most, with ${N(`${G}.top.0.establishments`)} establishments, ${P(`${G}.top.0.share_pct`)} of the US total. The top 3 states hold ${P(`${G}.top3_pct`)}. ${srcLine}` },
    { q: `How many ${noun} businesses have 20 to 99 employees?`, a: `${N(`${S}.band_20_99.establishments`)} establishments, ${P(`${S}.band_20_99.pct`)} of the total. ${emp2099 ? `They employ ${N(`${S}.employment_20_99.employees`)} people, ${P(`${S}.employment_20_99.pct`)} of the industry's employees.` : 'Census does not publish the employment of this band for the industry.'} ${srcLine}` },
    { q: `Where does this ${noun} business count data come from?`, a: `Census County Business Patterns ${yr}, the latest year Census has published, from the national and state bulk files. Data pulled ${pulled}. Definitions are in the method section and every number is in the CSV download.` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'totals',
      heading: `How many ${noun} businesses are there and what do they pay?`,
      body: (
        <>
          <p>{totalsText}</p>
          <p>
            That is {F(`${T}.employees_per_establishment`)} employees per establishment, number {N('rank_by_establishments')} of {N('industries_ranked')} industries on this site by establishments. An establishment is one physical location, so a company with several locations counts once per location. {srcLine}
          </p>
        </>
      ),
    },
    {
      id: 'size',
      heading: `How big are ${noun} businesses?`,
      body: (
        <>
          <p>{sizeText}</p>
          <BarChart title={`${name} establishments by employee size class`} bars={d.metrics.size.bands.map((b, i) => ({ label: b.band, value: d.metrics.size.bands[i].establishments }))} />
          <DataTable
            caption={`${name} establishments by number of employees at the location. ${derived ? 'Census gives no figure for one class, so it is the establishments left over after the other classes. ' : ''}${srcLine}`}
            columns={['Employees at the location', 'Establishments', 'Share of establishments']}
            numeric={[1, 2]}
            rows={d.metrics.size.bands.map((b, i) => [b.band, N(`${S}.bands.${i}.establishments`), P(`${S}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'states',
      heading: `Which states have the most ${noun} businesses?`,
      body: (
        <>
          <p>
            {states[0].state_name} has {N(`${G}.top.0.establishments`)} establishments, {P(`${G}.top.0.share_pct`)} of the US total, and the top 3 states hold {P(`${G}.top3_pct`)}. {N(`${G}.states_with_establishments`)} states (DC counted as one) have at least one.
          </p>
          <BarChart title={`${name} establishments by state, top ${states.length}`} bars={states.map((s, i) => ({ label: s.state, value: d.metrics.states.top[i].establishments }))} />
          <DataTable
            caption={`Top ${states.length} states by ${noun} establishments. Employees and payroll per employee show "${NOT_PUBLISHED}" where Census flags the cell as too noisy to publish. ${srcLine}`}
            columns={['State', 'Establishments', 'Share of US', 'Employees', 'Payroll per employee']}
            numeric={[1, 2, 3, 4]}
            rows={states.map((s, i) => [
              s.state_name,
              N(`${G}.top.${i}.establishments`),
              P(`${G}.top.${i}.share_pct`),
              MAYBE(`${G}.top.${i}.employees`),
              MAYBE(`${G}.top.${i}.payroll_per_employee`, fd),
            ])}
          />
        </>
      ),
    },
    {
      id: 'agency',
      heading: `What this means for a commercial agency selling to ${noun}`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              The 20 to 99 employee band is {N(`${S}.band_20_99.establishments`)} establishments, {P(`${S}.band_20_99.pct`)} of the industry.
              {emp2099 ? ` It employs ${N(`${S}.employment_20_99.employees`)} people, ${P(`${S}.employment_20_99.pct`)} of the industry's employees.` : ''} That band is where a group benefits plan and a commercial package are both worth quoting, so it is the mid-market list.
            </li>
            <li>
              {P(`${S}.under_20.pct`)} of establishments, {N(`${S}.under_20.establishments`)} of them, have fewer than 20 employees. Many are too small for a group plan, so lead with the package, workers&apos; comp and the owner&apos;s own cover.
            </li>
            <li>
              Only {N(`${S}.band_100_plus.establishments`)} establishments ({P(`${S}.band_100_plus.pct`)}) have 100 or more employees. Each is a larger account, usually with a broker already in place.
            </li>
            <li>
              Annual payroll is {B(`${T}.annual_payroll_usd`)}, or {D(`${T}.payroll_per_employee`)} per employee. Payroll is the base workers&apos; comp premium is rated on, so this is the size of that base. The top 3 states hold {P(`${G}.top3_pct`)} of establishments, which is where a list covers the most accounts.
            </li>
          </ul>
          <p>{srcLine}</p>
          <p>
            Turning a list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For timing on accounts already written elsewhere, see{' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other industries are in the{' '}
            <a href={HUB_PATH} className={LINK}>business counts</a> hub.
          </p>
        </>
      ),
    },
    {
      id: 'method',
      heading: `How was this ${noun} data built?`,
      body: (
        <>
          <p>
            Every number comes from Census County Business Patterns {yr}, the latest year Census has published, pulled {pulled} UTC. Download them all as{' '}
            <a href={countsCsvPath(d.slug)} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset ids and pull time.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Industry: NAICS {d.naics}, {name}, with the title taken from the Census 2022 NAICS file. All legal forms of organization are included.</li>
            <li>Establishments, employees and annual payroll: the national file. Employees are those on the payroll in the pay period including March 12. Payroll is the full year, before taxes.</li>
            <li>Payroll per employee: annual payroll over employees, in whole dollars.</li>
            <li>Size classes: establishments by the number of employees at the location, from the national file. They add up to the total.</li>
            <li>States: the state file, the 50 states and DC, ranked by establishments.</li>
          </ul>
          <p>
            Caveats. Census adds noise to employment and payroll to protect privacy and flags each cell. A cell is shown only when Census puts the noise under 2%. Anything noisier, or withheld, reads &quot;{NOT_PUBLISHED}&quot; and is never shown as zero. Counts of establishments carry no noise. The data covers employer establishments only: it leaves out the self-employed, most government and crop farming. An establishment is a location, not a company, so a large company with many small locations raises the small-location counts.
          </p>
        </>
      ),
    },
  ]

  const { title, targetQuery } = titleAndQuery(name, noun)
  const descriptions = [
    `${fi(d.metrics.totals.establishments)} ${noun} establishments in the US: employees, payroll per employee, size classes and top states, Census ${yr} data.`,
    `${fi(d.metrics.totals.establishments)} ${noun} establishments: employees, payroll, size and top states, Census ${yr}.`,
  ]
  const description = descriptions.find((t) => t.length <= 160) ?? `${fi(d.metrics.totals.establishments)} establishments, Census ${yr}.`
  const PAGE: SitePage = { path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled, targetQuery }
  const dataset = {
    '@type': 'Dataset',
    name: `${name} establishments, employees, payroll and size classes, Census County Business Patterns ${yr}`,
    description: `Establishments, employees, annual payroll, establishments by employee size class and the top states for NAICS ${d.naics} ${name}, from Census County Business Patterns ${yr}, pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-14',
    dateModified: pulled,
    temporalCoverage: `${yr}`,
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['County Business Patterns', 'business counts', `NAICS ${d.naics}`, name],
    variableMeasured: ['establishments', 'employees', 'annual payroll', 'payroll per employee', 'establishments by employee size class', 'establishments by state'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${countsCsvPath(d.slug)}` }],
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: `Business counts, ${name}`,
    h1: `${name}: how many US businesses, employees and payroll`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${noun} business counts`,
    sources: SOURCE_LINKS,
    published: '2026-12-14',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Business counts by industry', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${T}.establishments`, `${T}.employees`, `${T}.payroll_per_employee`, `${S}.under_20.pct`, `${S}.band_20_99.establishments`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function hubPage(list: BusinessCount[]): DataPage {
  const first = list[0]
  const r = recorder({ list })
  const pulled = dateOf(first)
  const yr = first.data_year
  const lede = `Census County Business Patterns ${yr}, the latest year Census has published, for ${r.N('list.0.industries_ranked')} industries that commercial property and casualty and benefits agencies write: establishments, employees, payroll per employee and how many establishments sit in each employee size class. Pick an industry for its numbers, or download a CSV.`
  const rows = list.map((s, i) => {
    const b = `list.${i}.metrics`
    return [
      <a key={s.slug} href={countsPath(s.slug)} className={LINK}>{s.title}</a>,
      s.naics,
      r.N(`${b}.totals.establishments`),
      r.N(`${b}.totals.employees`),
      r.D(`${b}.totals.payroll_per_employee`),
      r.P(`${b}.size.under_20.pct`),
      r.P(`${b}.size.band_20_99.pct`),
    ]
  })
  const faq = [
    { q: 'Where does this business count data come from?', a: `Census County Business Patterns ${yr}, from the national and state bulk files on census.gov. Data pulled ${pulled}.` },
    { q: 'Which industries are covered?', a: 'Twenty industries that commercial property and casualty and benefits agencies write, from building trades and trucking to restaurants, real estate and healthcare offices. Each page names its NAICS code.' },
    { q: 'What is an establishment?', a: 'One physical location with paid employees. A company with several locations counts once per location, so these are location counts, not company counts.' },
    { q: 'Why do some cells say not published?', a: 'Census adds noise to employment and payroll and flags each cell. A cell is shown only when the noise is under 2%. Anything noisier is not published here, and never shown as zero.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each industry page links a CSV with every number on the page, its dataset ids and its pull time. The industry table below also has a CSV.' },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Business counts by industry: establishments, payroll',
    description: `US establishments, employees, payroll per employee and size classes for 20 industries commercial agencies write, Census ${yr}.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'business counts by industry',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Business counts by industry',
    h1: 'Business counts by industry: establishments, employees and payroll',
    lede,
    sections: [
      {
        id: 'industries',
        heading: 'Which industries have the most establishments?',
        body: (
          <>
            <DataTable
              caption={`US establishments, employees, payroll per employee, and the share of establishments with fewer than 20 employees and with 20 to 99. Source: Census County Business Patterns ${yr}, pulled ${pulled}.`}
              columns={['Industry', 'NAICS', 'Establishments', 'Employees', 'Payroll per employee', 'Under 20 employees', '20 to 99 employees']}
              numeric={[2, 3, 4, 5, 6]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/industries.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Industries are ranked by establishments. Definitions are on each industry page. If you write commercial accounts, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/commercial-insurance-leads" className={LINK}>whether commercial insurance leads are worth it</a>.
            </p>
          </>
        ),
      },
      {
        id: 'on-each-page',
        heading: 'What is on each industry page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>US establishments, employees, annual payroll and payroll per employee.</li>
            <li>Establishments by employee size class, with the share under 20, at 20 to 99 and at 100 or more.</li>
            <li>The top 10 states by establishments, with employees and payroll per employee where Census publishes them.</li>
            <li>What the numbers mean for a commercial agency, and a CSV of every number with dataset ids and pull time.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this business count data built?',
        body: (
          <p>
            All of it is Census County Business Patterns {yr}, the latest year Census has published, pulled {pulled} UTC from the national and state bulk files. Industry titles come from the Census 2022 NAICS file. An establishment is a location, not a company. Census adds noise to employment and payroll, and a cell is shown only when Census puts the noise under 2%. Each industry page lists its definitions and caveats.
          </p>
        ),
      },
    ],
    faq,
    sources: SOURCE_LINKS,
    published: '2026-12-14',
    updated: pulled,
    authorRole: 'founder',
    path: HUB_PATH,
    extraGraph: [
      {
        '@type': 'ItemList',
        itemListElement: list.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${s.title} business counts`, url: `${SITE_URL}${countsPath(s.slug)}` })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** Nothing with no industry file; otherwise the hub first, then one page per industry file in content/data/business-counts/, ranked. */
export function dataPages(): DataPage[] {
  const list = businessCounts()
  return list.length === 0 ? [] : [hubPage(list), ...list.map((d) => industryPage(d))]
}

import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import { BENEFITS_PATH, monthName, longDate } from '@/lib/benefits-data'
import { CARRIERS_PATH, benefitsCarriers, carrierPath, carrierCsvPath, type BenefitsCarrier } from '@/lib/benefits-carriers-data'
import { recorder, LINK, SOURCE_LINKS, dateOf, fi, type DataPage } from '@/content/data/employee-benefits'
import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'

/**
 * /data/benefits-carriers and /data/benefits-carriers/<carrier> (MAX-738, Max approved 2026-12-13). Every number is read from
 * content/data/benefits-carriers/<slug>.json through the recorder, so test/data-benefits-carriers.test.tsx can prove each one equals
 * the JSON. No Maxionlabs price, rate, term, client name or result appears, and no plan sponsor is named.
 */

export const HUB_PATH = CARRIERS_PATH

export function carrierPage(d: BenefitsCarrier): DataPage {
  const r = recorder(d)
  const { N, P, PA, D, PCT, str, has } = r
  const name = d.carrier_name
  const short = name.split(' (')[0]
  const path = carrierPath(d.carrier_slug)
  const pulled = dateOf(d)
  const through = longDate(d.data_through)
  const py = str('plan_year')
  const ppy = str('prior_plan_year')
  const PL = 'metrics.plans'
  const ST = 'metrics.states'
  const SB = 'metrics.size_bands'
  const RM = 'metrics.renewal_months'
  const BC = 'metrics.broker_compensation'
  const peak = monthName(d.metrics.renewal_months.peak_month)
  const topStates = d.metrics.states.top
  const srcLine = `Source: DOL Form 5500 data, plan year ${py}, pulled ${pulled}.`
  const medianKnown = d.metrics.broker_compensation.median_per_reporting_plan !== null
  const dir = (v: number | null) => (v === null ? '' : v < 0 ? 'down' : 'up')

  const plansText = `${short} is the insurer on the Schedule A of ${N(`${PL}.value`)} benefit plans for plan year ${py}, ${P(`${PL}.share_of_schedule_a_plans_pct`)} of the ${N(`${PL}.schedule_a_plans_us`)} with a Schedule A nationally. Its contracts cover ${N(`${PL}.persons`)} persons.`
  const brokerShort = medianKnown
    ? `${P(`${BC}.share_reporting_pct`)} of those plans report broker pay on its contracts, a median of ${D(`${BC}.median_per_reporting_plan`)} a plan.`
    : `${P(`${BC}.share_reporting_pct`)} of those plans report broker pay on its contracts.`
  const lede = `${plansText} ${topStates[0].state_name} holds ${P(`${ST}.top.0.share_pct`)} of its plans and ${P(`${RM}.peak_pct`)} start their plan year in ${peak}. ${brokerShort}`

  const yoyText = has(`${PL}.plans_yoy.change_pct`)
    ? `${short} was on ${N(`${PL}.plans_yoy.prior`)} plans for ${ppy} and ${N(`${PL}.plans_yoy.current`)} for ${py}, ${dir(d.metrics.plans.plans_yoy.change_pct)} ${PA(`${PL}.plans_yoy.change_pct`)}.${has(`${PL}.persons_yoy.change_pct`) ? ` Persons covered went from ${N(`${PL}.persons_yoy.prior`)} to ${N(`${PL}.persons_yoy.current`)}, ${dir(d.metrics.plans.persons_yoy.change_pct)} ${PA(`${PL}.persons_yoy.change_pct`)}.` : ''} Filings for a plan year keep arriving after the due date, so the later year is the less complete one and the change is a direction, not a precise rate.`
    : `${short} was on ${N(`${PL}.plans_yoy.current`)} plans for ${py}.`
  const stateSentence = `${short} insures plans sponsored in ${N(`${ST}.states_with_plans`)} states and DC. The ten states with the highest plan counts hold ${P(`${ST}.top_share_pct`)} of them, led by ${topStates.slice(0, 3).map((t, i) => `${t.state_name} (${N(`${ST}.top.${i}.plans`)} plans)`).join(', ')}.`
  const sizeSentence = `${PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of the plans ${short} insures have 100 to 499 participants and ${PCT([`${SB}.bands.4.count`, `${SB}.bands.5.count`], `${SB}.total`)} have 1,000 or more. The median plan has ${N(`${SB}.median_participants`)} participants at the start of the plan year.`
  const renewSentence = `${P(`${RM}.peak_pct`)} of the plans ${short} insures (${N(`${RM}.peak_count`)} of ${N(`${RM}.total`)}) start their plan year in ${peak}, the most common month. A plan year starts on its renewal date.`
  const brokerSentence = medianKnown
    ? `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} plans with a ${short} contract report broker commissions or fees on it above zero (${N(`${BC}.plans_reporting`)} plans). Reported commissions total ${D(`${BC}.total_commissions`)} and fees total ${D(`${BC}.total_fees`)}, ${D(`${BC}.total`)} together, with a median of ${D(`${BC}.median_per_reporting_plan`)} for a reporting plan.`
    : `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} plans with a ${short} contract report broker commissions or fees on it above zero.`

  const faq = [
    { q: `How many employer benefit plans does ${short} insure?`, a: `${plansText} ${srcLine}` },
    { q: `In which states does ${short} insure employer benefit plans?`, a: `${stateSentence} ${srcLine}` },
    { q: `How big are the employer plans ${short} insures?`, a: `${sizeSentence} ${srcLine}` },
    { q: `When do ${short} group benefit plans renew?`, a: `${renewSentence} ${srcLine}` },
    { q: `How much do brokers get paid on ${short} group benefit plans?`, a: `${brokerSentence} ${srcLine}` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'plans',
      heading: `How many employee benefits plans does ${short} insure?`,
      body: (
        <>
          <p>{plansText}</p>
          <p>{yoyText}</p>
          <p>
            That is about {N(`${PL}.persons_per_plan`)} persons covered per plan. {short} ranks number {N('rank_by_plans')} of {N('carriers_ranked')} Schedule A carrier names by plans. {srcLine}
          </p>
        </>
      ),
    },
    {
      id: 'states',
      heading: `Which states does ${short} insure employee benefits plans in?`,
      body: (
        <>
          <p>{stateSentence}</p>
          <DataTable
            caption={`Ten states with the highest plan counts on a ${short} Schedule A contract, plan year ${py}. State is the plan sponsor's mailing address (location address if blank). ${srcLine}`}
            columns={['Rank', 'State', 'Plans', 'Share of its plans']}
            numeric={[0, 2, 3]}
            rows={topStates.map((t, i) => [String(i + 1), t.state_name, N(`${ST}.top.${i}.plans`), P(`${ST}.top.${i}.share_pct`)])}
          />
        </>
      ),
    },
    {
      id: 'size',
      heading: `How big are the plans ${short} insures?`,
      body: (
        <>
          <p>{sizeSentence}</p>
          <DataTable
            caption={`Plans with a ${short} contract by participants at the start of the plan year, plan year ${py}. ${srcLine}`}
            columns={['Participants', 'Plans', 'Share of plans']}
            numeric={[1, 2]}
            rows={d.metrics.size_bands.bands.map((b, i) => [b.band, N(`${SB}.bands.${i}.count`), P(`${SB}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'renewals',
      heading: `When do the plans ${short} insures renew?`,
      body: (
        <>
          <p>{renewSentence}</p>
          <BarChart title={`Plans insured by ${short} by plan year start month, plan year ${py}`} bars={d.metrics.renewal_months.months.map((m) => ({ label: monthName(m.month).slice(0, 3), value: m.count }))} />
          <DataTable
            caption={`Plans with a ${short} contract by the month their plan year begins. ${srcLine}`}
            columns={['Plan year starts', 'Plans', 'Share of plans']}
            numeric={[1, 2]}
            rows={d.metrics.renewal_months.months.map((m, i) => [monthName(m.month), N(`${RM}.months.${i}.count`), P(`${RM}.months.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'broker',
      heading: `How much do brokers earn on ${short} plans?`,
      body: (
        <>
          <p>{brokerSentence}</p>
          <DataTable
            caption={`Broker commissions and fees reported on ${short} Schedule A contracts, plan year ${py}. Plans with a total above 25,000,000 dollars are treated as keying errors and left out of the dollar figures (${N(`${BC}.excluded_implausible_plans`)} for ${short}). ${srcLine}`}
            columns={['Measure', 'Value']}
            numeric={[1]}
            rows={[
              ['Plans with a contract from this carrier', N(`${BC}.plans_with_schedule_a`)],
              ['Plans reporting broker commissions or fees', N(`${BC}.plans_reporting`)],
              ['Share reporting', P(`${BC}.share_reporting_pct`)],
              ['Total commissions', D(`${BC}.total_commissions`)],
              ['Total fees', D(`${BC}.total_fees`)],
              ['Total commissions and fees', D(`${BC}.total`)],
              ...(medianKnown ? [['Median per reporting plan', D(`${BC}.median_per_reporting_plan`)]] : []),
              [`Total, plan year ${ppy}`, D(`${BC}.yoy_total.prior`)],
            ]}
          />
        </>
      ),
    },
    {
      id: 'agency',
      heading: `What this means for a benefits agency going after ${short} accounts`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              The incumbent is on record. {N(`${PL}.value`)} plans name {short} on a Schedule A, and {PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of them have 100 to 499 participants. Those are quotes you can build against.
            </li>
            <li>
              Timing is lumpy. {P(`${RM}.peak_pct`)} of these plans start their plan year in {peak}, so outreach to that group has to start well before it.
            </li>
            <li>
              The incumbent broker is already paid on these contracts: {P(`${BC}.share_reporting_pct`)} report commissions or fees{medianKnown ? <>, a median of {D(`${BC}.median_per_reporting_plan`)} a plan</> : null}. That is the revenue a switch moves. {srcLine}
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For benefits groups specifically, see{' '}
            <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>. Other carriers are in the{' '}
            <a href={HUB_PATH} className={LINK}>benefits carriers data</a> hub, and plans by state are in the{' '}
            <a href={BENEFITS_PATH} className={LINK}>employee benefits data by state</a> hub.
          </p>
        </>
      ),
    },
    {
      id: 'method',
      heading: `How was this ${short} data built?`,
      body: (
        <>
          <p>
            Every number comes from the Department of Labor Form 5500 and Schedule A bulk files for plan year {py}, with filings received through {through}, pulled {pulled} UTC. A plan counts for {short} when at least one of its Schedule A rows carries a matching carrier name. The name on the form is typed by the filer, so {d.merged_name_count > 1 ? <>{N('merged_name_count')} spellings were merged into this page (for example {d.merged_names.slice(0, 2).map((m) => m.name.toLowerCase()).join(' and ')}). Only spellings of the same legal entity or the same named group are merged.</> : <>this page uses the one spelling on file ({d.merged_names[0].name.toLowerCase()}).</>} Download it as{' '}
            <a href={carrierCsvPath(d.carrier_slug)} className={LINK} data-testid="csv-link">a CSV</a>. No plan sponsor is named.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Plans: Form 5500 welfare plans (welfare code, no pension code) with a plan year beginning in {py}, joined on the filing ID to Schedule A, exact duplicate rows dropped, each plan counted once. State is the sponsor mailing address, size is participants at the start of the plan year, renewal is the plan year start month.</li>
            <li>Persons covered: the sum over this carrier&apos;s contracts. A person on two contracts, such as medical and dental, counts twice. A row above ten times the plan&apos;s own participants is left out as a likely keying error ({N(`${PL}.persons_rows_excluded`)} rows for {short}).</li>
            <li>Broker pay: commissions plus fees on {short} rows only, summed per plan. A plan reports it when that sum is above zero. The median covers reporting plans only.</li>
          </ul>
          <p>
            Caveats. Form 5500 covers plans that must file, generally 100 or more participants, so most small employers are absent and this is not a market share. Schedule A exists only for insured arrangements. One carrier group can appear under different names by line of coverage. Plan years lag by about two years and late filings keep arriving. Broker amounts are what the filer entered.
          </p>
        </>
      ),
    },
  ]

  const TT: Record<string, string> = { 'united-of-omaha': 'United of Omaha Life', 'sun-life': 'Sun Life', 'reliance-standard-life': 'Reliance Standard Life', 'lincoln-national-life': 'Lincoln National Life', 'life-insurance-company-of-north-america': 'Life Insurance of North America', 'kaiser-foundation-health-plan': 'Kaiser Foundation Health Plan', 'hartford-life-and-accident': 'Hartford Life and Accident', 'eyemed-vision-care': 'EyeMed Vision Care', 'principal-life': 'Principal Life', 'standard-insurance-company': 'Standard Insurance' }
  const tn = TT[d.carrier_slug] ?? short
  const title = [`${tn} employee benefits plans, Form 5500`, `${tn} benefits plans, Form 5500`, `${tn} benefits plans`].find((t) => t.length <= 60)!
  const description = `${short} is on ${fi(d.metrics.plans.value)} employee benefits plans for ${py}: states, plan size, renewal months and broker pay, from DOL data.`

  const PAGE: SitePage = {
    path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${tn.toLowerCase()} benefits plans`,
  }
  const dataset = {
    '@type': 'Dataset',
    name: `${name}: employee benefits plans insured, states, plan size, renewal months and broker compensation, Form 5500 plan year ${py}`,
    description: `Plans insured by ${name} per Schedule A of Form 5500, by sponsor state, size, plan year start month and broker commissions and fees, from Department of Labor bulk files received through ${d.data_through} and pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-13',
    dateModified: pulled,
    temporalCoverage: `${py}-01-01/${py}-12-31`,
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['employee benefits', 'Form 5500', 'Schedule A', 'insurance carrier', 'group health insurance', 'broker commissions', short],
    variableMeasured: ['plans insured', 'persons covered', 'sponsor state', 'plan size by participants', 'plan year start month', 'broker commissions and fees'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${carrierCsvPath(d.carrier_slug)}` }],
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: `Benefits carrier data, ${short}`,
    h1: `${short} employee benefits plans: states, sizes, renewal months and broker pay`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${short} employee benefits data`,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Benefits carriers data', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${PL}.value`, `${PL}.persons`, `${ST}.top.0.share_pct`, `${RM}.peak_pct`, `${BC}.share_reporting_pct`, `${BC}.median_per_reporting_plan`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function carriersHubPage(list: BenefitsCarrier[]): DataPage {
  const first = list[0]
  const r = recorder({ carriers: list })
  const pulled = dateOf(first)
  const py = String(first.plan_year)
  const lede = `Department of Labor Form 5500 data for the ${r.N('carriers.length')} insurers ranked by the number of employee benefits plans they appear on for plan year ${py}: how many plans each insures, where, when those plans renew and how often a broker is paid on the contract. Pick a carrier, or download a CSV.`
  const rows = list.map((c, i) => {
    const b = `carriers.${i}.metrics`
    const med = c.metrics.broker_compensation.median_per_reporting_plan
    return [
      <a key={c.carrier_slug} href={carrierPath(c.carrier_slug)} className={LINK}>{c.carrier_name.split(' (')[0]}</a>,
      r.N(`${b}.plans.value`),
      r.N(`${b}.plans.persons`),
      `${c.metrics.states.top[0].state_name} (${r.P(`${b}.states.top.0.share_pct`)})`,
      r.P(`${b}.broker_compensation.share_reporting_pct`),
      med === null ? 'not reported' : r.D(`${b}.broker_compensation.median_per_reporting_plan`),
    ]
  })
  const faq = [
    { q: 'Where does this benefits carrier data come from?', a: `The US Department of Labor publishes Form 5500 and Schedule A filings as bulk files from EFAST2. This hub uses plan year ${py}, pulled ${pulled}.` },
    { q: 'Which insurance carriers are covered?', a: `The ${list.length} carrier names on the most plans with a Schedule A. Each carrier page lists its rank. Spellings of one legal entity or one named group are merged.` },
    { q: 'What is Schedule A in a Form 5500?', a: 'The schedule that lists insurance contracts: the carrier, the persons covered and the commissions and fees paid to brokers. It exists only for insured arrangements, so self-funded plans have none.' },
    { q: 'Is this the market share of each carrier?', a: 'No. Form 5500 covers plans that must file, generally 100 or more participants, so most small groups are absent, and one plan can have several carriers for medical, dental, life and vision.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each carrier page links a CSV with every number on the page, its dataset names, plan year and pull time. The carrier table below also has a CSV.' },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Benefits carriers by plans insured: Form 5500 data',
    description: `Insurers on the most employee benefits plans, plan year ${py}: states, plan size, renewal months and broker pay from Department of Labor Form 5500 data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'benefits carriers form 5500 data',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Benefits carrier data',
    h1: 'Benefits carriers by plans insured',
    lede,
    sections: [
      {
        id: 'carriers',
        heading: 'Which insurance carriers appear on employee benefits plans, and how many?',
        body: (
          <>
            <DataTable
              caption={`Insurers by number of plans with a Schedule A contract, plan year ${py}, with persons covered counted once per contract, the top state and its share of the carrier's plans, the share of those plans reporting broker commissions or fees on its contracts and the median they report. Source: DOL Form 5500 data, pulled ${pulled}.`}
              columns={['Carrier', 'Plans', 'Persons covered', 'Top state (share of its plans)', 'Plans reporting broker pay', 'Median broker pay per plan']}
              numeric={[1, 2, 4, 5]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/carriers.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Carriers are ranked by plans. Definitions are on each carrier page. For the same data by state, see{' '}
              <a href={BENEFITS_PATH} className={LINK}>employee benefits data by state</a>. If you write employee benefits, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>.
            </p>
          </>
        ),
      },
      {
        id: 'on-each-page',
        heading: 'What is on each carrier page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Plans insured and persons covered, with the change from the prior plan year.</li>
            <li>The ten states with the highest counts of the carrier&apos;s plans, with each state&apos;s share.</li>
            <li>The size mix of the plans and the median size.</li>
            <li>The month the plans renew.</li>
            <li>Broker commissions and fees reported on the carrier&apos;s contracts, the share of plans reporting them and the median.</li>
            <li>A CSV of every number, with dataset names, plan year and pull time on each row.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this carrier data built?',
        body: (
          <p>
            All of it is Department of Labor Form 5500 bulk data for plan year {py}, pulled {pulled} UTC, with Schedule A joined on the filing ID. A plan counts for a carrier when one of its Schedule A rows carries that carrier name, after merging spellings of one legal entity or named group. Form 5500 covers plans that must file, generally 100 or more participants, so most small employers are absent, and Schedule A exists only for insured arrangements. No plan sponsor is named: it is aggregate only. Each carrier page lists its definitions and caveats.
          </p>
        ),
      },
    ],
    faq,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path: HUB_PATH,
    extraGraph: [
      {
        '@type': 'ItemList',
        itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `${c.carrier_name} employee benefits data`, url: `${SITE_URL}${carrierPath(c.carrier_slug)}` })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** The hub first, then one page per carrier file in content/data/benefits-carriers/, ranked by plans. */
export function dataPages(): DataPage[] {
  const list = benefitsCarriers()
  if (list.length === 0) return []
  return [carriersHubPage(list), ...list.map(carrierPage)]
}

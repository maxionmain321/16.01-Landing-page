import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'
import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import liveFamilies from '@/content/data/live-families.json'
import {
  BENEFITS_PATH, benefitsStates, benefitsStatePath, benefitsCsvPath, monthName, longDate,
  type BenefitsState,
} from '@/lib/benefits-data'

/**
 * /data/employee-benefits and /data/employee-benefits/<state> (MAX-738, Max approved 2026-12-13). Every number is read from
 * content/data/employee-benefits/<st>.json through the recorder below, so test/data-employee-benefits.test.tsx can prove each
 * one equals the JSON. No Maxionlabs price, rate, term, client name or result appears on these pages, and no plan sponsor is named.
 */

export const LINK = 'underline underline-offset-2'
export const HUB_PATH = BENEFITS_PATH

/** A number shown on a page: where it came from in the JSON (path), or how it was derived from other paths. */
export type Claim = { path: string; value: number; text: string; op?: 'sum' | 'pct' | 'abs' | 'usd'; parts?: string[]; of?: string }

export const fi = (v: number) => v.toLocaleString('en-US')
export const fp = (v: number) => `${v.toFixed(1)}%`
export const fd = (v: number) => `$${fi(v)}`

/** Reads numbers out of a JSON document and records each one that reaches the page. */
export function recorder(doc: unknown) {
  const claims: Claim[] = []
  const get = (p: string) => p.split('.').reduce<any>((o, k) => o?.[k], doc)
  const num = (p: string): number => {
    const v = get(p)
    if (typeof v !== 'number') throw new Error(`no number at ${p}`)
    return v
  }
  return {
    claims,
    str: (p: string): string => String(get(p)),
    has: (p: string): boolean => typeof get(p) === 'number',
    N: (p: string) => { const v = num(p); const t = fi(v); claims.push({ path: p, value: v, text: t }); return t },
    P: (p: string) => { const v = num(p); const t = fp(v); claims.push({ path: p, value: v, text: t }); return t },
    /** Percent change shown without its sign: the sentence carries the direction ("down", "up"). */
    PA: (p: string) => { const v = Math.abs(num(p)); const t = fp(v); claims.push({ path: p, value: v, text: t, op: 'abs' }); return t },
    /** US dollars, whole dollars with thousands separators. */
    D: (p: string) => { const v = num(p); const t = fd(v); claims.push({ path: p, value: v, text: t, op: 'usd' }); return t },
    SUM: (parts: string[]) => { const v = parts.reduce((a, p) => a + num(p), 0); const t = fi(v); claims.push({ path: `sum:${parts.join('+')}`, value: v, text: t, op: 'sum', parts }); return t },
    PCT: (parts: string[], of: string) => {
      const v = Math.round((1000 * parts.reduce((a, p) => a + num(p), 0)) / num(of)) / 10
      const t = fp(v)
      claims.push({ path: `pct:${parts.join('+')}/${of}`, value: v, text: t, op: 'pct', parts, of })
      return t
    },
  }
}

export const SOURCE_LINKS = [
  { label: 'US Department of Labor, EBSA, Form 5500 datasets (main form and Schedule A, EFAST2 bulk files)', url: 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/public-disclosure/foia/form-5500-datasets' },
  { label: 'US Department of Labor, EBSA, Form 5500 series: who files and what the form reports', url: 'https://www.dol.gov/agencies/ebsa/employers-and-advisers/plan-administration-and-compliance/reporting-and-filing/form-5500' },
  { label: 'US Department of Labor, EBSA, Form 5500 datasets guide (field definitions)', url: 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/public-disclosure/foia/form-5500-datasets-guide' },
]

export type DataPage = { path: string; PAGE: SitePage; CONTENT: AnswerPageProps; claims: Claim[]; headline: string[] }

export const dateOf = (d: { pulled_at: string }) => d.pulled_at.slice(0, 10)

export function statePage(d: BenefitsState): DataPage {
  const r = recorder(d)
  const { N, P, PA, D, SUM, PCT, str, has } = r
  const name = d.state_name
  const path = benefitsStatePath(d.state)
  const pulled = dateOf(d)
  const through = longDate(d.data_through)
  const py = str('plan_year')
  const ppy = str('prior_plan_year')
  const W = 'metrics.welfare_plans'
  const SB = 'metrics.size_bands'
  const RM = 'metrics.renewal_months'
  const CA = 'metrics.carriers'
  const BC = 'metrics.broker_compensation'
  const peak = monthName(d.metrics.renewal_months.peak_month)
  const byPlans = d.metrics.carriers.by_plans
  const byPersons = d.metrics.carriers.by_persons
  const tN = Math.min(3, byPlans.length)
  const srcLine = `Source: DOL Form 5500 data, plan year ${py}, pulled ${pulled}.`
  const medianKnown = d.metrics.broker_compensation.median_per_reporting_plan !== null

  // Text pieces are built once so the lede, body and FAQ say the same thing with the same recorded numbers.
  const plansText = `${name} has ${N(`${W}.value`)} employee benefits plans (health and welfare) that filed a Form 5500 for plan year ${py}, number ${N('rank_by_welfare_plans')} of ${N('states_ranked')} sponsor states (DC included) and ${P(`${W}.share_of_us_pct`)} of the ${N(`${W}.us_total`)} filed in the country.`
  const brokerShort = medianKnown
    ? `Of the ${N(`${BC}.plans_with_schedule_a`)} insured plans, ${P(`${BC}.share_reporting_pct`)} report broker commissions or fees, a median of ${D(`${BC}.median_per_reporting_plan`)} a plan.`
    : `Of the ${N(`${BC}.plans_with_schedule_a`)} insured plans, ${P(`${BC}.share_reporting_pct`)} report broker commissions or fees.`
  const lede = `${plansText} ${P(`${RM}.peak_pct`)} start their plan year in ${peak}. ${brokerShort}`

  const yoyText = has(`${W}.yoy.change_pct`)
    ? `${name} plans filed for ${ppy}: ${N(`${W}.yoy.prior`)}. For ${py}: ${N(`${W}.yoy.current`)}, ${d.metrics.welfare_plans.yoy.change_pct! < 0 ? 'down' : 'up'} ${PA(`${W}.yoy.change_pct`)}. Filings for a plan year keep arriving after the due date, so the later year is the less complete one and the change is a direction, not a precise rate.`
    : `${name} plans filed for ${py}: ${N(`${W}.yoy.current`)}.`
  const sizeSentence = `${PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of ${name} plans have 100 to 499 participants and ${PCT([`${SB}.bands.4.count`, `${SB}.bands.5.count`], `${SB}.total`)} have 1,000 or more. The median plan has ${N(`${SB}.median_participants`)} participants at the start of the plan year.`
  const renewSentence = `${P(`${RM}.peak_pct`)} of ${name} plans (${N(`${RM}.peak_count`)} of ${N(`${RM}.total`)}) start their plan year in ${peak}, the largest month. A plan year starts on its renewal date.`
  const carrierSentence = `${N(`${CA}.plans_with_schedule_a`)} ${name} plans attach a Schedule A, which means at least one insured contract, with ${N(`${CA}.distinct_carriers`)} different carrier names. ${byPlans.slice(0, tN).map((t, i) => `${t.carrier} appears on ${N(`${CA}.by_plans.${i}.plans`)} plans`).join(', ')}.`
  const brokerSentence = medianKnown
    ? `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} ${name} plans with a Schedule A report broker commissions or fees above zero (${N(`${BC}.plans_reporting`)} plans). Reported commissions total ${D(`${BC}.total_commissions`)} and fees total ${D(`${BC}.total_fees`)}, ${D(`${BC}.total`)} together, with a median of ${D(`${BC}.median_per_reporting_plan`)} for a reporting plan.`
    : `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} ${name} plans with a Schedule A report broker commissions or fees above zero.`

  const faq = [
    { q: `How many employee benefit plans file a Form 5500 in ${name}?`, a: `${plansText} ${srcLine}` },
    { q: `Who are the biggest insurance carriers for employer benefit plans in ${name}?`, a: `${carrierSentence} ${srcLine}` },
    { q: `When do employer health plans renew in ${name}?`, a: `${renewSentence} ${srcLine}` },
    { q: `How much do employee benefits brokers get paid in ${name}?`, a: `${brokerSentence} ${srcLine}` },
    { q: `How big are employer benefit plans in ${name}?`, a: `${sizeSentence} ${srcLine}` },
    { q: `Does Form 5500 cover every employer in ${name}?`, a: `No. A health or welfare plan generally files with 100 or more participants at the start of the plan year, plus some smaller funded plans. Many small, fully insured group plans do not file. ${srcLine}` },
    { q: `Where does this ${name} Form 5500 data come from?`, a: `The US Department of Labor bulk files of Form 5500 and Schedule A filings. This page uses plan year ${py}, received through ${through}, pulled ${pulled}.` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'plans',
      heading: `How many employee benefits plans file in ${name}?`,
      body: (
        <>
          <p>{plansText}</p>
          <p>{yoyText}</p>
          <p>
            {N(`${W}.health_plans`)} of them list health (other than dental or vision) among their benefits. {srcLine}
          </p>
        </>
      ),
    },
    {
      id: 'size',
      heading: `How big are employee benefits plans in ${name}?`,
      body: (
        <>
          <p>{sizeSentence}</p>
          <DataTable
            caption={`${name} health and welfare plans by participants at the start of the plan year, plan year ${py}. ${srcLine}`}
            columns={['Participants', 'Plans', 'Share of plans']}
            numeric={[1, 2]}
            rows={d.metrics.size_bands.bands.map((b, i) => [b.band, N(`${SB}.bands.${i}.count`), P(`${SB}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'renewals',
      heading: `When do employee benefits plans renew in ${name}?`,
      body: (
        <>
          <p>{renewSentence}</p>
          <BarChart title={`${name} employee benefits plans by plan year start month, plan year ${py}`} bars={d.metrics.renewal_months.months.map((m) => ({ label: monthName(m.month).slice(0, 3), value: m.count }))} />
          <DataTable
            caption={`${name} plans by the month their plan year begins. ${srcLine}`}
            columns={['Plan year starts', 'Plans', 'Share of plans']}
            numeric={[1, 2]}
            rows={d.metrics.renewal_months.months.map((m, i) => [monthName(m.month), N(`${RM}.months.${i}.count`), P(`${RM}.months.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'carriers',
      heading: `Which insurance carriers cover employee benefits plans in ${name}?`,
      body: (
        <>
          <p>{carrierSentence}</p>
          <DataTable
            caption={`Top ${byPlans.length} carriers by number of ${name} plans with a Schedule A contract. Persons covered are summed over those contracts. Carrier names starting UnitedHealth, Aetna, Cigna, MetLife, Unum, Prudential or Anthem are each merged into one line. ${srcLine}`}
            columns={['Rank', 'Carrier on Schedule A', 'Plans', 'Persons covered']}
            numeric={[0, 2, 3]}
            rows={byPlans.map((t, i) => [String(i + 1), t.carrier, N(`${CA}.by_plans.${i}.plans`), N(`${CA}.by_plans.${i}.persons`)])}
          />
          <DataTable
            caption={`Top ${byPersons.length} carriers by persons covered, ${name}. Life, disability and dental carriers rank high here because one contract can cover a whole workforce. ${srcLine}`}
            columns={['Rank', 'Carrier on Schedule A', 'Persons covered', 'Plans']}
            numeric={[0, 2, 3]}
            rows={byPersons.map((t, i) => [String(i + 1), t.carrier, N(`${CA}.by_persons.${i}.persons`), N(`${CA}.by_persons.${i}.plans`)])}
          />
        </>
      ),
    },
    {
      id: 'broker',
      heading: `How much do ${name} employee benefits plans pay brokers?`,
      body: (
        <>
          <p>{brokerSentence}</p>
          <DataTable
            caption={`Broker commissions and fees reported on Schedule A, ${name} plans, plan year ${py}. Plans with a total above 25,000,000 dollars are treated as keying errors and left out of the dollar figures (${N(`${BC}.excluded_implausible_plans`)} in ${name}). ${srcLine}`}
            columns={['Measure', 'Value']}
            numeric={[1]}
            rows={[
              ['Plans with a Schedule A', N(`${BC}.plans_with_schedule_a`)],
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
      heading: `What this means for a benefits agency in ${name}`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              The pool is {N(`${W}.value`)} plans that file, and {PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of them have 100 to 499 participants. Each has a renewal date on public record.
            </li>
            <li>
              Renewal timing is lumpy. {P(`${RM}.peak_pct`)} of plans start their plan year in {peak}, so the work to reach those employers lands in the same few weeks and has to start well before them.
            </li>
            <li>
              The incumbent carriers are visible. {byPlans.slice(0, tN).map((t, i) => `${t.carrier} (${N(`${CA}.by_plans.${i}.plans`)} plans)`).join(', ')} lead by plan count. Those are the contracts you quote against. Source: the carrier table above.
            </li>
            <li>
              The incumbent broker is already paid. {P(`${BC}.share_reporting_pct`)} of insured plans report broker commissions or fees{medianKnown ? <>, a median of {D(`${BC}.median_per_reporting_plan`)} a plan</> : null}. That is the revenue a switch moves.
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For benefits groups specifically, see{' '}
            <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>, and for timing, {' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other states are in the{' '}
            <a href={HUB_PATH} className={LINK}>employee benefits data by state</a> hub.
          </p>
        </>
      ),
    },
    {
      id: 'method',
      heading: `How was this ${name} data built?`,
      body: (
        <>
          <p>
            Every number comes from the Department of Labor Form 5500 bulk files for plan year {py}, with filings received through {through}, pulled {pulled} UTC. The numbers describe plans whose sponsor mailing address (location address if that is blank) is in {name}. Download them all as{' '}
            <a href={benefitsCsvPath(d.state)} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset names, plan year and pull time. No plan sponsor is named: it is aggregate only.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Plans filing: Form 5500 rows with a welfare benefit code and no pension benefit code, whose plan year begins in {py}. Combined pension and welfare filings and late filings for earlier years are left out.</li>
            <li>Size: participants at the start of the plan year. Renewal month: the month the plan year begins.</li>
            <li>Carriers: Schedule A rows joined on the filing ID, exact duplicates dropped. A plan counts once per carrier. Persons covered is summed over contracts, and a row above ten times the plan&apos;s own participants is left out as a likely keying error.</li>
            <li>Broker pay: Schedule A commissions plus fees, summed per plan. A plan reports broker pay when that sum is above zero. The median covers reporting plans only.</li>
            <li>Change from {ppy}: the same definitions on the prior year file, same snapshot.</li>
          </ul>
          <p>
            Caveats. Form 5500 covers plans that must file, generally health and welfare plans with 100 or more participants plus some smaller funded plans, so most small employers are absent. Schedule A exists only for insured arrangements: self-funded plans show no carrier and no broker pay. Union and multiple-employer plans are not filtered out. Plan years lag by about two years, and late filings keep arriving. Broker amounts are what the filer entered.
          </p>
        </>
      ),
    },
  ]

  const title = `${name} employee benefits plans, carriers, Form 5500`
  const description = `${fi(d.metrics.welfare_plans.value)} ${name} employee benefits plans filed a Form 5500 for ${py}: size, renewal months, carriers and broker pay. DOL data.`

  const PAGE: SitePage = {
    path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${name.toLowerCase()} employee benefits plans`,
  }
  const dataset = {
    '@type': 'Dataset',
    name: `${name} employee benefits plans, insurance carriers and broker compensation, Form 5500 plan year ${py}`,
    description: `Health and welfare plans filing a Form 5500 in ${name}, by size, plan year start month, Schedule A insurance carriers and broker commissions and fees, from Department of Labor bulk files received through ${d.data_through} and pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-13',
    dateModified: pulled,
    temporalCoverage: `${py}-01-01/${py}-12-31`,
    spatialCoverage: { '@type': 'Place', name: `${name}, United States` },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['employee benefits', 'Form 5500', 'Schedule A', 'group health insurance', 'broker commissions', name],
    variableMeasured: ['health and welfare plans filing', 'plan size by participants', 'plan year start month', 'insurance carriers on Schedule A', 'broker commissions and fees'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${benefitsCsvPath(d.state)}` }],
  }

  const CONTENT: AnswerPageProps = {
    eyebrow: `Employee benefits data, ${name}`,
    h1: `Employee benefits plans in ${name}: sizes, renewal months, carriers and broker pay`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${name} employee benefits data`,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Employee benefits data by state', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${W}.value`, `${RM}.peak_pct`, `${BC}.share_reporting_pct`, `${BC}.median_per_reporting_plan`, `${CA}.by_plans.0.plans`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function hubPage(states: BenefitsState[]): DataPage {
  const first = states[0]
  const r = recorder({ states })
  const pulled = dateOf(first)
  const py = String(first.plan_year)
  const total = r.SUM(states.map((_, i) => `states.${i}.metrics.welfare_plans.value`))
  const lede = `Department of Labor Form 5500 data for the ${r.N('states.length')} states with the most health and welfare plans filing: ${total} plans for plan year ${py}, when their plans renew, which carriers sit on their insured contracts and how often a broker is paid on them. Pick a state, or download a CSV.`
  const rows = states.map((s, i) => {
    const b = `states.${i}.metrics`
    const med = s.metrics.broker_compensation.median_per_reporting_plan
    return [
      <a key={s.state} href={benefitsStatePath(s.state)} className={LINK}>{s.state_name}</a>,
      r.N(`${b}.welfare_plans.value`),
      `${monthName(s.metrics.renewal_months.peak_month)} (${r.P(`${b}.renewal_months.peak_pct`)})`,
      r.P(`${b}.broker_compensation.share_reporting_pct`),
      med === null ? 'not reported' : r.D(`${b}.broker_compensation.median_per_reporting_plan`),
      `${r.str(`${b}.carriers.by_plans.0.carrier`)} (${r.N(`${b}.carriers.by_plans.0.plans`)})`,
    ]
  })
  const faq = [
    { q: 'Where does this employee benefits data come from?', a: `The US Department of Labor publishes Form 5500 and Schedule A filings as bulk files from EFAST2. This hub uses plan year ${py}, pulled ${pulled}.` },
    { q: 'Which states are covered?', a: 'The states with the most health and welfare plans filing. Each state page lists its own rank. More states are added from the same pull.' },
    { q: 'Which plans file a Form 5500?', a: 'Generally health and welfare plans with 100 or more participants at the start of the plan year, plus some smaller funded plans. Many small, fully insured group plans do not file.' },
    { q: 'What is Schedule A in a Form 5500?', a: 'The schedule that lists insurance contracts: the carrier, the persons covered and the commissions and fees paid to brokers. It exists only for insured arrangements, so self-funded plans have none.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each state page links a CSV with every number on the page, its dataset names, plan year and pull time. The state table below also has a CSV.' },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Employee benefits plan data by state: carriers, renewals',
    description: `Health and welfare plans filing a Form 5500 by state, plan year ${py}: renewal months, Schedule A carriers and broker pay, from Department of Labor data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'employee benefits plan data by state',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Employee benefits data',
    h1: 'Employee benefits plan data by state',
    lede,
    sections: [
      {
        id: 'states',
        heading: 'Which states have the most employee benefits plans and who insures them?',
        body: (
          <>
            <DataTable
              caption={`Health and welfare plans filing a Form 5500, plan year ${py}, with the month most plan years start, the share of insured plans reporting broker commissions or fees, the median reported by those plans, and the carrier on the most plans. Source: DOL Form 5500 data, pulled ${pulled}.`}
              columns={['State', 'Plans filing', 'Most common plan year start', 'Insured plans reporting broker pay', 'Median broker pay per plan', 'Carrier on the most plans (plans)']}
              numeric={[1, 3, 4]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/states.csv`} className={LINK} data-testid="csv-link">a CSV</a>. States are ranked by plans filing. Definitions are on each state page. If you write employee benefits, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>.
            </p>
            {liveFamilies['benefits-carriers'] > 0 || liveFamilies['benefits-industry'] > 0 ? (
              <p>
                The same Form 5500 data, cut other ways:{' '}
                {liveFamilies['benefits-carriers'] > 0 ? <a href="/data/benefits-carriers" className={LINK}>benefits carriers by plans insured</a> : null}
                {liveFamilies['benefits-carriers'] > 0 && liveFamilies['benefits-industry'] > 0 ? ' and ' : null}
                {liveFamilies['benefits-industry'] > 0 ? <a href="/data/employee-benefits/industry" className={LINK}>employee benefits plans by industry</a> : null}.
              </p>
            ) : null}
          </>
        ),
      },
      {
        id: 'on-each-page',
        heading: 'What is on each state page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Health and welfare plans filing, with the change from the prior plan year.</li>
            <li>Plans by size band of participants and the median size.</li>
            <li>Plans by the month their plan year starts, which is their renewal timing.</li>
            <li>The top 10 carriers by plans and by persons covered, from Schedule A.</li>
            <li>Broker commissions and fees reported, the share of plans reporting them and the median.</li>
            <li>A CSV of every number, with dataset names, plan year and pull time on each row.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this employee benefits data built?',
        body: (
          <p>
            All of it is Department of Labor Form 5500 bulk data for plan year {py}, pulled {pulled} UTC, with Schedule A joined on the filing ID. State is the plan sponsor&apos;s mailing address. Form 5500 covers plans that must file, generally 100 or more participants, so most small employers are absent, and Schedule A exists only for insured arrangements. No plan sponsor is named: it is aggregate only. Each state page lists its definitions and caveats.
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
        itemListElement: states.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${s.state_name} employee benefits data`, url: `${SITE_URL}${benefitsStatePath(s.state)}` })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** The hub first, then one page per state file in content/data/employee-benefits/, ranked by plans filing. */
export function dataPages(): DataPage[] {
  const states = benefitsStates()
  if (states.length === 0) return []
  return [hubPage(states), ...states.map(statePage)]
}

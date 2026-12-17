import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import { BENEFITS_PATH, monthName, longDate } from '@/lib/benefits-data'
import { INDUSTRY_PATH, benefitsIndustries, industryPath, industryCsvPath, type BenefitsIndustry } from '@/lib/benefits-industry-data'
import { recorder, LINK, SOURCE_LINKS, dateOf, fi, type DataPage } from '@/content/data/employee-benefits'
import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'

/**
 * /data/employee-benefits/industry and /data/employee-benefits/industry/<sector> (MAX-738, Max approved 2026-12-13). Every number is read
 * from content/data/benefits-industry/<slug>.json through the recorder, so test/data-benefits-industry.test.tsx can prove each one equals
 * the JSON. No Maxionlabs price, rate, term, client name or result appears, and no plan sponsor is named.
 */

export const HUB_PATH = INDUSTRY_PATH

export function industryPage(d: BenefitsIndustry): DataPage {
  const r = recorder(d)
  const { N, P, PA, D, PCT, str, has } = r
  const name = d.sector_name
  const path = industryPath(d.sector_slug)
  const pulled = dateOf(d)
  const through = longDate(d.data_through)
  const py = str('plan_year')
  const ppy = str('prior_plan_year')
  const W = 'metrics.welfare_plans'
  const ST = 'metrics.states'
  const SB = 'metrics.size_bands'
  const RM = 'metrics.renewal_months'
  const CA = 'metrics.carriers'
  const BC = 'metrics.broker_compensation'
  const peak = monthName(d.metrics.renewal_months.peak_month)
  const topStates = d.metrics.states.top
  const byPlans = d.metrics.carriers.by_plans
  const tN = Math.min(3, byPlans.length)
  const srcLine = `Source: DOL Form 5500 data, plan year ${py}, pulled ${pulled}.`
  const medianKnown = d.metrics.broker_compensation.median_per_reporting_plan !== null
  const lower = name.charAt(0).toLowerCase() + name.slice(1)
  const sl = d.sector_short.charAt(0).toLowerCase() + d.sector_short.slice(1)

  const plansText = `${N(`${W}.value`)} employee benefits plans (health and welfare) sponsored in the ${lower} sector filed a Form 5500 for plan year ${py}, number ${N('rank_by_welfare_plans')} of ${N('sectors_ranked')} industry sectors and ${P(`${W}.share_of_classified_pct`)} of the ${N(`${W}.classified_total`)} plans with an industry code.`
  const brokerShort = medianKnown
    ? `Of the ${N(`${BC}.plans_with_schedule_a`)} insured plans, ${P(`${BC}.share_reporting_pct`)} report broker commissions or fees, a median of ${D(`${BC}.median_per_reporting_plan`)} a plan.`
    : `Of the ${N(`${BC}.plans_with_schedule_a`)} insured plans, ${P(`${BC}.share_reporting_pct`)} report broker commissions or fees.`
  const lede = `${N(`${W}.value`)} ${sl} employee benefits plans filed a Form 5500 for plan year ${py}, ${P(`${W}.share_of_classified_pct`)} of the ${N(`${W}.classified_total`)} plans with an industry code and number ${N('rank_by_welfare_plans')} of ${N('sectors_ranked')} sectors. ${P(`${RM}.peak_pct`)} start their plan year in ${peak}. ${brokerShort}`

  const yoyText = has(`${W}.yoy.change_pct`)
    ? `Plans in this sector filed for ${ppy}: ${N(`${W}.yoy.prior`)}. For ${py}: ${N(`${W}.yoy.current`)}, ${d.metrics.welfare_plans.yoy.change_pct! < 0 ? 'down' : 'up'} ${PA(`${W}.yoy.change_pct`)}. Filings for a plan year keep arriving after the due date, so the later year is the less complete one and the change is a direction, not a precise rate.`
    : `Plans in this sector filed for ${py}: ${N(`${W}.yoy.current`)}.`
  const stateSentence = `Sponsors in this sector are spread over ${N(`${ST}.states_with_plans`)} states and DC. The ten states with the highest plan counts hold ${P(`${ST}.top_share_pct`)} of the plans, led by ${topStates.slice(0, 3).map((t, i) => `${t.state_name} (${N(`${ST}.top.${i}.plans`)} plans)`).join(', ')}.`
  const sizeSentence = `${PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of these plans have 100 to 499 participants and ${PCT([`${SB}.bands.4.count`, `${SB}.bands.5.count`], `${SB}.total`)} have 1,000 or more. The median plan has ${N(`${SB}.median_participants`)} participants at the start of the plan year.`
  const renewSentence = `${P(`${RM}.peak_pct`)} of the plans (${N(`${RM}.peak_count`)} of ${N(`${RM}.total`)}) start their plan year in ${peak}, the most common month. A plan year starts on its renewal date.`
  const carrierSentence = `${N(`${CA}.plans_with_schedule_a`)} plans in this sector attach a Schedule A, which means at least one insured contract, with ${N(`${CA}.distinct_carriers`)} different carrier names. ${byPlans.slice(0, tN).map((t, i) => `${t.carrier} appears on ${N(`${CA}.by_plans.${i}.plans`)} plans`).join(', ')}.`
  const brokerSentence = medianKnown
    ? `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} plans with a Schedule A report broker commissions or fees above zero (${N(`${BC}.plans_reporting`)} plans). Reported commissions total ${D(`${BC}.total_commissions`)} and fees total ${D(`${BC}.total_fees`)}, ${D(`${BC}.total`)} together, with a median of ${D(`${BC}.median_per_reporting_plan`)} for a reporting plan.`
    : `${P(`${BC}.share_reporting_pct`)} of the ${N(`${BC}.plans_with_schedule_a`)} plans with a Schedule A report broker commissions or fees above zero.`

  const faq = [
    { q: `How many employee benefit plans do ${lower} employers have?`, a: `${plansText} ${srcLine}` },
    { q: `Which insurance carriers cover ${lower} employee benefit plans?`, a: `${carrierSentence} ${srcLine}` },
    { q: `When do ${lower} employer health plans renew?`, a: `${renewSentence} ${srcLine}` },
    { q: `How much do benefits brokers get paid on ${lower} plans?`, a: `${brokerSentence} ${srcLine}` },
    { q: `In which states are ${lower} benefit plans based?`, a: `${stateSentence} ${srcLine}` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'plans',
      heading: `How many employee benefits plans do ${lower} employers have?`,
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
      heading: `How big are ${lower} employee benefits plans?`,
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
      heading: `When do ${lower} employee benefits plans renew?`,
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
      heading: `Which insurance carriers cover ${lower} employee benefits plans?`,
      body: (
        <>
          <p>{carrierSentence}</p>
          <DataTable
            caption={`Ten carriers by number of ${lower} plans with a Schedule A contract. Persons covered are summed over those contracts. Spellings of one carrier group are merged. ${srcLine}`}
            columns={['Rank', 'Carrier on Schedule A', 'Plans', 'Persons covered']}
            numeric={[0, 2, 3]}
            rows={byPlans.map((t, i) => [String(i + 1), t.carrier, N(`${CA}.by_plans.${i}.plans`), N(`${CA}.by_plans.${i}.persons`)])}
          />
        </>
      ),
    },
    {
      id: 'states',
      heading: `Which states are ${lower} employee benefits plans based in?`,
      body: (
        <>
          <p>{stateSentence}</p>
          <DataTable
            caption={`Ten states with the highest counts of ${lower} welfare plans, plan year ${py}. State is the plan sponsor's mailing address (location address if blank). ${srcLine}`}
            columns={['Rank', 'State', 'Plans', 'Share of sector plans']}
            numeric={[0, 2, 3]}
            rows={topStates.map((t, i) => [String(i + 1), t.state_name, N(`${ST}.top.${i}.plans`), P(`${ST}.top.${i}.share_pct`)])}
          />
        </>
      ),
    },
    {
      id: 'broker',
      heading: `How much do ${lower} employee benefits plans pay brokers?`,
      body: (
        <>
          <p>{brokerSentence}</p>
          <DataTable
            caption={`Broker commissions and fees reported on Schedule A, ${lower} plans, plan year ${py}. Plans with a total above 25,000,000 dollars are treated as keying errors and left out of the dollar figures (${N(`${BC}.excluded_implausible_plans`)} in this sector). ${srcLine}`}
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
      heading: `What this means for a benefits agency selling to ${lower} employers`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              The pool is {N(`${W}.value`)} plans that file, and {PCT([`${SB}.bands.1.count`, `${SB}.bands.2.count`], `${SB}.total`)} of them have 100 to 499 participants. Each has a renewal date on public record.
            </li>
            <li>
              Renewal timing is lumpy. {P(`${RM}.peak_pct`)} of plans start their plan year in {peak}, so the work to reach those employers has to start well before then.
            </li>
            <li>
              The incumbent carriers are visible. {byPlans.slice(0, tN).map((t, i) => `${t.carrier} (${N(`${CA}.by_plans.${i}.plans`)} plans)`).join(', ')} lead by plan count. Those are the contracts you quote against.
            </li>
            <li>
              The incumbent broker is already paid. {P(`${BC}.share_reporting_pct`)} of insured plans report broker commissions or fees{medianKnown ? <>, a median of {D(`${BC}.median_per_reporting_plan`)} a plan</> : null}. That is the revenue a switch moves. {srcLine}
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For benefits groups specifically, see{' '}
            <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>. Other sectors are in the{' '}
            <a href={HUB_PATH} className={LINK}>employee benefits by industry</a> hub, and plans by state are in the{' '}
            <a href={BENEFITS_PATH} className={LINK}>employee benefits data by state</a> hub.
          </p>
        </>
      ),
    },
    {
      id: 'method',
      heading: `How was this ${lower} data built?`,
      body: (
        <>
          <p>
            Every number comes from the Department of Labor Form 5500 and Schedule A bulk files for plan year {py}, with filings received through {through}, pulled {pulled} UTC. A plan is in this sector when the first two digits of its sponsor industry code (NAICS, six digits as typed on the form) are {str('sector')}. Download it as{' '}
            <a href={industryCsvPath(d.sector_slug)} className={LINK} data-testid="csv-link">a CSV</a>. No plan sponsor is named.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Plans filing: Form 5500 rows with a welfare benefit code and no pension benefit code, whose plan year begins in {py}. Combined pension and welfare filings and late filings for earlier years are left out. Size is participants at the start of the plan year, renewal is the plan year start month, state is the sponsor mailing address. Plans without a usable six digit industry code are left out, so shares use {N(`${W}.classified_total`)} plans, not all {N(`${W}.us_total`)}.</li>
            <li>Carriers: Schedule A rows joined on the filing ID, exact duplicates dropped. A plan counts once per carrier. Persons covered is summed over contracts, and a row above ten times the plan&apos;s own participants is left out as a likely keying error.</li>
            <li>Broker pay: Schedule A commissions plus fees per plan; a plan reports it when the sum is above zero. The median covers reporting plans. {ppy} figures use the same definitions on the prior year file.</li>
          </ul>
          <p>
            Caveats. Form 5500 covers plans that must file, generally 100 or more participants, so most small employers are absent. The industry is the sponsor&apos;s own entry, and some filers enter the code of a trust or management company. Schedule A exists only for insured arrangements. Plan years lag by about two years and late filings keep arriving. Broker amounts are what the filer entered.
          </p>
        </>
      ),
    },
  ]

  const title = [`${d.sector_short} employee benefits plans, Form 5500`, `${d.sector_short} benefits plans, Form 5500`, `${d.sector_short} benefits plans`].find((t) => t.length <= 60)!
  const description = `${fi(d.metrics.welfare_plans.value)} ${sl} employee benefits plans filed a Form 5500 for ${py}: size, renewals, carriers and broker pay. DOL data.`

  const PAGE: SitePage = {
    path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${sl} benefits plans`,
  }
  const dataset = {
    '@type': 'Dataset',
    name: `${name} employee benefits plans, insurance carriers and broker compensation, Form 5500 plan year ${py}`,
    description: `Health and welfare plans filing a Form 5500 with NAICS sector ${d.sector} (${name}), by size, plan year start month, state, Schedule A insurance carriers and broker commissions and fees, from Department of Labor bulk files received through ${d.data_through} and pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-13',
    dateModified: pulled,
    temporalCoverage: `${py}-01-01/${py}-12-31`,
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['employee benefits', 'Form 5500', 'Schedule A', 'group health insurance', 'broker commissions', 'NAICS', name],
    variableMeasured: ['health and welfare plans filing', 'plan size by participants', 'plan year start month', 'insurance carriers on Schedule A', 'sponsor state', 'broker commissions and fees'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${industryCsvPath(d.sector_slug)}` }],
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: `Employee benefits data, ${lower}`,
    h1: `Employee benefits plans in ${lower}: sizes, renewal months, carriers and broker pay`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${lower} employee benefits data`,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Employee benefits data by state', path: BENEFITS_PATH }, { name: 'Employee benefits by industry', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${W}.value`, `${RM}.peak_pct`, `${BC}.share_reporting_pct`, `${BC}.median_per_reporting_plan`, `${CA}.by_plans.0.plans`, `${ST}.top.0.share_pct`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function industryHubPage(list: BenefitsIndustry[]): DataPage {
  const first = list[0]
  const r = recorder({ sectors: list })
  const pulled = dateOf(first)
  const py = String(first.plan_year)
  const total = r.SUM(list.map((_, i) => `sectors.${i}.metrics.welfare_plans.value`))
  const lede = `Department of Labor Form 5500 data for ${r.N('sectors.length')} industry sectors: ${total} health and welfare plans for plan year ${py}, when they renew, which carriers sit on their insured contracts and how often a broker is paid on them. Pick a sector, or download a CSV.`
  const rows = list.map((s, i) => {
    const b = `sectors.${i}.metrics`
    const med = s.metrics.broker_compensation.median_per_reporting_plan
    return [
      <a key={s.sector_slug} href={industryPath(s.sector_slug)} className={LINK}>{s.sector_name}</a>,
      r.N(`${b}.welfare_plans.value`),
      `${monthName(s.metrics.renewal_months.peak_month)} (${r.P(`${b}.renewal_months.peak_pct`)})`,
      r.P(`${b}.broker_compensation.share_reporting_pct`),
      med === null ? 'not reported' : r.D(`${b}.broker_compensation.median_per_reporting_plan`),
      `${r.str(`${b}.carriers.by_plans.0.carrier`)} (${r.N(`${b}.carriers.by_plans.0.plans`)})`,
    ]
  })
  const faq = [
    { q: 'Where does this employee benefits by industry data come from?', a: `The US Department of Labor publishes Form 5500 and Schedule A filings as bulk files from EFAST2. This hub uses plan year ${py}, pulled ${pulled}. The industry is the NAICS code the plan sponsor typed on the form.` },
    { q: 'Which industries are covered?', a: `The ${list.length} two digit NAICS sectors with at least 100 health and welfare plans filing. Each sector page lists its rank. Sectors 31 to 33, 44 to 45 and 48 to 49 are combined as in NAICS.` },
    { q: 'Which plans file a Form 5500?', a: 'Generally health and welfare plans with 100 or more participants at the start of the plan year, plus some smaller funded plans. Many small, fully insured group plans do not file.' },
    { q: 'What is Schedule A in a Form 5500?', a: 'The schedule that lists insurance contracts: the carrier, the persons covered and the commissions and fees paid to brokers. It exists only for insured arrangements, so self-funded plans have none.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each sector page links a CSV with every number on the page, its dataset names, plan year and pull time. The sector table below also has a CSV.' },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Employee benefits plans by industry: Form 5500 data',
    description: `Health and welfare plans filing a Form 5500 by industry sector, plan year ${py}: renewal months, Schedule A carriers and broker pay, from Department of Labor data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'employee benefits plans by industry',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Employee benefits data by industry',
    h1: 'Employee benefits plan data by industry',
    lede,
    sections: [
      {
        id: 'sectors',
        heading: 'How many employee benefits plans does each industry have and who insures them?',
        body: (
          <>
            <DataTable
              caption={`Health and welfare plans filing a Form 5500 by two digit NAICS sector, plan year ${py}, with the month plan years most often start, the share of insured plans reporting broker commissions or fees, the median reported by those plans, and the carrier on the highest number of plans. Source: DOL Form 5500 data, pulled ${pulled}.`}
              columns={['Industry sector', 'Plans filing', 'Most common plan year start', 'Insured plans reporting broker pay', 'Median broker pay per plan', 'Carrier on the most plans (plans)']}
              numeric={[1, 3, 4]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/sectors.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Sectors are ranked by plans filing. Definitions are on each sector page. For the same data by state, see{' '}
              <a href={BENEFITS_PATH} className={LINK}>employee benefits data by state</a>. If you write employee benefits, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>employee benefits prospecting for groups ready to switch brokers</a>.
            </p>
          </>
        ),
      },
      {
        id: 'on-each-page',
        heading: 'What is on each industry page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Health and welfare plans filing, with the change from the prior plan year.</li>
            <li>Plans by size band of participants and the median size.</li>
            <li>Plans by the month their plan year starts, which is their renewal timing.</li>
            <li>The ten carriers on the highest number of plans, from Schedule A.</li>
            <li>The ten states with the highest counts of the sector&apos;s plans.</li>
            <li>Broker commissions and fees reported, the share of plans reporting them and the median.</li>
            <li>A CSV of every number, with dataset names, plan year and pull time on each row.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this industry data built?',
        body: (
          <p>
            All of it is Department of Labor Form 5500 bulk data for plan year {py}, pulled {pulled} UTC, with Schedule A joined on the filing ID. A plan belongs to a sector by the first two digits of the six digit NAICS code its sponsor typed on the form, so the industry is the filer&apos;s own entry. Form 5500 covers plans that must file, generally 100 or more participants, so most small employers are absent, and Schedule A exists only for insured arrangements. No plan sponsor is named: it is aggregate only. Each sector page lists its definitions and caveats.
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
    breadcrumbs: [{ name: 'Employee benefits data by state', path: BENEFITS_PATH }],
    extraGraph: [
      {
        '@type': 'ItemList',
        itemListElement: list.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${s.sector_name} employee benefits data`, url: `${SITE_URL}${industryPath(s.sector_slug)}` })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** The hub first, then one page per sector file in content/data/benefits-industry/, ranked by plans. */
export function dataPages(): DataPage[] {
  const list = benefitsIndustries()
  if (list.length === 0) return []
  return [industryHubPage(list), ...list.map(industryPage)]
}

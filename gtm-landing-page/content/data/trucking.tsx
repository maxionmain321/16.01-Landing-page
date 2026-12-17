import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'
import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import {
  TRUCKING_PATH, truckingStates, statePath, csvPath, monthLabel, monthShort,
  type TruckingState,
} from '@/lib/trucking-data'

/**
 * /data/trucking and /data/trucking/<state> (MAX-738, Max approved 2026-12-13). Every number is read from
 * content/data/trucking/<st>.json through the recorder below, so test/data-trucking.test.tsx can prove each one equals the
 * JSON. No Maxionlabs price, rate, term, client name or result appears on these pages.
 */

const LINK = 'underline underline-offset-2'
export const HUB_PATH = TRUCKING_PATH

/** A number shown on a page: where it came from in the JSON (path), or how it was derived from other paths. */
export type Claim = { path: string; value: number; text: string; op?: 'sum' | 'pct'; parts?: string[]; of?: string }

const fi = (v: number) => v.toLocaleString('en-US')
const fp = (v: number) => `${v.toFixed(1)}%`

/** Reads numbers out of a JSON document and records each one that reaches the page. */
function recorder(doc: unknown) {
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
    N: (p: string) => { const v = num(p); const t = fi(v); claims.push({ path: p, value: v, text: t }); return t },
    P: (p: string) => { const v = num(p); const t = fp(v); claims.push({ path: p, value: v, text: t }); return t },
    SUM: (parts: string[]) => { const v = parts.reduce((a, p) => a + num(p), 0); const t = fi(v); claims.push({ path: `sum:${parts.join('+')}`, value: v, text: t, op: 'sum', parts }); return t },
    PCT: (parts: string[], of: string) => {
      const v = Math.round((1000 * parts.reduce((a, p) => a + num(p), 0)) / num(of)) / 10
      const t = fp(v)
      claims.push({ path: `pct:${parts.join('+')}/${of}`, value: v, text: t, op: 'pct', parts, of })
      return t
    },
  }
}

const SOURCE_LINKS = [
  { label: 'FMCSA company census file, dataset az4n-8mr2 (data.transportation.gov)', url: 'https://data.transportation.gov/d/az4n-8mr2' },
  { label: 'FMCSA carrier operating authority file, dataset 6eyk-hxee (data.transportation.gov)', url: 'https://data.transportation.gov/d/6eyk-hxee' },
  { label: 'FMCSA active insurance filings, dataset c5y8-a4uz (data.transportation.gov)', url: 'https://data.transportation.gov/d/c5y8-a4uz' },
  { label: 'FMCSA insurance filing history, dataset 3uet-3z4i (data.transportation.gov)', url: 'https://data.transportation.gov/d/3uet-3z4i' },
  { label: 'FMCSA authority suspension notices, history, dataset wb4f-neki (data.transportation.gov)', url: 'https://data.transportation.gov/d/wb4f-neki' },
  { label: 'FMCSA authority suspension notices, current, dataset e67p-xyd5 (data.transportation.gov)', url: 'https://data.transportation.gov/d/e67p-xyd5' },
]

export type DataPage = { path: string; PAGE: SitePage; CONTENT: AnswerPageProps; claims: Claim[]; headline: string[] }

const dateOf = (d: TruckingState) => d.pulled_at.slice(0, 10)

export function statePage(d: TruckingState): DataPage {
  const r = recorder(d)
  const { N, P, SUM, PCT, str } = r
  const name = d.state_name
  const path = statePath(d.state)
  const mo = monthLabel(d.last_full_month)
  const pulled = dateOf(d)
  const A = 'metrics.active_carriers'
  const NC = 'metrics.new_carriers'
  const IS = 'metrics.insurer_share'
  const EF = 'metrics.ended_filings'
  const SU = 'metrics.suspensions'
  const FM = 'metrics.fleet_mix'
  const top = d.metrics.insurer_share.top
  const tN = Math.min(3, top.length)
  const topIdx = Array.from({ length: tN }, (_, i) => i)
  const srcLine = `Source: FMCSA open data, pulled ${pulled}.`

  // Text pieces are built once so the lede, body and FAQ say the same thing with the same recorded numbers.
  const activeText = `${name} has ${N(`${A}.value`)} active for-hire trucking carriers with operating authority, number ${N('rank_by_active_carriers')} of ${N('states_ranked')} US states and DC and ${P(`${A}.share_of_us_pct`)} of the ${N(`${A}.us_total`)} in the country.`
  const lede = `${activeText} ${N(`${NC}.last_full_month.count`)} new carrier records were added in ${mo}. ${str(`${IS}.top.0.insurer`)} holds the largest share of active liability filings at ${P(`${IS}.top.0.pct`)}.`

  const insurerSentence = `${N(`${IS}.total_filings`)} active liability filings (BMC-91 or BMC-91X) cover ${N(`${IS}.carriers`)} ${name} carriers, filed by ${N(`${IS}.distinct_insurers`)} insurer names. ${top.length >= tN ? `The top ${tN} names hold ${PCT(topIdx.map((i) => `${IS}.top.${i}.filings`), `${IS}.total_filings`)} of the filings.` : ''}`
  const endedSentence = `In ${mo}, ${N(`${EF}.ended`)} liability filings ended for ${name} carriers: ${N(`${EF}.cancelled`)} cancelled and ${N(`${EF}.replaced`)} replaced. Of the replaced filings, ${N(`${EF}.replaced_other_insurer`)} moved to a different insurer and ${N(`${EF}.replaced_same_insurer`)} stayed with the same insurer. ${N(`${EF}.cancelled_no_active_filing`)} of the cancelled filings have no active liability filing today.`
  const suspText = `${N(`${SU}.carriers`)} ${name} carriers had an involuntary authority suspension notice take effect in ${mo}. These are suspension notices, not revocation orders.`
  const smallShare = PCT([`${FM}.bands.0.count`, `${FM}.bands.1.count`], `${FM}.total`)
  const bigCount = SUM([`${FM}.bands.3.count`, `${FM}.bands.4.count`])

  const faq = [
    { q: `Who insures trucking companies in ${name}?`, a: `${top.slice(0, tN).map((t, i) => `${t.insurer} (${P(`${IS}.top.${i}.pct`)})`).join(', ')} lead the active liability filings for ${name} carriers. ${insurerSentence} Source: FMCSA insurance filings, pulled ${pulled}.` },
    { q: `How many trucking companies are in ${name}?`, a: `${activeText} Active means an active USDOT record whose operating authority file shows common or contract authority in force. Source: FMCSA, pulled ${pulled}.` },
    { q: `How many new motor carriers registered in ${name} in ${mo}?`, a: `${N(`${NC}.last_full_month.count`)} active USDOT carrier records carry an add date in ${mo}. Over the last 12 full months the total is ${N(`${NC}.total`)}. Records added and since deactivated are not counted. Source: FMCSA company census, pulled ${pulled}.` },
    { q: `How many trucking insurance policies were cancelled in ${name} last month?`, a: `${endedSentence} Source: FMCSA insurance filing history, pulled ${pulled}.` },
    { q: `What size are trucking fleets in ${name}?`, a: `${smallShare} of active ${name} carriers run 5 or fewer power units, and ${bigCount} run 21 or more. ${N(`${FM}.bands.0.count`)} run a single power unit. Source: FMCSA company census, pulled ${pulled}.` },
    { q: `How many ${name} trucking companies lost their authority last month?`, a: `${suspText} Source: FMCSA suspension notices, pulled ${pulled}.` },
    { q: `Where does this ${name} trucking data come from?`, a: `FMCSA open data on data.transportation.gov: the company census, the carrier authority file, active insurance filings, filing history and suspension notices. Data pulled ${pulled}. Definitions are in the method section below and every number is in the CSV download.` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'active',
      heading: `How many trucking companies are active in ${name}?`,
      body: (
        <>
          <p>{activeText}</p>
          <p>
            Active means the carrier has an active USDOT record and its operating authority file shows common or contract authority in force. Broker-only dockets, inactive USDOT records and carriers with authority flagged active on a dead USDOT record are left out. {srcLine}
          </p>
        </>
      ),
    },
    {
      id: 'fleet',
      heading: `What size are ${name} trucking fleets?`,
      body: (
        <>
          <p>
            {smallShare} of active {name} carriers run 5 or fewer power units. {bigCount} run 21 or more.
          </p>
          <DataTable
            caption={`Active ${name} carriers by power units (trucks, tractors and buses). ${srcLine}`}
            columns={['Power units', 'Carriers', 'Share of active carriers']}
            numeric={[1, 2]}
            rows={d.metrics.fleet_mix.bands.map((b, i) => [b.band, N(`${FM}.bands.${i}.count`), P(`${FM}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'new',
      heading: `How many new motor carriers register in ${name} each month?`,
      body: (
        <>
          <p>
            {N(`${NC}.last_full_month.count`)} carrier records were added in {mo} and are still active. Over the last 12 full months the total is {N(`${NC}.total`)}.
          </p>
          <BarChart title={`New active carrier records in ${name} by month, ${monthShort(d.metrics.new_carriers.months[0].month)} to ${monthShort(d.last_full_month)}`} bars={d.metrics.new_carriers.months.map((m) => ({ label: monthShort(m.month), value: m.count }))} />
          <DataTable
            caption={`New carrier records by month, ${name}. The last column counts the same records that already hold an MC docket, which arrives after the USDOT record, so recent months read low there. ${srcLine}`}
            columns={['Month', 'New active carrier records', 'Of those, with an MC docket']}
            numeric={[1, 2]}
            rows={d.metrics.new_carriers.months.map((m, i) => [monthLabel(m.month), N(`${NC}.months.${i}.count`), N(`${NC}.with_mc_docket.months.${i}.count`)])}
          />
        </>
      ),
    },
    {
      id: 'insurers',
      heading: `Who insures trucking companies in ${name}?`,
      body: (
        <>
          <p>{insurerSentence}</p>
          <DataTable
            caption={`Top ${top.length} insurers by share of active liability filings, carriers based in ${name}. Names starting Progressive or GEICO are each merged into one line. ${srcLine}`}
            columns={['Rank', 'Insurer on the filing', 'Active filings', 'Share']}
            numeric={[0, 2, 3]}
            rows={top.map((t, i) => [String(i + 1), t.insurer, N(`${IS}.top.${i}.filings`), P(`${IS}.top.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'ended',
      heading: `Which trucking insurers are losing ${name} carriers?`,
      body: (
        <>
          <p>{endedSentence}</p>
          <DataTable
            caption={`Insurers with the most liability filings ending in ${mo}, ${name} carriers. "Left" counts carriers whose current active filing is not from that insurer. ${srcLine}`}
            columns={['Insurer', 'Filings ended', 'Carriers that left']}
            numeric={[1, 2]}
            rows={d.metrics.ended_filings.top_losing.map((t, i) => [t.insurer, N(`${EF}.top_losing.${i}.ended`), N(`${EF}.top_losing.${i}.left`)])}
          />
        </>
      ),
    },
    {
      id: 'suspended',
      heading: `How many ${name} trucking companies lost their authority last month?`,
      body: (
        <p>
          {suspText} A suspension notice follows from a lapse such as a cancelled insurance filing and is lifted when the carrier fixes it, so a notice is not a closed business. {srcLine}
        </p>
      ),
    },
    {
      id: 'agency',
      heading: `What this means for a commercial agency writing trucking in ${name}`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              The pool is {N(`${A}.value`)} carriers, and {smallShare} of them run 5 or fewer power units. Most of the {name} trucking book is small fleets, not fleet accounts.
            </li>
            <li>
              The incumbents are on public record. {PCT(topIdx.map((i) => `${IS}.top.${i}.filings`), `${IS}.total_filings`)} of active filings sit with {topIdx.map((i) => top[i].insurer).join(', ')}. Those are the policies you are quoting against. Source: the insurer table above.
            </li>
            <li>
              Coverage moves every month. {N(`${EF}.ended`)} liability filings ended in {mo}, and {N(`${EF}.left_insurer`)} of those filings are no longer with the same insurer, because the carrier switched or has no active filing. Each is a carrier whose insurance was recently up for decision.
            </li>
            <li>
              Supply refills. {N(`${NC}.last_full_month.count`)} new active carrier records appeared in {mo}. New for-hire carriers need a liability filing on record before their authority is issued, so new records are early quote opportunities.
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For timing on accounts already written elsewhere, see{' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other states are in the{' '}
            <a href={HUB_PATH} className={LINK}>trucking data by state</a> hub.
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
            Every number comes from FMCSA open data on data.transportation.gov, pulled {pulled} UTC. The numbers describe carriers based in {name} (census physical address state). Download them all as{' '}
            <a href={csvPath(d.state)} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset ids and pull time.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Active carriers: census status active, first docket prefix MC, and authority file common or contract status active (datasets az4n-8mr2 and 6eyk-hxee).</li>
            <li>New carriers: census records of every carrier type, still active, whose add date falls in the month (az4n-8mr2). Records added and since deactivated are not counted.</li>
            <li>Insurer share: active BMC-91 and BMC-91X filings with insurance type liability (c5y8-a4uz), excess layers dropped, one row per carrier and insurer. The state comes from the carrier&apos;s USDOT number joined to the census.</li>
            <li>Filings ended: liability filings in the history file (3uet-3z4i) whose cancellation effective date falls in {mo}. A filing marked replaced is compared with the carrier&apos;s current active filing to see whether the insurer changed. The history file is dense only from about May 2026, so it is a recent window, not a multi-year series.</li>
            <li>Suspensions: distinct carriers with an involuntary suspension notice effective in {mo} (wb4f-neki and e67p-xyd5), motor carrier authority types only.</li>
          </ul>
          <p>
            Caveats. Insurance filings exist only for carriers with operating authority, so private fleets and intrastate-only carriers show no insurer here. A filing effective date is when that filing began and is not always the policy renewal date. An insurer group can file under several legal names, and only names that start with the same brand are merged. The census is a snapshot and carriers move between states.
          </p>
        </>
      ),
    },
  ]

  const fullTitle = `${name} trucking insurers and new carriers, FMCSA data`
  const title = fullTitle.length > 65 ? `${name} trucking insurers and new carriers` : fullTitle
  const description = `${fi(d.metrics.active_carriers.value)} active ${name} trucking carriers, who insures them, new carriers and filings that ended in ${mo}. FMCSA data.`

  const PAGE: SitePage = {
    path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${name.toLowerCase()} trucking insurers`,
  }
  const lastDay = new Date(Date.UTC(Number(d.last_full_month.slice(0, 4)), Number(d.last_full_month.slice(5, 7)), 0)).toISOString().slice(0, 10)
  const dataset = {
    '@type': 'Dataset',
    name: `${name} trucking carriers, liability insurers and filing changes, FMCSA open data`,
    description: `Active for-hire carriers, new carrier records by month, insurer share of active liability filings, filings ended and fleet size mix for carriers based in ${name}, from FMCSA open data pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-13',
    dateModified: pulled,
    temporalCoverage: `${d.metrics.new_carriers.months[0].month}-01/${lastDay}`,
    spatialCoverage: { '@type': 'Place', name: `${name}, United States` },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['trucking', 'FMCSA', 'commercial auto liability', 'BMC-91X', name],
    variableMeasured: ['active carriers', 'new carrier records', 'insurer share of liability filings', 'liability filings ended', 'authority suspension notices', 'fleet size'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${csvPath(d.state)}` }],
  }

  const CONTENT: AnswerPageProps = {
    eyebrow: `Trucking data, ${name}`,
    h1: `Trucking in ${name}: active carriers, new carriers and who insures them`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${name} trucking data`,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Trucking data by state', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${A}.value`, `${NC}.last_full_month.count`, `${IS}.top.0.pct`, `${EF}.ended`, `${SU}.carriers`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function hubPage(states: TruckingState[]): DataPage {
  const first = states[0]
  const r = recorder({ states })
  const pulled = dateOf(first)
  const mo = monthLabel(first.last_full_month)
  const total = r.SUM(states.map((_, i) => `states.${i}.metrics.active_carriers.value`))
  const lede = `FMCSA open data for the states with the most active trucking carriers: ${total} carriers with operating authority, who insures them, how many new carriers appear each month and which liability filings ended in ${mo}. Pick a state for its numbers, or download a CSV.`
  const rows = states.map((s, i) => {
    const b = `states.${i}.metrics`
    return [
      <a key={s.state} href={statePath(s.state)} className={LINK}>{s.state_name}</a>,
      r.N(`${b}.active_carriers.value`),
      r.N(`${b}.new_carriers.last_full_month.count`),
      `${r.str(`${b}.insurer_share.top.0.insurer`)} (${r.P(`${b}.insurer_share.top.0.pct`)})`,
      r.N(`${b}.ended_filings.ended`),
    ]
  })
  const faq = [
    { q: 'Where does this trucking data come from?', a: `FMCSA open data on data.transportation.gov: the company census, the carrier authority file, active insurance filings, filing history and suspension notices. Data pulled ${pulled}.` },
    { q: 'Which states are covered?', a: 'The states with the most active for-hire carriers with operating authority. Each state page lists its own rank. More states are added from the same pull.' },
    { q: 'What counts as an active trucking carrier here?', a: 'An active USDOT record with a first docket prefix MC, whose operating authority file shows common or contract authority in force. Broker-only and inactive records are left out.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each state page links a CSV with every number on the page, its dataset ids and its pull time. The state table below also has a CSV.' },
    { q: 'How current is the trucking data?', a: `The FMCSA files were pulled ${pulled} UTC. Monthly figures cover the last full month, ${mo}.` },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Trucking insurer data by state: carriers and filings',
    description: `Active trucking carriers, liability insurer share, new carriers and filings that ended in ${mo}, by state, from FMCSA open data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'trucking insurer data by state',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Trucking data',
    h1: 'Trucking insurer and carrier data by state',
    lede,
    sections: [
      {
        id: 'states',
        heading: 'Which states have the most trucking carriers and who insures them?',
        body: (
          <>
            <DataTable
              caption={`Active for-hire carriers with operating authority, new carrier records in ${mo}, the top liability insurer by share of active filings, and liability filings that ended in ${mo}. Source: FMCSA open data, pulled ${pulled}.`}
              columns={['State', 'Active carriers', `New carrier records, ${mo}`, 'Top insurer (share of filings)', `Filings ended, ${mo}`]}
              numeric={[1, 2, 4]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/states.csv`} className={LINK} data-testid="csv-link">a CSV</a>. States are ranked by active carriers. Definitions are on each state page. If you write commercial trucking, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/commercial-insurance-leads" className={LINK}>whether commercial insurance leads are worth it</a>.
            </p>
          </>
        ),
      },
      {
        id: 'on-each-page',
        heading: 'What is on each state page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Active carriers with operating authority, and the fleet size mix.</li>
            <li>New carrier records for each of the last 12 full months.</li>
            <li>The top 10 insurers by share of active liability filings.</li>
            <li>Liability filings that ended last month, the insurers losing the most carriers, and authority suspension notices.</li>
            <li>A CSV of every number, with dataset ids and pull time on each row.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this trucking data built?',
        body: (
          <p>
            All of it is FMCSA open data on data.transportation.gov, pulled {pulled} UTC and joined on USDOT number. Insurance filings exist only for carriers with operating authority, so private fleets and intrastate-only carriers show no insurer. State is the carrier&apos;s census physical address. Each state page lists its definitions and caveats.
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
        itemListElement: states.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${s.state_name} trucking data`, url: `${SITE_URL}${statePath(s.state)}` })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** The hub first, then one page per state file in content/data/trucking/, ranked by active carriers. */
export function dataPages(): DataPage[] {
  const states = truckingStates()
  return [hubPage(states), ...states.map(statePage)]
}

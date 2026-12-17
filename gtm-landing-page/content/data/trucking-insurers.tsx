import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import type { Claim, DataPage } from '@/content/data/trucking'
import { truckingStates } from '@/lib/trucking-data'
import { INSURERS_PATH, truckingInsurers, truckingGroups, insurerPath, insurerCsvPath, groupPath, type TruckingInsurer, type TruckingGroup } from '@/lib/trucking-insurers-data'
import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'

/**
 * /data/trucking-insurers and /data/trucking-insurers/<insurer> (MAX-738). Every number is read from
 * content/data/trucking-insurers/<slug>.json through the recorder below, so test/data-trucking-insurers.test.tsx can prove each one
 * equals the JSON. No Maxionlabs price, rate, term, client name or result appears on these pages. With no JSON file there are no pages.
 */

const LINK = 'underline underline-offset-2'
export const HUB_PATH = INSURERS_PATH

const fi = (v: number) => v.toLocaleString('en-US')
const fp = (v: number) => `${v.toFixed(1)}%`
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`
const monthShort = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1].slice(0, 3)} ${ym.slice(2, 4)}`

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
]

const dateOf = (d: TruckingInsurer) => d.pulled_at.slice(0, 10)

/** The longest title that fits the 60 character cap. */
function titleFor(name: string) {
  for (const t of [`${name} trucking insurance: carriers and states`, `${name} trucking insurance data`, `${name} trucking insurance`]) if (t.length <= 60) return t
  return `${name} trucking insurance`.slice(0, 60)
}

export function insurerPage(d: TruckingInsurer, groupList: TruckingGroup[] = truckingGroups()): DataPage {
  // Array.map passes the index as the second argument (docs.map(insurerPage) in test/statistics-hub.test.tsx), so anything but an array means the live groups.
  const groups = Array.isArray(groupList) ? groupList : truckingGroups()
  const r = recorder(d)
  const { N, P, SUM, PCT, str } = r
  const name = d.insurer
  const path = insurerPath(d.slug)
  const mo = monthLabel(d.last_full_month)
  const pulled = dateOf(d)
  const CI = 'metrics.carriers_insured'
  const ST = 'metrics.states'
  const FM = 'metrics.fleet_mix'
  const EF = 'metrics.ended_filings'
  const TR = 'metrics.trend'
  const states = d.metrics.states.top
  const e = d.metrics.ended_filings
  const srcLine = `Source: FMCSA open data, pulled ${pulled}.`
  const liveStates = new Set(truckingStates().map((s) => s.state))
  // The group line appears only once the group page exists (the drip publisher puts it out before the first entity of its brand), so it never links a missing page.
  const grp = d.group && groups.some((g) => g.slug === d.group!.slug) ? d.group : undefined
  const grpLine = !grp ? null : grp.verified ? (
    <p>
      {name} is a member of the {grp.name} insurance group (NAIC group code {grp.naic_group_code}), shown in a state insurance department record. <a href={groupPath(grp.slug)} className={LINK}>See the {grp.name} group page</a> for carriers counted once across its legal entities.
    </p>
  ) : (
    <p>
      {name} files under the {grp.name} name. <a href={groupPath(grp.slug)} className={LINK}>The {grp.name} group page</a> lists the {grp.name}-named legal entities and which of them are counted as one group.
    </p>
  )

  const bookText = `${name} is on ${N(`${CI}.value`)} active trucking carriers' liability filings, number ${N('rank_by_carriers')} of ${N('insurers_ranked')} insurer names and ${P(`${CI}.share_of_us_pct`)} of the ${N(`${CI}.us_filings`)} active liability filings in the US.`
  const stateText = `Its carriers are based in ${N(`${ST}.total_states`)} states and DC. ${states[0].state_name} holds ${N(`${ST}.top.0.carriers`)} of them, ${P(`${ST}.top.0.pct`)} of all active liability filings in that state, and the top 3 states hold ${P(`${ST}.top3_pct`)} of its carriers.`
  const lede = `${bookText} Its highest-count state is ${states[0].state_name}, with ${N(`${ST}.top.0.carriers`)} carriers and ${P(`${ST}.top.0.pct`)} of all active liability filings there. ${N(`${EF}.ended`)} of its liability filings ended in ${mo}.`
  const endedText = `In ${mo}, ${N(`${EF}.ended`)} ${name} liability filings ended: ${N(`${EF}.cancelled`)} cancelled and ${N(`${EF}.replaced`)} replaced. Of the replaced filings, ${N(`${EF}.replaced_same_insurer`)} stayed with ${name} and ${N(`${EF}.replaced_other_insurer`)} are no longer with it. ${N(`${EF}.cancelled_no_active_filing`)} of the cancelled filings have no active liability filing today.`
  const wonText = `${N(`${EF}.won.total`)} carriers had a filing from a different insurer end in ${mo} and have ${name} on file today.`
  const smallShare = PCT([`${FM}.bands.0.count`, `${FM}.bands.1.count`], `${FM}.total`)
  const bigCount = SUM([`${FM}.bands.3.count`, `${FM}.bands.4.count`])

  const faq = [
    { q: `How many trucking companies does ${name} insure?`, a: `${bookText} One filing is counted per carrier, so a carrier on two insurers counts once for each. Source: FMCSA insurance filings, pulled ${pulled}.` },
    { q: `Which states does ${name} write trucking insurance in?`, a: `${stateText} Source: FMCSA insurance filings joined to the company census, pulled ${pulled}.` },
    { q: `How many ${name} trucking policies were cancelled last month?`, a: `${endedText} A filing ending is a record at FMCSA, not always a policy lapse. Source: FMCSA insurance filing history, pulled ${pulled}.` },
    { q: `Where do carriers go when they leave ${name}?`, a: `${N(`${EF}.replaced_other_insurer`)} replaced filings in ${mo} are no longer with ${name}. ${e.destinations.length ? `The most common single destination is ${str(`${EF}.destinations.0.insurer`)}, with ${N(`${EF}.destinations.0.count`)} carriers.` : 'No single destination insurer stands out in the file.'} ${N(`${EF}.destinations_multiple`)} carriers now file with more than one other insurer. Source: FMCSA, pulled ${pulled}.` },
    { q: `How many carriers did ${name} win from other insurers last month?`, a: `${wonText} ${e.won.sources.length ? `${str(`${EF}.won.sources.0.insurer`)} is the most common source, with ${N(`${EF}.won.sources.0.count`)} carriers.` : ''} Source: FMCSA, pulled ${pulled}.` },
    { q: `What size trucking fleets does ${name} insure?`, a: `${smallShare} of the active carriers ${name} insures run 5 or fewer power units, and ${bigCount} run 21 or more. ${N(`${FM}.bands.0.count`)} run a single power unit. Source: FMCSA company census, pulled ${pulled}.` },
    { q: `Where does this ${name} trucking data come from?`, a: `FMCSA open data on data.transportation.gov: active insurance filings, filing history, the company census and the carrier authority file. Data pulled ${pulled}. Definitions are in the method section and every number is in the CSV download.` },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'book',
      heading: `How many trucking carriers does ${name} insure?`,
      body: (
        <>
          <p>{bookText}</p>
          <p>
            The count is carriers with an active BMC-91 or BMC-91X liability filing naming {name}, excess layers dropped, one filing per carrier. A carrier insured by two companies counts once for each. {srcLine}
          </p>
          {grpLine}
        </>
      ),
    },
    {
      id: 'states',
      heading: `Where does ${name} write trucking?`,
      body: (
        <>
          <p>{stateText}</p>
          <BarChart title={`${name} carriers by state, top ${states.length}`} bars={states.map((s, i) => ({ label: s.state, value: d.metrics.states.top[i].carriers }))} />
          <DataTable
            caption={`Top ${states.length} states by ${name} carriers. Share is its carriers over all active liability filings in the state, any insurer. ${srcLine}`}
            columns={['State', 'Carriers', 'Liability filings in the state', 'Share']}
            numeric={[1, 2, 3]}
            rows={states.map((s, i) => [
              liveStates.has(s.state) ? <a key={s.state} href={`/data/trucking/${s.state.toLowerCase()}`} className={LINK}>{s.state_name}</a> : s.state_name,
              N(`${ST}.top.${i}.carriers`), N(`${ST}.top.${i}.state_filings`), P(`${ST}.top.${i}.pct`),
            ])}
          />
        </>
      ),
    },
    {
      id: 'fleet',
      heading: `What size are the fleets ${name} insures?`,
      body: (
        <>
          <p>
            {smallShare} of the {N(`${FM}.total`)} active carriers it insures run 5 or fewer power units. {bigCount} run 21 or more.
          </p>
          <DataTable
            caption={`${name} carriers by power units (trucks, tractors and buses). ${srcLine}`}
            columns={['Power units', 'Carriers', 'Share of its active carriers']}
            numeric={[1, 2]}
            rows={d.metrics.fleet_mix.bands.map((b, i) => [b.band, N(`${FM}.bands.${i}.count`), P(`${FM}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'ended',
      heading: `How many ${name} trucking filings ended in ${mo}?`,
      body: (
        <>
          <p>{endedText}</p>
          {e.destinations.length > 0 && (
            <DataTable
              caption={`Where ${name} carriers went after a replaced filing in ${mo}: the one other insurer on file today. ${N(`${EF}.destinations_multiple`)} carriers now file with more than one other insurer and ${N(`${EF}.replaced_no_active_filing`)} have no active liability filing. ${srcLine}`}
              columns={['Insurer on file today', 'Carriers']}
              numeric={[1]}
              rows={e.destinations.map((x, i) => [str(`${EF}.destinations.${i}.insurer`), N(`${EF}.destinations.${i}.count`)])}
            />
          )}
        </>
      ),
    },
    {
      id: 'won',
      heading: `Which carriers is ${name} winning from other insurers?`,
      body: (
        <>
          <p>{wonText}</p>
          {e.won.sources.length > 0 && (
            <DataTable
              caption={`Insurers whose filing ended in ${mo} for carriers that now have ${name} on file. ${srcLine}`}
              columns={['Previous insurer', 'Carriers']}
              numeric={[1]}
              rows={e.won.sources.map((x, i) => [str(`${EF}.won.sources.${i}.insurer`), N(`${EF}.won.sources.${i}.count`)])}
            />
          )}
        </>
      ),
    },
    {
      id: 'trend',
      heading: `How has the number of ${name} filings ending changed by month?`,
      body: (
        <>
          <p>
            {N(`${TR}.total`)} {name} liability filings ended from {monthLabel(d.metrics.trend.dense_from)} to {mo}. The filing history file is dense only from about {monthLabel(d.metrics.trend.dense_from)}, so this is five recent months, not a long series, and month-to-month growth partly reflects how the file fills in.
          </p>
          <BarChart title={`${name} liability filings ended by month, ${monthShort(d.metrics.trend.months[0].month)} to ${monthShort(d.last_full_month)}`} bars={d.metrics.trend.months.map((m) => ({ label: monthShort(m.month), value: m.ended }))} />
          <DataTable
            caption={`Liability filings ended by month. ${srcLine}`}
            columns={['Month', 'Filings ended', 'Cancelled', 'Replaced']}
            numeric={[1, 2, 3]}
            rows={d.metrics.trend.months.map((m, i) => [monthLabel(m.month), N(`${TR}.months.${i}.ended`), N(`${TR}.months.${i}.cancelled`), N(`${TR}.months.${i}.replaced`)])}
          />
        </>
      ),
    },
    {
      id: 'agency',
      heading: `What this means for a commercial agency writing trucking against ${name}`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              Where it is concentrated, it is on record. {P(`${ST}.top3_pct`)} of its carriers sit in {states.slice(0, 3).map((s) => s.state_name).join(', ')}, and in {states[0].state_name} it holds {P(`${ST}.top.0.pct`)} of filings. That is the book you quote against there. Source: the state table above.
            </li>
            <li>
              {smallShare} of its carriers run 5 or fewer power units. If you win a carrier from {name}, expect a small fleet, not a fleet account.
            </li>
            <li>
              {N(`${EF}.replaced_other_insurer`)} of its replaced filings in {mo} are no longer with it, and {N(`${EF}.cancelled_no_active_filing`)} cancelled filings have no active liability filing today. Each is a carrier whose coverage recently came up for decision.
            </li>
            <li>
              The flow runs both ways: {N(`${EF}.won.total`)} carriers moved onto {name} in the same month. Other insurers are quoting your accounts, and you can quote theirs.
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For timing on accounts already written elsewhere, see{' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other insurers are in the{' '}
            <a href={HUB_PATH} className={LINK}>trucking insurer data</a> hub.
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
            Every number comes from FMCSA open data on data.transportation.gov, pulled {pulled} UTC. Download them all as{' '}
            <a href={insurerCsvPath(d.slug)} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset ids and pull time.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Carriers insured: active BMC-91 and BMC-91X filings with insurance type liability (c5y8-a4uz), excess layers dropped, one row per carrier and insurer. State comes from the carrier&apos;s USDOT number joined to the census (az4n-8mr2).</li>
            <li>Share in a state: its carriers in the state over all active liability filings in that state. A carrier on two insurers counts once for each.</li>
            <li>Fleet size: power units from the census for its carriers that are active with common or contract authority in force (6eyk-hxee).</li>
            <li>Filings ended: liability filings in the history file (3uet-3z4i) whose cancellation effective date falls in {mo}. A filing marked replaced is compared with the carrier&apos;s current active filings, so it shows where the carrier is today. A carrier on one other insurer is a destination. A carrier on several is counted separately.</li>
            <li>Won: carriers with a filing from another insurer that ended in {mo} and whose current active filings include {name}.</li>
          </ul>
          <p>
            Caveats. Insurance filings exist only for carriers with operating authority, so private fleets and intrastate-only carriers are not here. A filing ending is a record at FMCSA and not always a lapse in coverage. Insurers are legal entities as FMCSA names them: spelling variants of one name are merged, but separate subsidiaries of one group are separate insurers, so a group can appear several times in the hub and the state pages, which merge brand-prefixed names, may show it as one line. The history file is dense only from about {monthLabel(d.metrics.trend.dense_from)}.
          </p>
        </>
      ),
    },
  ]

  const title = titleFor(name)
  const description = [
    `${fi(d.metrics.carriers_insured.value)} trucking carriers on ${name} liability filings: states, fleet size, filings ended and carriers won in ${mo}. FMCSA data.`,
    `${fi(d.metrics.carriers_insured.value)} trucking carriers on ${name} filings: states, fleet size, filings ended and carriers won in ${mo}. FMCSA data.`,
    `${fi(d.metrics.carriers_insured.value)} trucking carriers on ${name} filings: states, fleet size and filings ended in ${mo}. FMCSA data.`,
  ].find((t) => t.length <= 160) ?? `${fi(d.metrics.carriers_insured.value)} trucking carriers on ${name} filings, FMCSA data.`
  const PAGE: SitePage = {
    path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${name.toLowerCase()} trucking insurance`,
  }
  const lastDay = new Date(Date.UTC(Number(d.last_full_month.slice(0, 4)), Number(d.last_full_month.slice(5, 7)), 0)).toISOString().slice(0, 10)
  const dataset = {
    '@type': 'Dataset',
    name: `${name} trucking carriers, states, fleet size and liability filing changes, FMCSA open data`,
    description: `Carriers on ${name} active liability filings, their states and fleet size, filings ended and carriers won in ${mo}, from FMCSA open data pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: '2026-12-13',
    dateModified: pulled,
    temporalCoverage: `${d.metrics.trend.months[0].month}-01/${lastDay}`,
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    isBasedOn: SOURCE_LINKS.map((s) => s.url),
    keywords: ['trucking', 'FMCSA', 'commercial auto liability', 'BMC-91X', name],
    variableMeasured: ['carriers insured', 'share of liability filings by state', 'fleet size', 'liability filings ended', 'carriers won from other insurers'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${insurerCsvPath(d.slug)}` }],
  }

  const CONTENT: AnswerPageProps = {
    eyebrow: `Trucking insurer data, ${name}`,
    h1: `${name} trucking insurance: carriers insured, states and filings ended`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${name} trucking data`,
    sources: SOURCE_LINKS,
    published: '2026-12-13',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Trucking insurer data', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${CI}.value`, `${ST}.top.0.pct`, `${EF}.ended`, `${EF}.won.total`, `${ST}.top3_pct`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function hubPage(list: TruckingInsurer[], groups: TruckingGroup[] = []): DataPage {
  const first = list[0]
  const r = recorder({ list, groups })
  const groupLive = (slug: string) => groups.some((g) => g.slug === slug)
  const pulled = dateOf(first)
  const mo = monthLabel(first.last_full_month)
  const total = r.SUM(list.map((_, i) => `list.${i}.metrics.carriers_insured.value`))
  const lede = `FMCSA open data on the trucking liability insurers with the most carriers on file: ${total} active liability filings across ${r.N('list.0.metrics.carriers_insured.distinct_insurers')} insurer names, with each insurer's states, fleet size mix, filings that ended in ${mo} and carriers it won. Pick an insurer for its numbers, or download a CSV.`
  const rows = list.map((s, i) => {
    const b = `list.${i}.metrics`
    return [
      <a key={s.slug} href={insurerPath(s.slug)} className={LINK}>{s.insurer}</a>,
      s.group?.verified && groupLive(s.group.slug) ? <a key={`${s.slug}-g`} href={groupPath(s.group.slug)} className={LINK}>{s.group.name}</a> : '',
      r.N(`${b}.carriers_insured.value`),
      r.P(`${b}.carriers_insured.share_of_us_pct`),
      `${r.str(`${b}.states.top.0.state_name`)} (${r.N(`${b}.states.top.0.carriers`)})`,
      r.N(`${b}.ended_filings.ended`),
    ]
  })
  const faq = [
    { q: 'Where does this trucking insurer data come from?', a: `FMCSA open data on data.transportation.gov: active insurance filings, filing history, the company census and the carrier authority file. Data pulled ${pulled}.` },
    { q: 'Which trucking insurers are covered?', a: 'The insurers with the most active liability filings (BMC-91 and BMC-91X). Each insurer page lists its own rank. More insurers are added from the same pull.' },
    { q: 'How is an insurer defined here?', a: 'As the legal entity named on the filing. Spelling variants of one name are merged. Separate subsidiaries of one group are separate insurers.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each insurer page links a CSV with every number on the page, its dataset ids and its pull time. The insurer table below also has a CSV.' },
    { q: 'How current is the trucking insurer data?', a: `The FMCSA files were pulled ${pulled} UTC. Monthly figures cover the last full month, ${mo}.` },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Trucking insurers ranked by carriers on file, FMCSA',
    description: `Trucking liability insurers ranked by active carriers, with states, fleet size and filings that ended in ${mo}, from FMCSA open data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'trucking insurers by carriers',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Trucking insurer data',
    h1: 'Trucking insurers ranked by carriers on file',
    lede,
    sections: [
      {
        id: 'insurers',
        heading: 'Which insurers have the most trucking carriers on file?',
        body: (
          <>
            <DataTable
              caption={`Active liability filings by insurer, share of all US active liability filings, the state with the most of its carriers, and its liability filings that ended in ${mo}. Source: FMCSA open data, pulled ${pulled}.`}
              columns={['Insurer', 'Group', 'Carriers insured', 'Share of US filings', 'Top state (carriers)', `Filings ended, ${mo}`]}
              numeric={[2, 3, 5]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/insurers.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Insurers are ranked by carriers insured, one row per legal entity, so a group with several entities appears several times here. Definitions are on each insurer page. If you write commercial trucking, see{' '}
              <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> and{' '}
              <a href="/commercial-insurance-leads" className={LINK}>whether commercial insurance leads are worth it</a>.
            </p>
          </>
        ),
      },
      ...(groups.length === 0
        ? []
        : [
            {
              id: 'groups',
              heading: 'Which insurance groups have the most trucking carriers on file?',
              body: (
                <>
                  <DataTable
                    caption={`Insurance groups ranked by carriers on file, each carrier counted once across the group's legal entities. Only entities whose NAIC group code a state insurance department document shows are counted. Source: FMCSA open data, pulled ${pulled}.`}
                    columns={['Group', 'NAIC group code', 'Legal entities counted', 'Carriers insured', 'Share of US filings', 'Top state (carriers)']}
                    numeric={[2, 3, 4]}
                    rows={groups.map((g, i) => [
                      <a key={g.slug} href={groupPath(g.slug)} className={LINK}>{g.group}</a>,
                      r.str(`groups.${i}.naic_group_code`),
                      r.N(`groups.${i}.metrics.carriers_insured.entity_count`),
                      r.N(`groups.${i}.metrics.carriers_insured.value`),
                      r.P(`groups.${i}.metrics.carriers_insured.share_of_us_pct`),
                      `${r.str(`groups.${i}.metrics.states.top.0.state_name`)} (${r.N(`groups.${i}.metrics.states.top.0.carriers`)})`,
                    ])}
                  />
                  <p>This ranking is separate from the insurer table above: the table above is one row per legal entity, this one is one row per group, and the two are never added together.</p>
                </>
              ),
            },
          ]),
      {
        id: 'on-each-page',
        heading: 'What is on each insurer page?',
        body: (
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Carriers insured, rank, and share of all US active liability filings.</li>
            <li>The top 10 states with its carriers and its share of filings in each.</li>
            <li>Fleet size mix of its carriers.</li>
            <li>Liability filings that ended last month, cancelled or replaced, where replaced carriers went, and carriers it won.</li>
            <li>Filings ended by month, and a CSV of every number with dataset ids and pull time.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this trucking insurer data built?',
        body: (
          <p>
            All of it is FMCSA open data on data.transportation.gov, pulled {pulled} UTC and joined on USDOT number. An insurer is the legal entity named on the filing: spelling variants are merged and separate subsidiaries stay separate. Insurance filings exist only for carriers with operating authority, so private fleets and intrastate-only carriers show no insurer. State is the carrier&apos;s census physical address. Each insurer page lists its definitions and caveats.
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
        itemListElement: [...list.map((s) => ({ name: `${s.insurer} trucking data`, url: `${SITE_URL}${insurerPath(s.slug)}` })), ...groups.map((g) => ({ name: `${g.group} group trucking data`, url: `${SITE_URL}${groupPath(g.slug)}` }))].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
      },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** Nothing with no insurer file; otherwise the hub first, then the insurance group pages, then one page per insurer file in content/data/trucking-insurers/, ranked. */
export function dataPages(): DataPage[] {
  const list = truckingInsurers()
  const groups = truckingGroups()
  return list.length === 0 ? [] : [hubPage(list, groups), ...groups.map((g) => groupPage(g, list)), ...list.map((d) => insurerPage(d, groups))]
}

/** One insurance group page: carriers deduped by USDOT across the entities whose NAIC group code a state insurance department document shows. */
export function groupPage(g: TruckingGroup, insurers: TruckingInsurer[] = truckingInsurers()): DataPage {
  const r = recorder(g)
  const { N, P, SUM, PCT, str } = r
  const name = g.group
  const path = groupPath(g.slug)
  const mo = monthLabel(g.last_full_month)
  const pulled = g.pulled_at.slice(0, 10)
  const CI = 'metrics.carriers_insured'
  const ST = 'metrics.states'
  const FM = 'metrics.fleet_mix'
  const EF = 'metrics.ended_filings'
  const TR = 'metrics.trend'
  const states = g.metrics.states.top
  const e = g.metrics.ended_filings
  const srcLine = `Source: FMCSA open data, pulled ${pulled}.`
  const liveStates = new Set(truckingStates().map((x) => x.state))
  const liveSlugs = new Set(insurers.map((x) => x.slug))
  const entityLink = (slug: string | null, label: string) => (slug && liveSlugs.has(slug) ? <a href={insurerPath(slug)} className={LINK}>{label}</a> : label)
  const docs = [...new Map(g.entities.flatMap((x) => x.sources).map((x) => [x.url, x])).values()]

  const bookText = `${name} has ${N(`${CI}.value`)} active trucking carriers on liability filings across its ${N(`${CI}.entity_count`)} counted legal entities, each carrier counted once. That is ${P(`${CI}.share_of_us_pct`)} of the ${N(`${CI}.us_filings`)} active liability filings in the US.`
  const dedupText = `${N(`${CI}.multi_entity_carriers`)} of those carriers have filings at 2 or more ${name} entities, which is why the entity rows below do not add up to the group total. Counted as one insurer, ${name} would rank number ${N('rank_if_one_insurer')} of ${N('insurers_ranked')} insurer names.`
  const stateText = `Its carriers are based in ${N(`${ST}.total_states`)} states (DC counted as one). ${states[0].state_name} holds ${N(`${ST}.top.0.carriers`)} of them, ${P(`${ST}.top.0.pct`)} of all active liability filings in that state, and the top 3 states hold ${P(`${ST}.top3_pct`)} of its carriers.`
  const lede = `${bookText} ${N(`${CI}.multi_entity_carriers`)} carriers sit on 2 or more of its entities, so the entity rows add up to more than this total.`
  const endedText = `In ${mo}, ${N(`${EF}.ended`)} carriers had a liability filing end at a ${name} entity: ${N(`${EF}.cancelled`)} cancelled and ${N(`${EF}.replaced`)} replaced. Of the replaced carriers, ${N(`${EF}.replaced_same_entity`)} stayed on the same entity, ${N(`${EF}.replaced_switched_within_group`)} moved to another ${name} entity and ${N(`${EF}.replaced_left_group`)} left the group. ${N(`${EF}.cancelled_still_in_group`)} of the cancelled carriers still have a ${name} filing today.`
  const wonText = `${N(`${EF}.won.total`)} carriers had a filing from an insurer outside the group end in ${mo} and have a ${name} entity on file today.`
  const smallShare = PCT([`${FM}.bands.0.count`, `${FM}.bands.1.count`], `${FM}.total`)
  const bigCount = SUM([`${FM}.bands.3.count`, `${FM}.bands.4.count`])
  const verifiedLine = `Only entities whose NAIC group code ${str('naic_group_code')} appears in a state insurance department document we read on ${g.verified_on} are counted. Those documents are in the sources list.`
  const named = g.unverified.length

  const faq = [
    { q: `How many trucking companies does ${name} insure?`, a: `${bookText} ${dedupText} Source: FMCSA insurance filings, pulled ${pulled}.` },
    { q: `Which ${name} companies write trucking insurance?`, a: `${N(`${CI}.entity_count`)} legal entities are counted, led by ${str('entities.0.name')} with ${N('entities.0.carriers')} carriers. ${verifiedLine}` },
    { q: `Which states does ${name} write trucking insurance in?`, a: `${stateText} Source: FMCSA insurance filings joined to the company census, pulled ${pulled}.` },
    { q: `How many ${name} trucking policies were cancelled last month?`, a: `${endedText} A filing ending is a record at FMCSA, not always a policy lapse. Source: FMCSA insurance filing history, pulled ${pulled}.` },
    { q: `Where do carriers go when they leave ${name}?`, a: `${N(`${EF}.replaced_left_group`)} replaced carriers in ${mo} left the group. ${e.destinations.length ? `The most common single destination is ${str(`${EF}.destinations.0.insurer`)}, with ${N(`${EF}.destinations.0.count`)} carriers.` : 'No single destination insurer stands out in the file.'} ${N(`${EF}.destinations_multiple`)} carriers now file with more than one other insurer. Source: FMCSA, pulled ${pulled}.` },
    { q: `What is the NAIC group code for ${name}?`, a: `${verifiedLine} ${g.scope_note ?? ''}`.trim() },
  ]

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'book',
      heading: `How many trucking carriers does ${name} insure?`,
      body: (
        <>
          <p>{bookText}</p>
          <p>{dedupText} {srcLine}</p>
        </>
      ),
    },
    {
      id: 'entities',
      heading: `Which ${name} legal entities write trucking insurance?`,
      body: (
        <>
          <p>{verifiedLine}{g.scope_note ? ` ${g.scope_note}` : ''}</p>
          <DataTable
            caption={`${name} legal entities counted in the group, with their NAIC company code, carriers on file and share of the group total. A carrier on two entities appears in both rows and once in the group total. ${srcLine}`}
            columns={['Legal entity', 'NAIC company code', 'Carriers', 'States', 'Top state (carriers)', 'Share of group']}
            numeric={[2, 3, 5]}
            rows={g.entities.map((x, i) => [
              entityLink(x.slug, x.name),
              str(`entities.${i}.naic_company_code`),
              N(`entities.${i}.carriers`),
              N(`entities.${i}.states`),
              `${x.top_state_name} (${N(`entities.${i}.top_state_carriers`)})`,
              P(`entities.${i}.share_of_group_pct`),
            ])}
          />
        </>
      ),
    },
    ...(named === 0
      ? []
      : [
          {
            id: 'named',
            heading: `Which other legal entities carry the ${name} name?`,
            body: (
              <>
                <p>
                  {N('unverified.length')} other legal entity names on FMCSA filings start with {name}. We did not read a state record showing their NAIC group code, so this page makes no group claim for them and does not count them.
                </p>
                <DataTable
                  caption={`${name}-named legal entities not counted in the group totals, with the carriers on their own filings. ${srcLine}`}
                  columns={['Legal entity name', 'Carriers']}
                  numeric={[1]}
                  rows={g.unverified.map((x, i) => [entityLink(x.slug, x.name), N(`unverified.${i}.carriers`)])}
                />
              </>
            ),
          },
        ]),
    {
      id: 'states',
      heading: `Where does ${name} write trucking?`,
      body: (
        <>
          <p>{stateText}</p>
          <BarChart title={`${name} carriers by state, top ${states.length}`} bars={states.map((x, i) => ({ label: x.state, value: g.metrics.states.top[i].carriers }))} />
          <DataTable
            caption={`Top ${states.length} states by ${name} carriers, deduped across entities. Share is the group's carriers over all active liability filings in the state, any insurer. ${srcLine}`}
            columns={['State', 'Carriers', 'Liability filings in the state', 'Share']}
            numeric={[1, 2, 3]}
            rows={states.map((x, i) => [
              liveStates.has(x.state) ? <a key={x.state} href={`/data/trucking/${x.state.toLowerCase()}`} className={LINK}>{x.state_name}</a> : x.state_name,
              N(`${ST}.top.${i}.carriers`), N(`${ST}.top.${i}.state_filings`), P(`${ST}.top.${i}.pct`),
            ])}
          />
        </>
      ),
    },
    {
      id: 'fleet',
      heading: `What size are the fleets ${name} insures?`,
      body: (
        <>
          <p>
            {smallShare} of the {N(`${FM}.total`)} active carriers on {name} entities run 5 or fewer power units. {bigCount} run 21 or more.
          </p>
          <DataTable
            caption={`${name} carriers by power units (trucks, tractors and buses), deduped across entities. ${srcLine}`}
            columns={['Power units', 'Carriers', 'Share of its active carriers']}
            numeric={[1, 2]}
            rows={g.metrics.fleet_mix.bands.map((b, i) => [b.band, N(`${FM}.bands.${i}.count`), P(`${FM}.bands.${i}.pct`)])}
          />
        </>
      ),
    },
    {
      id: 'ended',
      heading: `How many ${name} trucking filings ended in ${mo}?`,
      body: (
        <>
          <p>{endedText}</p>
          {e.destinations.length > 0 && (
            <DataTable
              caption={`Where carriers went after leaving ${name} in ${mo}: the one outside insurer on file today. ${N(`${EF}.destinations_multiple`)} carriers now file with more than one other insurer and ${N(`${EF}.replaced_no_active_filing`)} have no active liability filing. ${srcLine}`}
              columns={['Insurer on file today', 'Carriers']}
              numeric={[1]}
              rows={e.destinations.map((x, i) => [str(`${EF}.destinations.${i}.insurer`), N(`${EF}.destinations.${i}.count`)])}
            />
          )}
        </>
      ),
    },
    {
      id: 'won',
      heading: `Which carriers is ${name} winning from other insurers?`,
      body: (
        <>
          <p>{wonText}</p>
          {e.won.sources.length > 0 && (
            <DataTable
              caption={`Insurers outside the group whose filing ended in ${mo} for carriers that now have a ${name} entity on file. ${srcLine}`}
              columns={['Previous insurer', 'Carriers']}
              numeric={[1]}
              rows={e.won.sources.map((x, i) => [str(`${EF}.won.sources.${i}.insurer`), N(`${EF}.won.sources.${i}.count`)])}
            />
          )}
        </>
      ),
    },
    {
      id: 'trend',
      heading: `How has the number of ${name} filings ending changed by month?`,
      body: (
        <>
          <p>
            {N(`${TR}.total`)} carrier filings ended from {monthLabel(g.metrics.trend.dense_from)} to {mo}. The history file is dense only from about {monthLabel(g.metrics.trend.dense_from)}, so this is five months, not a long series.
          </p>
          <BarChart title={`${name} carriers with a filing ended by month, ${monthShort(g.metrics.trend.months[0].month)} to ${monthShort(g.last_full_month)}`} bars={g.metrics.trend.months.map((m) => ({ label: monthShort(m.month), value: m.ended }))} />
          <DataTable
            caption={`Carriers with a liability filing ended by month. ${srcLine}`}
            columns={['Month', 'Carriers', 'Cancelled', 'Replaced']}
            numeric={[1, 2, 3]}
            rows={g.metrics.trend.months.map((m, i) => [monthLabel(m.month), N(`${TR}.months.${i}.ended`), N(`${TR}.months.${i}.cancelled`), N(`${TR}.months.${i}.replaced`)])}
          />
        </>
      ),
    },
    {
      id: 'agency',
      heading: `What this means for a commercial agency writing trucking against ${name}`,
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              One name, several filings. {N(`${CI}.multi_entity_carriers`)} carriers sit on 2 or more {name} entities, so a quote request can meet the same company under a different legal name. Check the entity table before you treat two filings as two prospects.
            </li>
            <li>
              Where it is concentrated, it is on record. {P(`${ST}.top3_pct`)} of its carriers sit in {states.slice(0, 3).map((x) => x.state_name).join(', ')}, and in {states[0].state_name} it holds {P(`${ST}.top.0.pct`)} of filings. Source: the state table above.
            </li>
            <li>
              {smallShare} of its carriers run 5 or fewer power units: small fleets, not fleet accounts.
            </li>
            <li>
              {N(`${EF}.replaced_left_group`)} carriers left {name} on a replaced filing in {mo}, and {N(`${EF}.cancelled_no_active_filing`)} cancelled carriers have no active liability filing today. Each recently had its coverage come up for decision.
            </li>
          </ul>
          <p>
            Turning a public list like this into booked producer calendars is what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For timing on accounts already written elsewhere, see{' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other insurers are in the{' '}
            <a href={HUB_PATH} className={LINK}>trucking insurer data</a> hub.
          </p>
        </>
      ),
    },
    {
      id: 'method',
      heading: `How was this ${name} group data built?`,
      body: (
        <>
          <p>
            Every number comes from FMCSA open data on data.transportation.gov, pulled {pulled} UTC. Download them all as{' '}
            <a href={`${path}.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset ids and pull time.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Group membership: a legal entity is counted only if a state insurance department document shows its NAIC group code ({str('naic_group_code')}). The documents are in the sources list, read on {g.verified_on}. FMCSA spells some names differently from the department record, and the match is on the name.</li>
            <li>Carriers insured: active BMC-91 and BMC-91X filings with insurance type liability (c5y8-a4uz), excess layers dropped. A carrier with filings at several group entities is counted once, by USDOT number. State comes from the census (az4n-8mr2).</li>
            <li>Fleet size: power units from the census for those carriers that are active with common or contract authority in force (6eyk-hxee).</li>
            <li>Filings ended: liability filings in the history file (3uet-3z4i) whose cancellation effective date falls in {mo} at any counted entity, compared with the carrier&apos;s current active filings. A switch to another counted entity is staying in the group.</li>
            <li>Won: carriers with a filing from an insurer outside the group that ended in {mo} and whose current active filings include a counted entity.</li>
          </ul>
          <p>
            Caveats. Insurance filings exist only for carriers with operating authority, so private fleets and intrastate-only carriers are not here. A filing ending is a record at FMCSA, not always a lapse. The group total counts only the entities listed above, so it is a floor. The history file is dense only from about {monthLabel(g.metrics.trend.dense_from)}. The group code is the code a legal entity files under at the NAIC. It says nothing about who holds the entity&apos;s shares or members&apos; interests.
          </p>
        </>
      ),
    },
  ]

  const title = `${name} group trucking insurance: carriers and states`.length <= 60 ? `${name} group trucking insurance: carriers and states` : `${name} group trucking insurance`
  const description = `${fi(g.metrics.carriers_insured.value)} trucking carriers across ${name} entities, counted once: states, fleet size and filings ended in ${mo}. FMCSA data.`
  const PAGE: SitePage = {
    path, title, description: description.length <= 160 ? description : `${fi(g.metrics.carriers_insured.value)} trucking carriers across ${name} entities, counted once. FMCSA data.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: `${name.toLowerCase()} trucking insurance`,
  }
  const lastDay = new Date(Date.UTC(Number(g.last_full_month.slice(0, 4)), Number(g.last_full_month.slice(5, 7)), 0)).toISOString().slice(0, 10)
  const dataset = {
    '@type': 'Dataset',
    name: `${name} group trucking carriers, entities, states, fleet size and liability filing changes, FMCSA open data`,
    description: `Carriers on active liability filings across ${name} legal entities counted once, their states and fleet size, filings ended and carriers won in ${mo}, from FMCSA open data pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    datePublished: '2026-12-14',
    dateModified: pulled,
    temporalCoverage: `${g.metrics.trend.months[0].month}-01/${lastDay}`,
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    isBasedOn: [...SOURCE_LINKS.map((x) => x.url), ...docs.map((x) => x.url)],
    keywords: ['trucking', 'FMCSA', 'commercial auto liability', 'BMC-91X', 'NAIC group code', name],
    variableMeasured: ['carriers insured, deduped across entities', 'share of liability filings by state', 'fleet size', 'liability filings ended', 'carriers won from other insurers'],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${path}.csv` }],
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: `Trucking insurer group data, ${name}`,
    h1: `${name} group trucking insurance: carriers insured across its legal entities`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${name} group trucking data`,
    sources: [...SOURCE_LINKS, ...docs],
    published: '2026-12-14',
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Trucking insurer data', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${CI}.value`, `${CI}.multi_entity_carriers`, `${ST}.top.0.pct`, `${EF}.ended`, `${EF}.won.total`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

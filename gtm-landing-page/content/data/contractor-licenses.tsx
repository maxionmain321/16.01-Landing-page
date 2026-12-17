import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { DataTable, BarChart } from '@/components/answer/DataTable'
import { SITE_URL } from '@/content/about'
import { LICENSES_PATH, licenseStates, licenseStatePath, licenseCsvPath, monthLabel, monthShort, type LicenseState } from '@/lib/licenses-data'
import { LICENSE_URL } from '@/content/research/insurance-agency-ai-shelf'

/**
 * /data/contractor-licenses and /data/contractor-licenses/<state> (MAX-738). Every number is read from
 * content/data/contractor-licenses/<st>.json through the recorder below, so test/data-contractor-licenses.test.tsx can prove each
 * one equals the JSON. Which sections a state gets follows what its board publishes: no issue date means no new-licence section,
 * no bond or insurance fields means no requirements section. No Maxionlabs price, rate, term, client or licensee name appears.
 */

const LINK = 'underline underline-offset-2'
export const HUB_PATH = LICENSES_PATH

/** A number shown on a page: where it came from in the JSON (path), or how it was derived from other paths. */
export type Claim = { path: string; value: number; text: string; op?: 'sum' | 'pct' | 'usd'; parts?: string[]; of?: string }

const fi = (v: number) => v.toLocaleString('en-US')
const fp = (v: number) => `${v.toFixed(1)}%`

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
    USD: (p: string) => { const v = num(p); const t = `${fi(v)} dollars`; claims.push({ path: p, value: v, text: t, op: 'usd' }); return t },
    SUM: (parts: string[]) => { const v = parts.reduce((a, p) => a + num(p), 0); const t = fi(v); claims.push({ path: `sum:${parts.join('+')}`, value: v, text: t, op: 'sum', parts }); return t },
    PCT: (parts: string[], of: string) => {
      const v = Math.round((1000 * parts.reduce((a, p) => a + num(p), 0)) / num(of)) / 10
      const t = fp(v)
      claims.push({ path: `pct:${parts.join('+')}/${of}`, value: v, text: t, op: 'pct', parts, of })
      return t
    },
  }
}

export type DataPage = { path: string; PAGE: SitePage; CONTENT: AnswerPageProps; claims: Claim[]; headline: string[] }

const dateOf = (d: LicenseState) => d.pulled_at.slice(0, 10)
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

const sourceLinks = (d: LicenseState) => d.board.sources

export function statePage(d: LicenseState): DataPage {
  const r = recorder(d)
  const { N, P, USD, SUM, PCT, str } = r
  const name = d.state_name
  const noun = d.board.noun
  const unit = d.board.unit
  const path = licenseStatePath(d.state)
  const pulled = dateOf(d)
  const mo = monthLabel(d.last_full_month)
  const A = 'metrics.active'
  const NW = 'metrics.new'
  const EX = 'metrics.expiring'
  const PL = 'metrics.places'
  const BD = 'metrics.bond'
  const IN = 'metrics.insurance'
  const FL = 'metrics.flag'
  const m = d.metrics
  const srcLine = `Source: ${d.board.name}, pulled ${pulled}.`
  const classes = m.active.classes
  const place = m.places.kind

  const activeText = `${name} has ${N(`${A}.value`)} active ${noun} on the ${d.board.name} file, spread over ${N(`${A}.class_count`)} classes. The most common is ${str(`${A}.classes.0.label`)} at ${P(`${A}.classes.0.pct`)}.`
  const expText = `${N(`${EX}.total`)} of them (${P(`${EX}.pct_of_active`)}) expire within ${N(`${EX}.window_days`)} days of ${pulled}: ${N(`${EX}.buckets.0.count`)} in the next 30 days, ${N(`${EX}.buckets.1.count`)} in days 31 to 60 and ${N(`${EX}.buckets.2.count`)} in days 61 to 90.`
  const newText = m.new
    ? `${N(`${NW}.last_full_month.count`)} ${unit} carry an issue date in ${mo}, and ${N(`${NW}.total`)} in the last 12 full months against ${N(`${NW}.prior_total`)} in the 12 months before that.`
    : ''
  const lede = `${name} has ${N(`${A}.value`)} active ${noun} on the ${d.board.name} file. ${N(`${EX}.total`)} (${P(`${EX}.pct_of_active`)}) expire within ${N(`${EX}.window_days`)} days of ${pulled}.${m.new ? ` ${N(`${NW}.last_full_month.count`)} were issued in ${mo}.` : ` The most common class is ${str(`${A}.classes.0.label`)} at ${P(`${A}.classes.0.pct`)}.`}`

  const placeText = `${N(`${PL}.distinct`)} ${place === 'county' ? 'counties' : 'cities'} appear on the records. ${str(`${PL}.top.0.place`)} ${place === 'county' ? 'County ' : ''}leads with ${N(`${PL}.top.0.count`)} (${P(`${PL}.top.0.pct`)}).`
  const insText = m.insurance?.insurers?.length
    ? `${N(`${IN}.reporting`)} licences show a liability policy. ${str(`${IN}.insurers.0.name`)} is named on ${N(`${IN}.insurers.0.count`)} of them (${P(`${IN}.insurers.0.pct`)}), across ${N(`${IN}.distinct_insurers`)} insurer names. ${N(`${IN}.expiring_90d`)} of those policies expire within ${N(`${EX}.window_days`)} days.`
    : ''

  const faq: { q: string; a: string }[] = [
    { q: `How many licensed contractors are there in ${name}?`, a: `${activeText} Counts are records on the ${d.board.name} public file, pulled ${pulled}. One business can hold more than one record.` },
    { q: `How many ${noun} expire soon in ${name}?`, a: `${expText} Source: ${d.board.name}, pulled ${pulled}.` },
    { q: `What is the most common contractor licence type in ${name}?`, a: `${str(`${A}.classes.0.label`)} is the most common class with ${N(`${A}.classes.0.count`)} records (${P(`${A}.classes.0.pct`)}), then ${str(`${A}.classes.1.label`)} with ${N(`${A}.classes.1.count`)} (${P(`${A}.classes.1.pct`)}). Source: ${d.board.name}, pulled ${pulled}.` },
  ]
  if (m.new) faq.push({ q: `How many new contractor licences were issued in ${name} in ${mo}?`, a: `${newText} Licences issued and since lapsed are not in the file, so each month reads as a floor. Source: ${d.board.name}, pulled ${pulled}.` })
  else faq.push({ q: `Where are ${name} licensed contractors based?`, a: `${placeText} Source: ${d.board.name}, pulled ${pulled}.` })
  if (m.bond) faq.push({ q: `What bond do ${name} contractors have to carry?`, a: `The median bond on the ${N(`${BD}.reporting`)} licences that publish one is ${USD(`${BD}.median`)}. The most common amount is ${USD(`${BD}.top.0.amount`)} on ${N(`${BD}.top.0.count`)} licences (${P(`${BD}.top.0.pct`)}). Source: ${d.board.name}, pulled ${pulled}.` })
  else if (m.insurance?.insurers?.length) faq.push({ q: `Who insures ${name} contractors?`, a: `${insText} Source: ${d.board.name}, pulled ${pulled}.` })
  else if (m.flag) faq.push({ q: `How many ${name} public work contractors report workers compensation?`, a: `${P(`${FL}.pct`)} of the ${N(`${FL}.reporting`)} registrations state a Workers' Compensation Board employer number. Source: ${d.board.name}, pulled ${pulled}.` })
  else faq.push({ q: `Where are ${name} licensed contractors based?`, a: `${placeText} Source: ${d.board.name}, pulled ${pulled}.` })
  faq.push({ q: `Where does this ${name} contractor licence data come from?`, a: `The ${d.board.name} public licence file, pulled ${pulled}. Definitions and caveats are in the method section below and every number is in the CSV download.` })

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'active',
      heading: `How many contractors are licensed in ${name}?`,
      body: (
        <>
          <p>{activeText}</p>
          <DataTable
            caption={`Active ${noun} in ${name} by class, top ${classes.length}. ${srcLine}`}
            columns={['Rank', 'Class', 'Active records', 'Share']}
            numeric={[0, 2, 3]}
            rows={classes.map((c, i) => [String(i + 1), c.label, N(`${A}.classes.${i}.count`), P(`${A}.classes.${i}.pct`)])}
          />
        </>
      ),
    },
  ]
  if (m.new) {
    sections.push({
      id: 'new',
      heading: `How many new contractor licences does ${name} issue each month?`,
      body: (
        <>
          <p>{newText}</p>
          <BarChart title={`${name} ${unit} by issue month, ${monthShort(m.new.months[0].month)} to ${monthShort(d.last_full_month)}`} bars={m.new.months.map((x) => ({ label: monthShort(x.month), value: x.count }))} />
          <DataTable
            caption={`${name} records by issue month, last 12 full months. ${srcLine}`}
            columns={['Month', 'Records issued']}
            numeric={[1]}
            rows={m.new.months.map((x, i) => [monthLabel(x.month), N(`${NW}.months.${i}.count`)])}
          />
          <DataTable
            caption={`Classes with the most records issued in the same 12 months. ${srcLine}`}
            columns={['Class', 'Records issued']}
            numeric={[1]}
            rows={m.new.top_classes.map((x, i) => [x.label, N(`${NW}.top_classes.${i}.count`)])}
          />
        </>
      ),
    })
  }
  sections.push({
    id: 'expiring',
    heading: `How many ${name} contractor licences expire in the next 90 days?`,
    body: (
      <>
        <p>{expText}</p>
        <DataTable
          caption={`Active records by days until expiration, from ${pulled}. ${srcLine}`}
          columns={['Window', 'Records expiring']}
          numeric={[1]}
          rows={m.expiring.buckets.map((b, i) => [b.label, N(`${EX}.buckets.${i}.count`)])}
        />
        <DataTable
          caption={`Classes with the most records expiring in the window. ${srcLine}`}
          columns={['Class', 'Records expiring']}
          numeric={[1]}
          rows={m.expiring.top_classes.map((x, i) => [x.label, N(`${EX}.top_classes.${i}.count`)])}
        />
      </>
    ),
  })
  sections.push({
    id: 'places',
    heading: `Which ${place === 'county' ? 'counties' : 'cities'} in ${name} have the most licensed contractors?`,
    body: (
      <>
        <p>{placeText}</p>
        <DataTable
          caption={`Top ${m.places.top.length} ${place === 'county' ? 'counties' : 'cities'} by active records, ${name}. ${srcLine}`}
          columns={['Rank', place === 'county' ? 'County' : 'City', 'Active records', 'Share']}
          numeric={[0, 2, 3]}
          rows={m.places.top.map((x, i) => [String(i + 1), x.place, N(`${PL}.top.${i}.count`), P(`${PL}.top.${i}.pct`)])}
        />
      </>
    ),
  })
  if (m.bond || m.insurance || m.flag) {
    sections.push({
      id: 'requirements',
      heading: `What bond and insurance do ${name} contractors carry?`,
      body: (
        <>
          <p>{srcLine}</p>
          {m.bond && (
            <>
              <p>
                {N(`${BD}.reporting`)} licences publish a bond. The median is {USD(`${BD}.median`)}.
              </p>
              <DataTable
                caption={`Most common bond amounts on ${name} licences. ${srcLine}`}
                columns={['Bond amount (dollars)', 'Licences', 'Share']}
                numeric={[1, 2]}
                rows={m.bond.top.map((x, i) => [N(`${BD}.top.${i}.amount`), N(`${BD}.top.${i}.count`), P(`${BD}.top.${i}.pct`)])}
              />
            </>
          )}
          {m.insurance?.top && m.insurance.reporting !== undefined && (
            <>
              <p>
                {N(`${IN}.reporting`)} licences publish a liability insurance limit. The median is {USD(`${IN}.median`)}.
              </p>
              <DataTable
                caption={`Most common liability limits on ${name} licences. ${srcLine}`}
                columns={['Limit (dollars)', 'Licences', 'Share']}
                numeric={[1, 2]}
                rows={m.insurance.top.map((x, i) => [N(`${IN}.top.${i}.amount`), N(`${IN}.top.${i}.count`), P(`${IN}.top.${i}.pct`)])}
              />
            </>
          )}
          {m.insurance?.insurers && m.insurance.insurers.length > 0 && (
            <>
              <p>{insText}</p>
              <DataTable
                caption={`Insurer names on ${name} contractor liability policies, top ${m.insurance.insurers.length}. Names are shown as the board spells them, with no merging of related companies. ${srcLine}`}
                columns={['Rank', 'Insurer on the record', 'Policies', 'Share']}
                numeric={[0, 2, 3]}
                rows={m.insurance.insurers.map((x, i) => [String(i + 1), x.name, N(`${IN}.insurers.${i}.count`), P(`${IN}.insurers.${i}.pct`)])}
              />
            </>
          )}
          {m.flag && (
            <p>
              {P(`${FL}.pct`)} of the {N(`${FL}.reporting`)} registrations state a Workers&apos; Compensation Board employer number ({N(`${FL}.count`)} registrations).
            </p>
          )}
        </>
      ),
    })
  }

  const agency: React.ReactNode[] = []
  agency.push(<li key="pool">The pool is {N(`${A}.value`)} active records and {P(`${A}.classes.0.pct`)} of them are {lower(str(`${A}.classes.0.label`))}. That class decides which general liability and workers compensation rates you quote most.</li>)
  agency.push(<li key="renew">Renewal timing is public. {N(`${EX}.total`)} records expire within {N(`${EX}.window_days`)} days, {N(`${EX}.buckets.0.count`)} of them in the next 30. A lapsed licence stops a contractor bidding work, so these contractors are making coverage and bond decisions now.</li>)
  if (m.new) agency.push(<li key="new">Supply refills. {N(`${NW}.last_full_month.count`)} records were issued in {mo}. A newly licensed contractor needs liability cover and often a bond before it can pull a job, which makes it an early quote.</li>)
  if (m.bond) agency.push(<li key="bond">Bonds are a line of their own. The median published bond is {USD(`${BD}.median`)}, and {N(`${BD}.reporting`)} licences list one, which is the surety book you can see.</li>)
  if (m.insurance?.insurers && m.insurance.insurers.length > 0) agency.push(<li key="ins">The incumbents are on record. {str(`${IN}.insurers.0.name`)} is named most often, and {N(`${IN}.expiring_90d`)} policies expire in the same {N(`${EX}.window_days`)} day window, each one a renewal someone is quoting.</li>)
  else if (m.insurance?.top) agency.push(<li key="ins">The board publishes a liability limit on {N(`${IN}.reporting`)} licences, with a median of {USD(`${IN}.median`)}. A contractor carrying less than the common limit is a coverage conversation.</li>)
  if (m.flag) agency.push(<li key="wc">{P(`${FL}.pct`)} of registrations state a workers compensation employer number, so the remainder are worth a question about how they cover their crews.</li>)

  sections.push({
    id: 'agency',
    heading: `What this means for a commercial agency writing contractors in ${name}`,
    body: (
      <>
        <p>Every figure below comes from the tables above. {srcLine}</p>
        <ul className="list-disc pl-5 flex flex-col gap-2">{agency}</ul>
        <p>
          Turning a public list like this into booked producer calendars is what{' '}
          <a href="/commercial-insurance-appointment-setting" className={LINK}>commercial insurance appointment setting</a> does. For timing on accounts already written elsewhere, see{' '}
          <a href="/win-commercial-accounts-before-renewal" className={LINK}>how to win commercial accounts before renewal</a>. Other states are in the{' '}
          <a href={HUB_PATH} className={LINK}>contractor licence data by state</a> hub.
        </p>
      </>
    ),
  })
  sections.push({
    id: 'method',
    heading: `How was this ${name} data built?`,
    body: (
      <>
        <p>
          Every number comes from the {d.board.name} public file, pulled {pulled} UTC. Download them all as{' '}
          <a href={licenseCsvPath(d.state)} className={LINK} data-testid="csv-link">a CSV</a>. Each row carries its dataset ids and pull time.
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>What is counted: {m.active.query}. Only aggregates are kept, never a business or person name.</li>
          <li>Expiring: active records whose expiration date is 0 to {m.expiring.window_days} days after the pull date.</li>
          {m.new ? <li>Issued: records grouped by their issue date. Licences issued and since lapsed are not in the file, so each month is a floor and older months lose more.</li> : <li>This board&apos;s file has no issue date, so there is no new licence count for {name}.</li>}
          {(m.bond || m.insurance) && <li>Bond and insurance: amounts, insurers and policy dates exactly as the board publishes them on the licence. A blank field is not counted.</li>}
        </ul>
        <p>
          Caveats. One business can hold several records. The file shows what the board holds today, and records change daily. A licence class is the board&apos;s own label, and classes are not comparable between states. A policy date on the record is not always the date the policy renews.
        </p>
      </>
    ),
  })

  const fullTitle = `${name} contractor licenses: active, new and expiring`
  const title = fullTitle.length > 60 ? `${name} contractor licenses by class` : fullTitle
  const descFull = `${fi(m.active.value)} active ${name} ${noun}, ${fi(m.expiring.total)} expiring in ${m.expiring.window_days} days${m.new ? `, ${fi(m.new.last_full_month.count)} issued in ${mo}` : ''}. ${d.board.name} data.`
  const descShort = `${fi(m.active.value)} active ${name} ${noun} by class, ${fi(m.expiring.total)} expiring in ${m.expiring.window_days} days. State licensing board data.`
  const description = descFull.length <= 160 ? descFull : descShort
  const PAGE: SitePage = { path, title, description, kind: 'data', changeFrequency: 'monthly', updated: pulled, targetQuery: `${name.toLowerCase()} contractor licenses` }

  const dataset = {
    '@type': 'Dataset',
    name: `${name} contractor licence counts by class, expiring and issued, ${d.board.name} public file`,
    description: `Active ${noun} by class, expiring in ${m.expiring.window_days} days${m.new ? ', issued by month' : ''}, ${place} counts${m.bond ? ', bond amounts' : ''}${m.insurance ? ', liability insurance' : ''}, from the ${d.board.name} public file pulled ${pulled}.`,
    url: `${SITE_URL}${path}`,
    creator: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
    license: LICENSE_URL,
    datePublished: pulled,
    dateModified: pulled,
    spatialCoverage: { '@type': 'Place', name: `${name}, United States` },
    isBasedOn: [d.board.url],
    keywords: ['contractor license', 'commercial general liability', 'workers compensation', 'surety bond', name],
    variableMeasured: ['active licences by class', 'licences expiring in 90 days', ...(m.new ? ['licences issued by month'] : []), ...(m.bond ? ['bond amount'] : []), ...(m.insurance ? ['liability insurance'] : [])],
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${licenseCsvPath(d.state)}` }],
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: `Contractor licence data, ${name}`,
    h1: `Contractor licenses in ${name}: active, new and expiring`,
    lede,
    sections,
    faq,
    faqHeading: `Questions about ${name} contractor licence data`,
    sources: sourceLinks(d),
    published: pulled,
    updated: pulled,
    authorRole: 'founder',
    path,
    breadcrumbs: [{ name: 'Contractor licence data by state', path: HUB_PATH }],
    extraGraph: [dataset],
  }
  const headline = [`${A}.value`, `${EX}.total`, m.new ? `${NW}.last_full_month.count` : `${PL}.top.0.count`, `${A}.classes.0.pct`]
  return { path, PAGE, CONTENT, claims: r.claims, headline }
}

export function hubPage(states: LicenseState[]): DataPage {
  const first = states[0]
  const r = recorder({ states })
  const pulled = first ? dateOf(first) : ''
  const total = r.SUM(states.map((_, i) => `states.${i}.metrics.active.value`))
  const soon = r.SUM(states.map((_, i) => `states.${i}.metrics.expiring.total`))
  const lede = `Public licence files from state contractor boards: ${total} active records across the states below, ${soon} of them expiring within 90 days of the pull. Each state page has its classes, renewal window and, where the board publishes it, new licences, bonds and insurance. Pick a state or download the CSV.`
  const rows = states.map((s, i) => {
    const b = `states.${i}.metrics`
    return [
      <a key={s.state} href={licenseStatePath(s.state)} className={LINK}>{s.state_name}</a>,
      s.board.noun,
      r.N(`${b}.active.value`),
      r.N(`${b}.expiring.total`),
      `${r.str(`${b}.active.classes.0.label`)} (${r.P(`${b}.active.classes.0.pct`)})`,
    ]
  })
  const faq = [
    { q: 'Where does this contractor licence data come from?', a: `Each state licensing board's own public file: open data portals and board download pages. Data pulled ${pulled}. The source link is on every state page.` },
    { q: 'Which states are covered?', a: 'The states whose board publishes a free file with expiration dates and no sign-up. Each state page says what its file includes. More states are added from the same pull.' },
    { q: 'What counts as an active contractor licence here?', a: 'A record the board lists as in force on the pull date. Each state page states the exact filter, because boards license different things.' },
    { q: 'Can I download the numbers?', a: 'Yes. Each state page links a CSV with every number on the page, its dataset ids and its pull time. The state table below also has a CSV.' },
    { q: 'Are the states comparable?', a: 'Not one to one. Boards license different trades, and some publish bonds, insurance or issue dates and some do not. Compare classes and windows inside a state, not totals across states.' },
  ]
  const PAGE: SitePage = {
    path: HUB_PATH,
    title: 'Contractor license data by state: active and expiring',
    description: `Active contractor licences, renewal windows, new licences, bonds and insurance by state, from each licensing board's public file.`,
    kind: 'data', changeFrequency: 'monthly', updated: pulled,
    targetQuery: 'contractor license data by state',
  }
  const CONTENT: AnswerPageProps = {
    eyebrow: 'Contractor licence data',
    h1: 'Contractor licence data by state',
    lede,
    sections: [
      {
        id: 'states',
        heading: 'Which states publish contractor licence data?',
        body: (
          <>
            <DataTable
              caption={`Active records on each board's public file, and how many expire within 90 days of the pull. Source: state licensing boards, pulled ${pulled}.`}
              columns={['State', 'What the file lists', 'Active records', 'Expiring in 90 days', 'Most common class (share)']}
              numeric={[2, 3]}
              rows={rows}
            />
            <p>
              Download the table as <a href={`${HUB_PATH}/states.csv`} className={LINK} data-testid="csv-link">a CSV</a>. Definitions are on each state page. If you write commercial contractors, see{' '}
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
            <li>Active records by licence class.</li>
            <li>Records expiring in the next 30, 60 and 90 days.</li>
            <li>New licences by month, for states whose file has an issue date.</li>
            <li>Bond amounts and liability insurance, for states whose file publishes them.</li>
            <li>A CSV of every number, with dataset ids and pull time on each row.</li>
          </ul>
        ),
      },
      {
        id: 'method',
        heading: 'How was this contractor data built?',
        body: (
          <p>
            Each state is read from its licensing board&apos;s own public file, pulled {pulled} UTC, with no sign-up. Only counts are kept, never a business or person name. Boards license different trades and publish different fields, so each state page lists its definitions and caveats.
          </p>
        ),
      },
    ],
    faq,
    sources: [...new Map(states.flatMap((s) => s.board.sources).map((x) => [x.url, x])).values()],
    published: pulled,
    updated: pulled,
    authorRole: 'founder',
    path: HUB_PATH,
    extraGraph: [
      { '@type': 'ItemList', itemListElement: states.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${s.state_name} contractor licence data`, url: `${SITE_URL}${licenseStatePath(s.state)}` })) },
    ],
  }
  return { path: HUB_PATH, PAGE, CONTENT, claims: r.claims, headline: [] }
}

/** Empty with no state file; otherwise the hub first, then one page per state file in content/data/contractor-licenses/. */
export function dataPages(): DataPage[] {
  const states = licenseStates()
  return states.length === 0 ? [] : [hubPage(states), ...states.map(statePage)]
}

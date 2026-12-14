/**
 * Writes the Markdown copy of every money page into public/ (public/pricing.md, public/index.md, public/results/<case>.md)
 * so it is served as a static file at <page path>.md. Runs as `prebuild`. The copies are rendered from the same components
 * and content the pages use (lib/markdown/render.tsx), never hand-copied. Generated, gitignored.
 * Bundled with esbuild because the app router refuses to import react-dom/server inside the Next build.
 */
import { build } from 'esbuild'
import { mkdirSync, writeFileSync, rmSync, readFileSync, readdirSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(tmpdir(), `md-bundle-${process.pid}.cjs`)

await build({
  stdin: {
    contents: `export { markdownFor } from './lib/markdown/render'\nexport { MD_PATHS, mdUrlPath } from './lib/markdown/paths'\nexport { truckingStates, csvFor, hubCsv } from './lib/trucking-data'\nexport { benefitsStates, benefitsCsvFor, benefitsHubCsv } from './lib/benefits-data'\nexport { truckingInsurers, truckingGroups, insurerCsvFor, groupCsvFor, insurersHubCsv } from './lib/trucking-insurers-data'\nexport { benefitsCarriers, carrierCsvFor, carriersHubCsv } from './lib/benefits-carriers-data'\nexport { benefitsIndustries, industryCsvFor, industryHubCsv } from './lib/benefits-industry-data'\nexport { licenseStates, licenseCsvFor, licenseHubCsv } from './lib/licenses-data'\nexport { businessCounts, countsCsvFor, countsHubCsv } from './lib/business-counts-data'`,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: out,
  jsx: 'automatic',
  alias: { '@': root },
  logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"production"' },
})

const { markdownFor, MD_PATHS, mdUrlPath, truckingStates, csvFor, hubCsv, benefitsStates, benefitsCsvFor, benefitsHubCsv, truckingInsurers, truckingGroups, insurerCsvFor, groupCsvFor, insurersHubCsv, benefitsCarriers, carrierCsvFor, carriersHubCsv, benefitsIndustries, industryCsvFor, industryHubCsv , licenseStates, licenseCsvFor, licenseHubCsv, businessCounts, countsCsvFor, countsHubCsv } = createRequire(import.meta.url)(out)
rmSync(out, { force: true })

const SITE = 'https://www.maxionlabs.com'
// /llms-full.txt: every Markdown copy in MD_PATHS order, then the committed public/roi.md, each under a URL header line.
const full = []
for (const p of MD_PATHS) {
  const md = markdownFor(p)
  if (!md) throw new Error(`no Markdown for ${p}`)
  const file = join(root, 'public', mdUrlPath(p))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, md)
  full.push(`===== ${SITE}${mdUrlPath(p)} =====\n\n${md.trim()}\n`)
}
full.push(`===== ${SITE}/roi.md =====\n\n${readFileSync(join(root, 'public', 'roi.md'), 'utf8').trim()}\n`)
writeFileSync(
  join(root, 'public', 'llms-full.txt'),
  `# Maxionlabs, full text\n\nEvery Markdown copy of maxionlabs.com in one file, generated at build time from the same content as the pages. Index: ${SITE}/llms.txt\n\n${full.join('\n')}`,
)
// /data/trucking/<st>.csv: every number on a state page (lib/trucking-data.ts csvFor), plus states.csv for the hub. Generated, gitignored.
const csvDir = join(root, 'public', 'data', 'trucking')
mkdirSync(csvDir, { recursive: true })
const states = truckingStates()
for (const d of states) writeFileSync(join(csvDir, `${d.state.toLowerCase()}.csv`), csvFor(d))
writeFileSync(join(csvDir, 'states.csv'), hubCsv(states))
console.log(`trucking data: wrote ${states.length} state CSVs and states.csv to public/data/trucking/`)
// /data/employee-benefits/<st>.csv: same pattern from lib/benefits-data.ts. Generated, gitignored.
const benefitsDir = join(root, 'public', 'data', 'employee-benefits')
mkdirSync(benefitsDir, { recursive: true })
const benefitsList = benefitsStates()
for (const d of benefitsList) writeFileSync(join(benefitsDir, `${d.state.toLowerCase()}.csv`), benefitsCsvFor(d))
writeFileSync(join(benefitsDir, 'states.csv'), benefitsHubCsv(benefitsList))
console.log(`employee benefits data: wrote ${benefitsList.length} state CSVs and states.csv to public/data/employee-benefits/`)
// /data/benefits-carriers/<slug>.csv and /data/employee-benefits/industry/<slug>.csv: same pattern. Generated, gitignored.
const carriersDir = join(root, 'public', 'data', 'benefits-carriers')
const carriersList = benefitsCarriers()
// With no JSON file nothing is written, so the hub CSVs are a 404 like the hubs.
rmSync(carriersDir, { recursive: true, force: true })
if (carriersList.length > 0) {
  mkdirSync(carriersDir, { recursive: true })
  for (const d of carriersList) writeFileSync(join(carriersDir, `${d.carrier_slug}.csv`), carrierCsvFor(d))
  writeFileSync(join(carriersDir, 'carriers.csv'), carriersHubCsv(carriersList))
}
const industryDir = join(root, 'public', 'data', 'employee-benefits', 'industry')
const industryList = benefitsIndustries()
rmSync(industryDir, { recursive: true, force: true })
if (industryList.length > 0) {
  mkdirSync(industryDir, { recursive: true })
  for (const d of industryList) writeFileSync(join(industryDir, `${d.sector_slug}.csv`), industryCsvFor(d))
  writeFileSync(join(industryDir, 'sectors.csv'), industryHubCsv(industryList))
}
console.log(`benefits carriers and industry data: wrote ${carriersList.length} carrier CSVs and ${industryList.length} sector CSVs`)
// /data/trucking-insurers/<slug>.csv: same pattern from lib/trucking-insurers-data.ts, plus insurers.csv for the hub. Generated, gitignored.
const insurersDir = join(root, 'public', 'data', 'trucking-insurers')
const insurersList = truckingInsurers()
const groupsList = truckingGroups()
// With no insurer file nothing is written, so /data/trucking-insurers/insurers.csv is a 404 like the hub.
// Only stale CSVs are removed: the .md copies of the insurer pages were written into this same folder just above, and a recursive rm would delete them (test/link-headers.test.ts).
for (const f of existsSync(insurersDir) ? readdirSync(insurersDir) : []) if (f.endsWith('.csv')) rmSync(join(insurersDir, f), { force: true })
if (insurersList.length > 0) {
  mkdirSync(insurersDir, { recursive: true })
  for (const d of insurersList) writeFileSync(join(insurersDir, `${d.slug}.csv`), insurerCsvFor(d))
  for (const g of groupsList) writeFileSync(join(insurersDir, `${g.slug}.csv`), groupCsvFor(g))
  writeFileSync(join(insurersDir, 'insurers.csv'), insurersHubCsv(insurersList))
}
// /data/contractor-licenses/<st>.csv: same pattern from lib/licenses-data.ts, plus states.csv for the hub. With no state file nothing is written (hub and CSVs are 404s).
// No rmSync of the folder: the per-state .md copies were already written into it above.
const licensesDir = join(root, 'public', 'data', 'contractor-licenses')
const licensesList = licenseStates()
if (licensesList.length > 0) {
  mkdirSync(licensesDir, { recursive: true })
  for (const d of licensesList) writeFileSync(join(licensesDir, `${d.state.toLowerCase()}.csv`), licenseCsvFor(d))
  writeFileSync(join(licensesDir, 'states.csv'), licenseHubCsv(licensesList))
}
// /data/business-counts/<slug>.csv: same pattern from lib/business-counts-data.ts, plus industries.csv for the hub. Only stale CSVs are removed (the .md copies share the folder).
const countsDir = join(root, 'public', 'data', 'business-counts')
const countsList = businessCounts()
for (const f of existsSync(countsDir) ? readdirSync(countsDir) : []) if (f.endsWith('.csv')) rmSync(join(countsDir, f), { force: true })
if (countsList.length > 0) {
  mkdirSync(countsDir, { recursive: true })
  for (const d of countsList) writeFileSync(join(countsDir, `${d.slug}.csv`), countsCsvFor(d))
  writeFileSync(join(countsDir, 'industries.csv'), countsHubCsv(countsList))
}
console.log(`business counts data: wrote ${countsList.length} industry CSVs (and industries.csv when there is one) to public/data/business-counts/`)
console.log(`contractor licenses data: wrote ${licensesList.length} state CSVs (and states.csv when there is one) to public/data/contractor-licenses/`)
console.log(`trucking insurers data: wrote ${insurersList.length} insurer CSVs, ${groupsList.length} group CSVs (and insurers.csv when there is one) to public/data/trucking-insurers/`)
console.log(`markdown copies: wrote ${MD_PATHS.length} files and llms-full.txt (${full.length} sections) to public/`)

// public/llms.txt: every data-page line is GENERATED from the state JSON files, never hand-written (MAX-738 drip publishing: one
// JSON file in, its llms.txt and .md lines out). Three marked regions: the hub lines under Guides, the per-family sections, and the .md list.
// A family with no state file (employee benefits before its first page) writes nothing, so llms.txt never names a page that is not live.
const llmsPath = join(root, 'public', 'llms.txt')
const fill = (txt, name, body) => {
  const a = `<!-- generated:${name} -->`
  const b = `<!-- /generated:${name} -->`
  const i = txt.indexOf(a)
  const j = txt.indexOf(b)
  if (i < 0 || j < i) throw new Error(`public/llms.txt is missing the ${name} markers`)
  return `${txt.slice(0, i + a.length)}\n${body ? `${body}\n` : ''}${txt.slice(j)}`
}
const families = [
  {
    path: '/data/trucking', states, csvDir: 'trucking', slug: (d) => d.state.toLowerCase(), all: 'states.csv', allLabel: 'All states in one table',
    hub: `- Trucking insurer and carrier data by state, active carriers, new carriers, liability insurer share and filings that ended last month, from FMCSA open data (hub, CSV per state): ${SITE}/data/trucking`,
    head: '## Trucking data by state\nEach page carries numbers built from FMCSA open data (carriers with operating authority, liability insurer share, new carriers, filings ended last month, fleet size mix), with a CSV of every number on the page.',
    line: (d) => `- ${d.state_name} trucking carriers, who insures them, new carriers and filings that ended: ${SITE}/data/trucking/${d.state.toLowerCase()} (CSV: ${SITE}/data/trucking/${d.state.toLowerCase()}.csv)`,
  },
  {
    path: '/data/employee-benefits', states: benefitsList, csvDir: 'employee-benefits', slug: (d) => d.state.toLowerCase(), all: 'states.csv', allLabel: 'All states in one table',
    hub: `- Employee benefits plan data by state, health and welfare plans filing a Form 5500, renewal months, Schedule A carriers and broker pay, from Department of Labor data (hub, CSV per state): ${SITE}/data/employee-benefits`,
    head: '## Employee benefits data by state\nEach page carries numbers built from the Department of Labor Form 5500 bulk files (health and welfare plans filing, plan size, plan year start month, Schedule A carriers, broker commissions and fees), with a CSV of every number on the page.',
    line: (d) => `- ${d.state_name} employee benefits plans, renewal months, carriers and broker pay: ${SITE}/data/employee-benefits/${d.state.toLowerCase()} (CSV: ${SITE}/data/employee-benefits/${d.state.toLowerCase()}.csv)`,
  },
  {
    path: '/data/trucking-insurers', states: [...groupsList, ...insurersList], csvDir: 'trucking-insurers', slug: (d) => d.slug, all: 'insurers.csv', allLabel: 'All insurers in one table',
    hub: `- Trucking insurers ranked by carriers on file, states, fleet size, filings that ended last month and carriers won, from FMCSA open data (hub, CSV per insurer): ${SITE}/data/trucking-insurers`,
    head: '## Trucking insurer data\nEach page carries numbers built from FMCSA open data for one liability insurer (carriers insured, top states and share of filings, fleet size mix, filings ended last month and where carriers went, carriers won, filings ended by month), with a CSV of every number on the page.',
    line: (d) => d.kind === 'group'
      ? `- ${d.group} insurance group trucking carriers counted once across its legal entities, states, fleet size and filings that ended: ${SITE}/data/trucking-insurers/${d.slug} (CSV: ${SITE}/data/trucking-insurers/${d.slug}.csv)`
      : `- ${d.insurer} trucking carriers, states, fleet size and filings that ended: ${SITE}/data/trucking-insurers/${d.slug} (CSV: ${SITE}/data/trucking-insurers/${d.slug}.csv)`,
  },
  {
    path: '/data/benefits-carriers', states: carriersList, csvDir: 'benefits-carriers', slug: (d) => d.carrier_slug, all: 'carriers.csv', allLabel: 'All carriers in one table',
    hub: `- Benefits carrier data, the insurers ranked by the employee benefits plans they appear on, with their states, plan sizes, renewal months and broker pay, from Department of Labor Form 5500 data (hub, CSV per carrier): ${SITE}/data/benefits-carriers`,
    head: '## Benefits carriers by plans insured\nEach page carries numbers built from the Department of Labor Form 5500 and Schedule A bulk files (plans insured, persons covered, states, plan size, plan year start month, broker commissions and fees), with a CSV of every number on the page.',
    line: (d) => `- ${d.carrier_name.split(' (')[0]} employee benefits plans, states, renewal months and broker pay: ${SITE}/data/benefits-carriers/${d.carrier_slug} (CSV: ${SITE}/data/benefits-carriers/${d.carrier_slug}.csv)`,
  },
  {
    path: '/data/employee-benefits/industry', states: industryList, csvDir: 'employee-benefits/industry', slug: (d) => d.sector_slug, all: 'sectors.csv', allLabel: 'All sectors in one table',
    hub: `- Employee benefits plan data by industry sector, health and welfare plans filing a Form 5500, renewal months, Schedule A carriers, states and broker pay, from Department of Labor data (hub, CSV per sector): ${SITE}/data/employee-benefits/industry`,
    head: '## Employee benefits data by industry\nEach page carries numbers built from the Department of Labor Form 5500 bulk files for one two digit NAICS sector (plans filing, plan size, plan year start month, Schedule A carriers, states, broker commissions and fees), with a CSV of every number on the page.',
    line: (d) => `- ${d.sector_name} employee benefits plans, renewal months, carriers and broker pay: ${SITE}/data/employee-benefits/industry/${d.sector_slug} (CSV: ${SITE}/data/employee-benefits/industry/${d.sector_slug}.csv)`,
  },
  {
    path: '/data/contractor-licenses', states: licensesList, csvDir: 'contractor-licenses', slug: (d) => d.state.toLowerCase(), all: 'states.csv', allLabel: 'All states in one table',
    hub: `- Contractor license data by state, active licences by class, licences expiring in 90 days, new licences, bonds and insurance where the board publishes them, from state licensing board files (hub, CSV per state): ${SITE}/data/contractor-licenses`,
    head: '## Contractor license data by state\nEach page carries numbers built from one state licensing board public file (active licences by class, licences expiring in 90 days, new licences by month, bond and insurance where published), with a CSV of every number on the page.',
    line: (d) => `- ${d.state_name} contractor licenses by class, expiring and new: ${SITE}/data/contractor-licenses/${d.state.toLowerCase()} (CSV: ${SITE}/data/contractor-licenses/${d.state.toLowerCase()}.csv)`,
  },
  {
    path: '/data/business-counts', states: countsList, csvDir: 'business-counts', slug: (d) => d.slug, all: 'industries.csv', allLabel: 'All industries in one table',
    hub: `- Business counts by industry, establishments, employees, payroll per employee and size classes for 20 industries commercial agencies write, from Census County Business Patterns (hub, CSV per industry): ${SITE}/data/business-counts`,
    head: '## Business counts by industry\nEach page carries numbers built from Census County Business Patterns for one industry (establishments, employees, annual payroll, establishments by employee size class, top states), with a CSV of every number on the page.',
    line: (d) => `- ${d.title} business counts, employees, payroll and size classes: ${SITE}/data/business-counts/${d.slug} (CSV: ${SITE}/data/business-counts/${d.slug}.csv)`,
  },
].filter((f) => f.states.length > 0)
// Footer link switch: how many state files each family has. Committed, regenerated on every build, checked by test/data-llms.test.ts.
writeFileSync(join(root, 'content', 'data', 'live-families.json'), `${JSON.stringify({ trucking: states.length, 'employee-benefits': benefitsList.length, 'trucking-insurers': insurersList.length, 'benefits-carriers': carriersList.length, 'benefits-industry': industryList.length, 'contractor-licenses': licensesList.length, 'business-counts': countsList.length }, null, 2)}\n`)
let llms = readFileSync(llmsPath, 'utf8')
llms = fill(llms, 'data-hubs', families.map((f) => f.hub).join('\n'))
llms = fill(
  llms,
  'data-sections',
  families.map((f) => `${f.head}\n${f.states.map(f.line).join('\n')}\n- ${f.allLabel} (CSV): ${SITE}/data/${f.csvDir}/${f.all}\n`).join('\n').trimEnd(),
)
llms = fill(llms, 'data-md', families.flatMap((f) => [f.path, ...f.states.map((d) => `${f.path}/${f.slug(d)}`)]).map((p) => `- ${SITE}${mdUrlPath(p)}`).join('\n'))
writeFileSync(llmsPath, llms)
console.log(`llms.txt: generated data-page lines for ${families.map((f) => `${f.states.length} ${f.csvDir}`).join(', ') || 'no data families'}`)

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { truckingStates } from '@/lib/trucking-data'
import { benefitsStates } from '@/lib/benefits-data'
import { benefitsCarriers } from '@/lib/benefits-carriers-data'
import { benefitsIndustries } from '@/lib/benefits-industry-data'
import { truckingGroups, truckingInsurers } from '@/lib/trucking-insurers-data'
import { licenseStates } from '@/lib/licenses-data'
import { businessCounts } from '@/lib/business-counts-data'
import liveFamilies from '@/content/data/live-families.json'

/**
 * public/llms.txt data-page lines are generated from the state JSON files by scripts/build-markdown.mjs (MAX-738 drip publishing),
 * so a page appears in llms.txt exactly when its JSON file exists: no hand-written line, no line for a page that is not live.
 */
const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
const SITE = 'https://www.maxionlabs.com'

describe('content/data/live-families.json', () => {
  it('counts the state JSON files per family (it switches the footer link)', () => {
    expect(liveFamilies).toEqual({ trucking: truckingStates().length, 'employee-benefits': benefitsStates().length, 'trucking-insurers': truckingInsurers().length, 'benefits-carriers': benefitsCarriers().length, 'benefits-industry': benefitsIndustries().length, 'contractor-licenses': licenseStates().length, 'business-counts': businessCounts().length })
  })
})

describe.each([
  ['trucking', truckingStates()],
  ['employee-benefits', benefitsStates()],
  ['contractor-licenses', licenseStates()],
] as const)('llms.txt data lines for %s', (family, states) => {
  const urls = (txt: string) => new Set([...txt.matchAll(new RegExp(`${SITE}/data/${family}/([a-z]{2})(?:\\.md|\\.csv)?\\b`, 'g'))].map((m) => m[1]))

  it('lists the page, its CSV and its .md copy for every state JSON file, and no other state', () => {
    expect([...urls(llms)].sort()).toEqual(states.map((s) => s.state.toLowerCase()).sort())
    for (const s of states) {
      const st = s.state.toLowerCase()
      for (const u of [`${SITE}/data/${family}/${st} (CSV: ${SITE}/data/${family}/${st}.csv)`, `- ${SITE}/data/${family}/${st}.md`]) expect(llms).toContain(u)
    }
  })

  it('names the hub only when at least one state file exists', () => {
    expect(llms.includes(`${SITE}/data/${family}.md`)).toBe(states.length > 0)
    expect(llms.includes(`: ${SITE}/data/${family}\n`)).toBe(states.length > 0)
  })
})

describe('llms.txt data lines for trucking-insurers', () => {
  const insurers = truckingInsurers()
  const slugs = (txt: string) => new Set([...txt.matchAll(new RegExp(`${SITE}/data/trucking-insurers/([a-z0-9-]+?)(?:\\.md|\\.csv)?(?=[\\s)]|$)`, 'g'))].map((m) => m[1]).filter((s) => s !== 'insurers'))

  it('lists the page, its CSV and its .md copy for every insurer JSON file, and no other insurer', () => {
    const groups = truckingGroups()
    expect([...slugs(llms)].sort()).toEqual([...insurers, ...groups].map((s) => s.slug).sort())
    for (const s of [...insurers, ...groups]) {
      for (const u of [`${SITE}/data/trucking-insurers/${s.slug} (CSV: ${SITE}/data/trucking-insurers/${s.slug}.csv)`, `- ${SITE}/data/trucking-insurers/${s.slug}.md`]) expect(llms).toContain(u)
    }
  })

  it('names the hub only when at least one insurer file exists', () => {
    expect(llms.includes(`${SITE}/data/trucking-insurers.md`)).toBe(insurers.length > 0)
    expect(llms.includes(`: ${SITE}/data/trucking-insurers\n`)).toBe(insurers.length > 0)
  })
})

describe.each([
  ['/data/benefits-carriers', benefitsCarriers().map((c) => c.carrier_slug), 'carriers.csv'],
  ['/data/employee-benefits/industry', benefitsIndustries().map((c) => c.sector_slug), 'sectors.csv'],
] as const)('llms.txt data lines for %s', (path, slugs, table) => {
  const found = (txt: string) => new Set([...txt.matchAll(new RegExp(`${SITE}${path}/([a-z0-9-]+)(?:\\.md|\\.csv)?(?![a-z0-9-])`, 'g'))].map((m) => m[1]).filter((x) => x !== table.replace('.csv', '')))

  it('lists the page, its CSV and its .md copy for every JSON file, and no other', () => {
    expect([...found(llms)].sort()).toEqual([...slugs].sort())
    for (const sl of slugs) for (const u of [`${SITE}${path}/${sl} (CSV: ${SITE}${path}/${sl}.csv)`, `- ${SITE}${path}/${sl}.md`]) expect(llms).toContain(u)
  })

  it('names the hub and its table only when at least one file exists', () => {
    expect(llms.includes(`${SITE}${path}.md`)).toBe(slugs.length > 0)
    expect(llms.includes(`${SITE}${path}/${table}`)).toBe(slugs.length > 0)
  })
})

describe('llms.txt data lines for business-counts', () => {
  const list = businessCounts()
  const slugs = (txt: string) => new Set([...txt.matchAll(new RegExp(`${SITE}/data/business-counts/([a-z0-9-]+?)(?:\\.md|\\.csv)?(?=[\\s)]|$)`, 'g'))].map((m) => m[1]).filter((s) => s !== 'industries'))

  it('lists the page, its CSV and its .md copy for every industry JSON file, and no other industry', () => {
    expect([...slugs(llms)].sort()).toEqual(list.map((s) => s.slug).sort())
    for (const s of list) for (const u of [`${SITE}/data/business-counts/${s.slug} (CSV: ${SITE}/data/business-counts/${s.slug}.csv)`, `- ${SITE}/data/business-counts/${s.slug}.md`]) expect(llms).toContain(u)
  })

  it('names the hub only when at least one industry file exists', () => {
    expect(llms.includes(`${SITE}/data/business-counts.md`)).toBe(list.length > 0)
    expect(llms.includes(`: ${SITE}/data/business-counts\n`)).toBe(list.length > 0)
  })
})

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { truckingStates } from '@/lib/trucking-data'
import { benefitsStates } from '@/lib/benefits-data'
import { truckingInsurers } from '@/lib/trucking-insurers-data'
import { licenseStates } from '@/lib/licenses-data'
import liveFamilies from '@/content/data/live-families.json'

/**
 * public/llms.txt data-page lines are generated from the state JSON files by scripts/build-markdown.mjs (MAX-738 drip publishing),
 * so a page appears in llms.txt exactly when its JSON file exists: no hand-written line, no line for a page that is not live.
 */
const llms = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')
const SITE = 'https://www.maxionlabs.com'

describe('content/data/live-families.json', () => {
  it('counts the state JSON files per family (it switches the footer link)', () => {
    expect(liveFamilies).toEqual({ trucking: truckingStates().length, 'employee-benefits': benefitsStates().length, 'trucking-insurers': truckingInsurers().length, 'contractor-licenses': licenseStates().length })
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
    expect([...slugs(llms)].sort()).toEqual(insurers.map((s) => s.slug).sort())
    for (const s of insurers) {
      for (const u of [`${SITE}/data/trucking-insurers/${s.slug} (CSV: ${SITE}/data/trucking-insurers/${s.slug}.csv)`, `- ${SITE}/data/trucking-insurers/${s.slug}.md`]) expect(llms).toContain(u)
    }
  })

  it('names the hub only when at least one insurer file exists', () => {
    expect(llms.includes(`${SITE}/data/trucking-insurers.md`)).toBe(insurers.length > 0)
    expect(llms.includes(`: ${SITE}/data/trucking-insurers\n`)).toBe(insurers.length > 0)
  })
})

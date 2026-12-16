import { describe, it, expect } from 'vitest'

// Brand-in-title pilot (MAX-738, Max yes 2026-12-16). Wave 1 gets ' | Maxionlabs' now.
// Wave 2 goes live 2026-12-28; the holdout never changes. The home page was skipped in wave 1:
// its title plus the suffix is 71 chars and the site cap is 65 (page-best-practices title-length).
const SUFFIX = ' | Maxionlabs'
const loaders = import.meta.glob('../app/**/page.tsx') as Record<string, () => Promise<any>>

async function titleOf(route: string): Promise<string> {
  const file = route === '/' ? '../app/page.tsx' : `../app${route}/page.tsx`
  const load = loaders[file]
  if (!load) throw new Error(`no app route for ${route}`)
  const mod = await load()
  const t = mod.metadata?.title
  return typeof t === 'string' ? t : (t?.absolute ?? t?.default ?? '')
}

const WAVE1 = [
  '/case-studies',
  '/best',
  '/outsourced-sdr-insurance-agency',
  '/commercial-insurance-leads',
  '/target-list-nobody-to-call',
]
// '/' is skipped by decision (the only version that fits breaks 'qualified sales meetings').
// '/target-list-nobody-to-call' moved to WAVE1 (Max 2026-12-16): 'A target list and nobody to make the phone calls | Maxionlabs' is 61 chars.
const WAVE1_SKIPPED_TOO_LONG = ['/']
const WAVE2 = [
  '/statistics',
  '/research/what-agency-owners-tried-before',
  '/research/why-agency-owners-distrust-appointment-setters',
  '/research/insurance-agency-ai-shelf',
  '/commercial-insurance-appointment-glossary',
  '/cost-per-qualified-meeting-calculator',
]
const HOLDOUT = [
  '/best/appointment-setting-companies-for-employee-benefits-brokers',
  '/best/appointment-setting-companies-for-workers-comp-agencies',
  '/best/cold-calling-companies-for-insurance-agencies',
  '/best/cold-email-agencies-for-insurance-agencies',
  '/best/lead-generation-companies-for-commercial-insurance',
  '/best/lead-generation-companies-for-independent-insurance-agencies',
  '/best/outsourced-sdr-companies-for-insurance-agencies',
  '/best/telemarketing-companies-for-insurance-agencies',
  '/abstrakt-alternative',
  '/getinsureleads-alternative',
  '/lead-orchard-alternative',
  '/leadsurex-alternative',
  '/sets-and-shows-alternative',
  '/aptix-technology-alternative',
  '/cfe-marketing-alternative',
  '/quality-contact-solutions-alternative',
]

describe('brand-in-title pilot', () => {
  it.each(WAVE1)('wave 1 %s ends with the brand and fits the 65 char cap', async (route) => {
    const t = await titleOf(route)
    expect(t.endsWith(SUFFIX)).toBe(true)
    expect(t.length).toBeLessThanOrEqual(65)
  })
  it.each(WAVE1_SKIPPED_TOO_LONG)('%s is skipped (over the cap) and stays unbranded', async (route) => {
    expect((await titleOf(route)).endsWith(SUFFIX)).toBe(false)
  })
  it.each(WAVE2)('wave 2 %s stays unbranded until 2026-12-28', async (route) => {
    expect((await titleOf(route)).endsWith(SUFFIX)).toBe(false)
  })
  it.each(HOLDOUT)('holdout %s stays unbranded', async (route) => {
    expect((await titleOf(route)).endsWith(SUFFIX)).toBe(false)
  })
})

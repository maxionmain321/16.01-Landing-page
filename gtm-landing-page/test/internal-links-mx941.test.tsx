/** MX-941: 14 approved internal links on 10 pages (Max, 2026-12-15). Each pair must exist as a body link with the approved anchor text. */
import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

const loaders: Record<string, () => Promise<{ default: () => React.ReactElement | Promise<React.ReactElement> }>> = {
  'best/appointment-setting-companies-for-employee-benefits-brokers': () => import('../app/best/appointment-setting-companies-for-employee-benefits-brokers/page'),
  'best/appointment-setting-companies-for-workers-comp-agencies': () => import('../app/best/appointment-setting-companies-for-workers-comp-agencies/page'),
  'best/cold-calling-companies-for-insurance-agencies': () => import('../app/best/cold-calling-companies-for-insurance-agencies/page'),
  'best/cold-email-agencies-for-insurance-agencies': () => import('../app/best/cold-email-agencies-for-insurance-agencies/page'),
  'best/lead-generation-companies-for-commercial-insurance': () => import('../app/best/lead-generation-companies-for-commercial-insurance/page'),
  'best/lead-generation-companies-for-independent-insurance-agencies': () => import('../app/best/lead-generation-companies-for-independent-insurance-agencies/page'),
  'best/outsourced-sdr-companies-for-insurance-agencies': () => import('../app/best/outsourced-sdr-companies-for-insurance-agencies/page'),
  'best/telemarketing-companies-for-insurance-agencies': () => import('../app/best/telemarketing-companies-for-insurance-agencies/page'),
  'virtual-assistant-cold-calling-insurance-agency': () => import('../app/virtual-assistant-cold-calling-insurance-agency/page'),
  'abstrakt-alternative': () => import('../app/abstrakt-alternative/page'),
  'commercial-insurance-producer-pay-structure': () => import('../app/commercial-insurance-producer-pay-structure/page'),
  'sets-and-shows-alternative': () => import('../app/sets-and-shows-alternative/page'),
  'cold-email-commercial-insurance-agency': () => import('../app/cold-email-commercial-insurance-agency/page'),
}

const APPT = '/commercial-insurance-appointment-setting'
const GLOSS = '/commercial-insurance-appointment-glossary'
const CFE = '/cfe-marketing-alternative'
const HIRE = '/hire-producer-or-book-meetings'
const SDR = '/outsourced-sdr-insurance-agency'

// [page, target, anchor text]. Link 2 (FAQ answer, plain string prop) is intentionally absent (the FAQ answer cannot hold JSX). The glossary link on abstrakt-alternative is a body link; the template's glossary link is in the related-pages nav.
const LINKS: [string, string, string][] = [
  ['best/appointment-setting-companies-for-employee-benefits-brokers', APPT, 'meeting definition'],
  ['best/appointment-setting-companies-for-workers-comp-agencies', APPT, 'meeting definition'],
  ['best/appointment-setting-companies-for-workers-comp-agencies', HIRE, 'agency with producers to hold every meeting'],
  ['best/cold-calling-companies-for-insurance-agencies', APPT, 'a meeting with a written brief'],
  ['best/cold-email-agencies-for-insurance-agencies', APPT, 'qualified meeting'],
  ['best/lead-generation-companies-for-commercial-insurance', APPT, 'qualified meetings'],
  ['best/lead-generation-companies-for-commercial-insurance', GLOSS, 'Written meeting definition'],
  ['best/lead-generation-companies-for-independent-insurance-agencies', APPT, 'a held meeting with a business owner'],
  ['best/outsourced-sdr-companies-for-insurance-agencies', APPT, 'qualified meeting'],
  ['best/telemarketing-companies-for-insurance-agencies', APPT, 'a result priced as a monthly plan'],
  ['best/telemarketing-companies-for-insurance-agencies', CFE, 'CFE Marketing'],
  ['abstrakt-alternative', GLOSS, 'What counts as qualified'],
  ['virtual-assistant-cold-calling-insurance-agency', HIRE, 'your producers are full'],
  // Held links, unlock 2026-12-19
  ['commercial-insurance-producer-pay-structure', APPT, 'qualified sales meetings'],
  ['sets-and-shows-alternative', APPT, 'a written meeting definition'],
  ['cold-email-commercial-insurance-agency', SDR, 'hire someone to send'],
]

const htmlCache = new Map<string, string>()
async function htmlFor(page: string) {
  if (!htmlCache.has(page)) {
    const Page = (await loaders[page]()).default
    htmlCache.set(page, renderToStaticMarkup(await (Page as () => Promise<React.ReactElement> | React.ReactElement)()))
  }
  return htmlCache.get(page)!
}

describe('MX-941 internal links', () => {
  it.each(LINKS)('%s links %s on "%s"', async (page, target, text) => {
    const html = await htmlFor(page)
    const re = new RegExp(`<a [^>]*href="${target.replace(/\//g, '\\/')}"[^>]*>([^<]*)</a>`, 'g')
    const anchors = [...html.matchAll(re)].map((m) => m[1])
    expect(anchors, `no <a href="${target}"> on ${page}`).toContain(text.replace(/'/g, '&#x27;'))
  })
})

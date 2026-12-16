import type { SitePage } from '@/lib/site-pages'

/**
 * The /best hub (MAX-894, Max approved 2026-12-13 19:34). Plain data with no imports of components, so lib/site-pages.ts,
 * the footer and the tests can read it. Every entry is a page that already exists; the one line under each is that page's own
 * topic and nothing else: no price, no rate, no term, no review count, no ranking word. The set of entries must equal
 * BEST_LINKS plus ALT_LINKS in content/answers/compare-links.ts (test/hubs.test.tsx).
 */

export const BEST_PATH = '/best'
export const BEST_UPDATED = '2026-12-16'

export type BestHubEntry = { path: string; label: string; line: string }
export type BestHubSection = { id: string; heading: string; entries: BestHubEntry[] }

export const BEST_HUB_SECTIONS: BestHubSection[] = [
  {
    id: 'appointment-setting',
    heading: 'Appointment setting',
    entries: [
      {
        path: '/best-appointment-setting-companies-commercial-insurance',
        label: 'Appointment setting companies for commercial insurance agencies',
        line: 'Appointment setting providers for commercial insurance agencies, compared on the same checks.',
      },
      {
        path: '/best/appointment-setting-companies-for-employee-benefits-brokers',
        label: 'Appointment setting companies for employee benefits brokers',
        line: 'The same comparison for brokers who sell group benefits.',
      },
      {
        path: '/best/appointment-setting-companies-for-workers-comp-agencies',
        label: 'Appointment setting companies for workers comp agencies',
        line: 'The same comparison for agencies that sell workers comp.',
      },
    ],
  },
  {
    id: 'lead-generation',
    heading: 'Lead generation',
    entries: [
      {
        path: '/best/lead-generation-companies-for-commercial-insurance',
        label: 'Lead generation companies for commercial insurance',
        line: 'Lead generation providers for commercial insurance agencies, read from their own sites.',
      },
      {
        path: '/best/lead-generation-companies-for-independent-insurance-agencies',
        label: 'Lead generation companies for independent insurance agencies',
        line: 'Lead generation providers compared for independent agencies.',
      },
    ],
  },
  {
    id: 'outreach-and-cold-email',
    heading: 'Outreach and cold email',
    entries: [
      {
        path: '/best/cold-email-agencies-for-insurance-agencies',
        label: 'Cold email agencies for insurance agencies',
        line: 'Providers that run cold email for insurance agencies, compared.',
      },
    ],
  },
  {
    id: 'sdr-and-calling',
    heading: 'SDR and calling',
    entries: [
      {
        path: '/best/outsourced-sdr-companies-for-insurance-agencies',
        label: 'Outsourced SDR companies for insurance agencies',
        line: 'Outsourced SDR providers for insurance agencies, compared.',
      },
      {
        path: '/best/cold-calling-companies-for-insurance-agencies',
        label: 'Cold calling companies for insurance agencies',
        line: 'Cold calling providers for insurance agencies: who dials and whose script runs.',
      },
      {
        path: '/best/telemarketing-companies-for-insurance-agencies',
        label: 'Telemarketing companies for insurance agencies',
        line: 'Telemarketing providers for insurance agencies, compared.',
      },
    ],
  },
  {
    id: 'alternatives',
    heading: 'Alternatives to a named provider',
    entries: [
      { path: '/abstrakt-alternative', label: 'Abstrakt Marketing Group alternative', line: 'What Abstrakt Marketing Group publishes, set next to Maxionlabs.' },
      { path: '/cfe-marketing-alternative', label: 'CFE Marketing Services alternative', line: 'What CFE Marketing Services publishes, and what to ask it in writing.' },
      { path: '/leadsurex-alternative', label: 'LeadSureX alternative', line: 'What LeadSureX publishes, and what to ask it in writing.' },
      { path: '/getinsureleads-alternative', label: 'InsureLeads alternative', line: 'What InsureLeads publishes about its leads, and what to ask a lead vendor.' },
      { path: '/lead-orchard-alternative', label: 'Lead Orchard alternative', line: 'What Lead Orchard publishes, and what to ask it in writing.' },
      { path: '/quality-contact-solutions-alternative', label: 'Quality Contact Solutions alternative', line: 'What Quality Contact Solutions publishes about its insurance work.' },
      { path: '/aptix-technology-alternative', label: 'Aptix Technology alternative', line: 'What Aptix Technology publishes on insurance appointment setting.' },
      { path: '/sets-and-shows-alternative', label: 'Sets and Shows alternative', line: 'What Sets and Shows publishes on plans, refunds and show rate.' },
    ],
  },
]

export const BEST_HUB: SitePage = {
  path: BEST_PATH,
  title: 'Insurance agency provider comparisons | Maxionlabs',
  description:
    'Every Maxionlabs comparison page for insurance agencies, grouped by topic: appointment setting, lead generation, cold email, SDR and calling, and alternatives.',
  kind: 'hub',
  changeFrequency: 'monthly',
  updated: BEST_UPDATED,
}

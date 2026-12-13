/**
 * The "Compare providers" and "Keep reading" link blocks shown at the foot of every /best/ page, the best-companies page and
 * the nine "X alternative" pages (MAX-738, Max 2026-12-13: copy the structure of the pages AI answers cite, keep our facts).
 * Plain data with no imports, so components/answer/AnswerPage.tsx can read it without a circular import.
 */

export type Link = { path: string; label: string }

export const BEST_LINKS: Link[] = [
  { path: '/best-appointment-setting-companies-commercial-insurance', label: 'Appointment setting companies for commercial insurance agencies' },
  { path: '/best/cold-email-agencies-for-insurance-agencies', label: 'Cold email agencies for insurance agencies' },
  { path: '/best/cold-calling-companies-for-insurance-agencies', label: 'Cold calling companies for insurance agencies' },
  { path: '/best/telemarketing-companies-for-insurance-agencies', label: 'Telemarketing companies for insurance agencies' },
  { path: '/best/outsourced-sdr-companies-for-insurance-agencies', label: 'Outsourced SDR companies for insurance agencies' },
  { path: '/best/lead-generation-companies-for-commercial-insurance', label: 'Lead generation companies for commercial insurance' },
  { path: '/best/lead-generation-companies-for-independent-insurance-agencies', label: 'Lead generation companies for independent insurance agencies' },
  { path: '/best/appointment-setting-companies-for-employee-benefits-brokers', label: 'Appointment setting companies for employee benefits brokers' },
  { path: '/best/appointment-setting-companies-for-workers-comp-agencies', label: 'Appointment setting companies for workers comp agencies' },
]

export const ALT_LINKS: Link[] = [
  { path: '/abstrakt-alternative', label: 'Abstrakt Marketing Group alternative' },
  { path: '/cfe-marketing-alternative', label: 'CFE Marketing Services alternative' },
  { path: '/leadsurex-alternative', label: 'LeadSureX alternative' },
  { path: '/getinsureleads-alternative', label: 'InsureLeads alternative' },
  { path: '/lead-orchard-alternative', label: 'Lead Orchard alternative' },
  { path: '/quality-contact-solutions-alternative', label: 'Quality Contact Solutions alternative' },
  { path: '/aptix-technology-alternative', label: 'Aptix Technology alternative' },
  { path: '/sets-and-shows-alternative', label: 'Sets and Shows alternative' },
]

/** Default guides under "Keep reading". Each page shows three, never itself. */
export const GUIDE_LINKS: Link[] = [
  { path: '/commercial-insurance-appointment-setting', label: 'How commercial insurance appointment setting works' },
  { path: '/commercial-insurance-leads', label: 'Are commercial insurance leads worth it' },
  { path: '/cost-per-qualified-meeting-calculator', label: 'What a qualified meeting should cost' },
  { path: '/hire-producer-or-book-meetings', label: 'Hire another producer, or book more meetings' },
]

/** True for the pages that carry the blocks. */
export function hasRelated(path: string | undefined): boolean {
  if (!path) return false
  return BEST_LINKS.some((l) => l.path === path) || ALT_LINKS.some((l) => l.path === path)
}

/** The blocks for one page: its siblings (never itself) and three guides, the page's own first when given. */
export function relatedFor(path: string, keepReading?: Link[]): { compare: Link[]; read: Link[] } {
  const compare = [...BEST_LINKS, ...ALT_LINKS].filter((l) => l.path !== path)
  const read = [...(keepReading ?? []), ...GUIDE_LINKS].filter((l, i, a) => l.path !== path && a.findIndex((x) => x.path === l.path) === i).slice(0, 3)
  return { compare, read }
}

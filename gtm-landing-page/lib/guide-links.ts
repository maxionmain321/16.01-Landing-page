import liveFamilies from '@/content/data/live-families.json'

/**
 * Footer "Guides" links. Kept separate from lib/site-pages.ts because the answer content files import the
 * homepage, which renders the footer (a circular import). test/site-pages.test.tsx asserts this list matches
 * ANSWER_PAGES plus /pricing, so a new page cannot ship without a footer link.
 */
export const GUIDE_LINKS: { path: string; label: string }[] = [
  { path: '/pricing', label: 'Pricing and how it compares' },
  { path: '/commercial-insurance-appointment-setting', label: 'Commercial insurance appointment setting' },
  { path: '/hire-producer-or-book-meetings', label: 'Producer compensation or more meetings?' },
  { path: '/commercial-insurance-leads', label: 'Are commercial insurance leads worth it?' },
  { path: '/why-insurance-agency-stopped-growing', label: 'Why an agency stops growing' },
  { path: '/insurance-agency-valuation', label: 'New business and agency valuation' },
  { path: '/abstrakt-alternative', label: 'Maxionlabs and Abstrakt compared' },
  { path: '/best-appointment-setting-companies-commercial-insurance', label: 'Appointment setting companies compared' },
  { path: '/outsourced-sdr-insurance-agency', label: 'Outsourced SDR for an insurance agency' },
  { path: '/cfe-marketing-alternative', label: 'Maxionlabs vs CFE Marketing Services' },
  { path: '/leadsurex-alternative', label: 'Maxionlabs and LeadSureX compared' },
  { path: '/getinsureleads-alternative', label: 'Maxionlabs and InsureLeads compared' },
  { path: '/lead-orchard-alternative', label: 'Maxionlabs and Lead Orchard compared' },
  { path: '/quality-contact-solutions-alternative', label: 'Maxionlabs vs Quality Contact Solutions' },
  { path: '/aptix-technology-alternative', label: 'Maxionlabs and Aptix Technology compared' },
  { path: '/sets-and-shows-alternative', label: 'Maxionlabs and Sets and Shows compared' },
  { path: '/workers-comp-appointment-setting', label: 'Workers comp appointment setting' },
  { path: '/new-commercial-producer-validation', label: 'New producer validation' },
  { path: '/cost-per-qualified-meeting-calculator', label: 'Cost per qualified meeting calculator' },
  { path: '/commercial-insurance-appointment-glossary', label: 'Appointment setting glossary' },
  { path: '/target-list-nobody-to-call', label: 'A target list and nobody to call' },
  { path: '/appointment-setting-pilot-insurance-agency', label: 'What an appointment setting pilot needs' },
  { path: '/virtual-assistant-cold-calling-insurance-agency', label: 'Why your VA cold calling failed' },
  { path: '/employee-benefits-prospecting-switch-brokers', label: 'Employee benefits prospecting' },
  { path: '/prospecting-when-incumbent-agent-finds-out', label: 'When the incumbent agent finds out' },
  { path: '/owner-top-producer-add-outbound', label: 'Owner is the top producer: add outbound' },
  { path: '/commercial-insurance-producer-pay-structure', label: 'Pay structure for your first producer' },
  { path: '/win-commercial-accounts-before-renewal', label: 'Win commercial accounts before renewal' },
  { path: '/cold-email-commercial-insurance-agency', label: 'Insurance email outreach, step by step' },
  { path: '/best/outsourced-sdr-companies-for-insurance-agencies', label: 'Outsourced SDR companies compared' },
  { path: '/best/lead-generation-companies-for-commercial-insurance', label: 'Commercial insurance lead gen compared' },
  { path: '/best/cold-email-agencies-for-insurance-agencies', label: 'Email outreach agencies compared' },
  { path: '/best/lead-generation-companies-for-independent-insurance-agencies', label: 'Independent agency lead gen compared' },
  { path: '/best/appointment-setting-companies-for-employee-benefits-brokers', label: 'Benefits appointment setting compared' },
  { path: '/best/appointment-setting-companies-for-workers-comp-agencies', label: 'Workers comp appointment setting compared' },
  { path: '/research/insurance-agency-ai-shelf', label: 'AI shelf: which companies AI tools name' },
  { path: '/research/what-agency-owners-tried-before', label: 'What owners tried before: 25 calls' },
  { path: '/research/why-agency-owners-distrust-appointment-setters', label: 'Why owners distrust appointment setters' },
  { path: '/data/trucking', label: 'Trucking insurer data by state' },
  { path: '/best/cold-calling-companies-for-insurance-agencies', label: 'Cold calling companies compared' },
  { path: '/best/telemarketing-companies-for-insurance-agencies', label: 'Telemarketing companies compared' },
  // The benefits hub exists only once its first state JSON file does (drip publisher), so its footer link appears with it, never as a dead link. content/data/live-families.json is written by scripts/build-markdown.mjs (no node:fs here: the footer ships in client bundles).
  ...(liveFamilies['trucking-insurers'] > 0 ? [{ path: '/data/trucking-insurers', label: 'Trucking insurers by carriers on file' }] : []),
  ...(liveFamilies['contractor-licenses'] > 0 ? [{ path: '/data/contractor-licenses', label: 'Contractor license data by state' }] : []),
  ...(liveFamilies['employee-benefits'] > 0 ? [{ path: '/data/employee-benefits', label: 'Benefits plan data by state, Form 5500' }] : []),
]

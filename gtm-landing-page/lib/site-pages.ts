import { marketPages } from './markets'
import { PAGE as appointmentSetting } from '@/content/answers/commercial-insurance-appointment-setting'
import { PAGE as hireProducer } from '@/content/answers/hire-producer-or-book-meetings'
import { PAGE as leads } from '@/content/answers/commercial-insurance-leads'
import { PAGE as about } from '@/content/about'
import { PAGE as reviews } from '@/content/reviews'
import { PAGE as abstrakt } from '@/content/answers/abstrakt-alternative'
import { PAGE as stoppedGrowing } from '@/content/answers/why-insurance-agency-stopped-growing'
import { PAGE as valuation } from '@/content/answers/insurance-agency-valuation'
import { PAGE as bestCompanies } from '@/content/answers/best-appointment-setting-companies'
import { PAGE as outsourcedSdr } from '@/content/answers/outsourced-sdr-insurance-agency'
import { PAGE as cfeAlternative } from '@/content/answers/cfe-marketing-alternative'
import { PAGE as leadsurexAlternative } from '@/content/answers/leadsurex-alternative'
import { PAGE as getInsureLeadsAlternative } from '@/content/answers/getinsureleads-alternative'
import { PAGE as leadOrchardAlternative } from '@/content/answers/lead-orchard-alternative'
import { PAGE as qcsAlternative } from '@/content/answers/quality-contact-solutions-alternative'
import { PAGE as aptixAlternative } from '@/content/answers/aptix-technology-alternative'
import { PAGE as setsAndShowsAlternative } from '@/content/answers/sets-and-shows-alternative'
import { PAGE as workersComp } from '@/content/answers/workers-comp-appointment-setting'
import { PAGE as vaCalling } from '@/content/answers/virtual-assistant-cold-calling-insurance-agency'
import { PAGE as benefitsProspecting } from '@/content/answers/employee-benefits-prospecting-switch-brokers'
import { PAGE as producerValidation } from '@/content/answers/new-commercial-producer-validation'
import { PAGE as costPerMeeting } from '@/content/answers/cost-per-qualified-meeting-calculator'
import { PAGE as appointmentGlossary } from '@/content/answers/commercial-insurance-appointment-glossary'
import { PAGE as targetList } from '@/content/answers/target-list-nobody-to-call'
import { PAGE as pilot } from '@/content/answers/appointment-setting-pilot-insurance-agency'
import { PAGE as prospectingIncumbent } from '@/content/answers/prospecting-when-incumbent-agent-finds-out'
import { PAGE as ownerTopProducer } from '@/content/answers/owner-top-producer-add-outbound'
import { PAGE as producerPay } from '@/content/answers/commercial-insurance-producer-pay-structure'
import { PAGE as winBeforeRenewal } from '@/content/answers/win-commercial-accounts-before-renewal'
import { PAGE as coldEmailAgency } from '@/content/answers/cold-email-commercial-insurance-agency'
import { PAGE as bestOutsourcedSdr } from '@/content/answers/best-outsourced-sdr-companies'
import { PAGE as bestLeadGeneration } from '@/content/answers/best-lead-generation-companies-commercial-insurance'
import { BEST_PAGES } from '@/content/answers/best-pages'
import { PAGE as aiShelf } from '@/content/research/insurance-agency-ai-shelf'
import { PAGE as triedBefore } from '@/content/research/what-agency-owners-tried-before'
import { PAGE as distrustSetters } from '@/content/research/why-agency-owners-distrust-appointment-setters'
import { STATS_HUB } from '@/content/statistics'
import { PRICING_PAGE } from '@/content/answers/pricing'
import { RESULTS_HUB, caseStudyPages } from '@/content/case-studies'
import { BEST_HUB } from '@/content/best-hub'
import { PRIVACY_PAGE, TERMS_PAGE } from '@/content/legal'
import { dataPages as truckingDataPages } from '@/content/data/trucking'
import { dataPages as benefitsDataPages } from '@/content/data/employee-benefits'
import { dataPages as carriersDataPages } from '@/content/data/benefits-carriers'
import { dataPages as industryDataPages } from '@/content/data/benefits-industry'
import { dataPages as insurerDataPages } from '@/content/data/trucking-insurers'
import { dataPages as licenseDataPages } from '@/content/data/contractor-licenses'
import { dataPages as countsDataPages } from '@/content/data/business-counts'

export type SitePage = {
  path: string
  title: string
  description: string
  /** `data` is the /data/trucking hub and every /data/trucking/<state> page (content/data/trucking.tsx), built from JSON. */
  /** `results` is the /case-studies hub and every /case-studies/<slug> case study (content/case-studies/). */
  kind: 'home' | 'answer' | 'market' | 'tool' | 'about' | 'results' | 'data' | 'research' | 'hub'
  changeFrequency: 'weekly' | 'monthly'
  /** ISO date the page content last changed (the Article dateModified). Sitemap lastmod; pages without one take the build date. */
  updated?: string
  /** Answer pages only: the query this page is built for. Must be a content/search-targets.ts entry (test/seo-gates). */
  targetQuery?: string
}

/** Every public route lives here. The sitemap, llms.txt and the footer links read this list, so nothing is orphaned. */
export const STATIC_PAGES: SitePage[] = [
  {
    path: '/',
    title: 'Qualified sales meetings for commercial insurance agencies',
    description: 'Qualified sales meetings with commercial P&C and benefits owners, held live with your producers.',
    kind: 'home',
    changeFrequency: 'weekly',
  },
  {
    path: '/roi',
    title: 'ROI calculator',
    description: 'Work out what a qualified sales meeting is worth to your agency.',
    kind: 'tool',
    changeFrequency: 'monthly',
  },
  {
    path: '/pricing',
    title: 'Maxionlabs pricing: from $3,200 a month, how it compares',
    description:
      'Plans start at $3,200 a month, month to month, for 8 qualified sales meetings held. $400 back per miss. Compared with a producer, leads or a setter.',
    kind: 'answer',
    changeFrequency: 'monthly',
    updated: PRICING_PAGE.updated,
  },
]

/** Answer pages own their metadata in content/answers/<route>.tsx; listed here in priority order. */
export const ANSWER_PAGES: SitePage[] = [appointmentSetting, hireProducer, leads, stoppedGrowing, abstrakt, bestCompanies, valuation, outsourcedSdr, cfeAlternative, leadsurexAlternative, getInsureLeadsAlternative, workersComp, producerValidation, costPerMeeting, appointmentGlossary, targetList, pilot, vaCalling, benefitsProspecting, prospectingIncumbent, ownerTopProducer, leadOrchardAlternative, qcsAlternative, aptixAlternative, producerPay, winBeforeRenewal, coldEmailAgency, setsAndShowsAlternative, bestOutsourcedSdr, bestLeadGeneration, ...BEST_PAGES.map((b) => b.PAGE)]

/** The /results hub first, then one row per case study, from the same data the pages render. */
export const RESULTS_PAGES: SitePage[] = [RESULTS_HUB, ...caseStudyPages()]

/** The programmatic data pages (MAX-738): the trucking hub and its state pages, then the employee-benefits hub and its state pages (one page per state JSON file). Not answer pages: no search-targets row, no guide-link per state. */
export const DATA_PAGES: SitePage[] = [...truckingDataPages(), ...benefitsDataPages(), ...carriersDataPages(), ...industryDataPages(), ...insurerDataPages(), ...licenseDataPages(), ...countsDataPages()].map((p) => p.PAGE)

/** Original-data research pages. Not answer pages: no search target, so they sit outside ANSWER_PAGES and the demand gate. */
export const RESEARCH_PAGES: SitePage[] = [aiShelf, triedBefore, distrustSetters]

export function allPages(): SitePage[] {
  return [...STATIC_PAGES, ...ANSWER_PAGES, ...RESEARCH_PAGES, BEST_HUB, STATS_HUB, about, reviews, PRIVACY_PAGE, TERMS_PAGE, ...RESULTS_PAGES, ...DATA_PAGES, ...marketPages()]
}

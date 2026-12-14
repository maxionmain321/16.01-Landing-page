import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactElement } from 'react'
import { htmlToMarkdown } from './html-to-md'
import { CASE_STUDIES, CASE_STUDIES_PATH } from '@/content/case-studies'
import { CaseStudyPage } from '@/components/results/CaseStudyPage'
import { InsuranceHome } from '@/components/home/InsuranceHome'
import { ResultsHub } from '@/components/results/ResultsHub'
import { BestHub } from '@/components/best/BestHub'
import PricingPage from '@/app/pricing/page'
import AboutPage from '@/app/about/page'
import ReviewsPage from '@/app/reviews/page'
import AbstraktPage from '@/app/abstrakt-alternative/page'
import BestPage from '@/app/best-appointment-setting-companies-commercial-insurance/page'
import AppointmentSettingPage from '@/app/commercial-insurance-appointment-setting/page'
import LeadsPage from '@/app/commercial-insurance-leads/page'
import HireProducerPage from '@/app/hire-producer-or-book-meetings/page'
import ValuationPage from '@/app/insurance-agency-valuation/page'
import StoppedGrowingPage from '@/app/why-insurance-agency-stopped-growing/page'
import OutsourcedSdrPage from '@/app/outsourced-sdr-insurance-agency/page'
import CfeAlternativePage from '@/app/cfe-marketing-alternative/page'
import LeadsurexAlternativePage from '@/app/leadsurex-alternative/page'
import GetInsureLeadsAlternativePage from '@/app/getinsureleads-alternative/page'
import LeadOrchardAlternativePage from '@/app/lead-orchard-alternative/page'
import QualityContactSolutionsAlternativePage from '@/app/quality-contact-solutions-alternative/page'
import AptixTechnologyAlternativePage from '@/app/aptix-technology-alternative/page'
import SetsAndShowsAlternativePage from '@/app/sets-and-shows-alternative/page'
import WorkersCompPage from '@/app/workers-comp-appointment-setting/page'
import ProducerValidationPage from '@/app/new-commercial-producer-validation/page'
import CostPerMeetingPage from '@/app/cost-per-qualified-meeting-calculator/page'
import AppointmentGlossaryPage from '@/app/commercial-insurance-appointment-glossary/page'
import TargetListPage from '@/app/target-list-nobody-to-call/page'
import PilotPage from '@/app/appointment-setting-pilot-insurance-agency/page'
import VirtualAssistantPage from '@/app/virtual-assistant-cold-calling-insurance-agency/page'
import BenefitsProspectingPage from '@/app/employee-benefits-prospecting-switch-brokers/page'
import ProspectingIncumbentPage from '@/app/prospecting-when-incumbent-agent-finds-out/page'
import OwnerTopProducerPage from '@/app/owner-top-producer-add-outbound/page'
import ProducerPayPage from '@/app/commercial-insurance-producer-pay-structure/page'
import WinBeforeRenewalPage from '@/app/win-commercial-accounts-before-renewal/page'
import ColdEmailAgencyPage from '@/app/cold-email-commercial-insurance-agency/page'
import BestOutsourcedSdrPage from '@/app/best/outsourced-sdr-companies-for-insurance-agencies/page'
import BestLeadGenerationPage from '@/app/best/lead-generation-companies-for-commercial-insurance/page'
import AiShelfPage from '@/app/research/insurance-agency-ai-shelf/page'
import TriedBeforePage from '@/app/research/what-agency-owners-tried-before/page'
import DistrustSettersPage from '@/app/research/why-agency-owners-distrust-appointment-setters/page'
import StatisticsPage from '@/app/statistics/page'
import { BEST_PAGES } from '@/content/answers/best-pages'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { dataPages as truckingDataPages } from '@/content/data/trucking'
import { dataPages as benefitsDataPages } from '@/content/data/employee-benefits'
import { dataPages as carriersDataPages } from '@/content/data/benefits-carriers'
import { dataPages as industryDataPages } from '@/content/data/benefits-industry'
import { dataPages as insurerDataPages } from '@/content/data/trucking-insurers'
import { dataPages as licenseDataPages } from '@/content/data/contractor-licenses'
import { dataPages as countsDataPages } from '@/content/data/business-counts'

/**
 * Path to the element the live page renders: the same components and content objects, so the Markdown copy cannot
 * drift from the page. Results cases render the same CaseStudyPage the [slug] route renders.
 */
const ELEMENTS: Record<string, () => ReactElement> = {
  '/': () => <InsuranceHome />,
  '/pricing': () => <PricingPage />,
  '/about': () => <AboutPage />,
  '/reviews': () => <ReviewsPage />,
  [CASE_STUDIES_PATH]: () => <ResultsHub />,
  '/best': () => <BestHub />,
  '/abstrakt-alternative': () => <AbstraktPage />,
  '/best-appointment-setting-companies-commercial-insurance': () => <BestPage />,
  '/commercial-insurance-appointment-setting': () => <AppointmentSettingPage />,
  '/commercial-insurance-leads': () => <LeadsPage />,
  '/hire-producer-or-book-meetings': () => <HireProducerPage />,
  '/why-insurance-agency-stopped-growing': () => <StoppedGrowingPage />,
  '/insurance-agency-valuation': () => <ValuationPage />,
  '/outsourced-sdr-insurance-agency': () => <OutsourcedSdrPage />,
  '/cfe-marketing-alternative': () => <CfeAlternativePage />,
  '/leadsurex-alternative': () => <LeadsurexAlternativePage />,
  '/getinsureleads-alternative': () => <GetInsureLeadsAlternativePage />,
  '/lead-orchard-alternative': () => <LeadOrchardAlternativePage />,
  '/quality-contact-solutions-alternative': () => <QualityContactSolutionsAlternativePage />,
  '/aptix-technology-alternative': () => <AptixTechnologyAlternativePage />,
  '/sets-and-shows-alternative': () => <SetsAndShowsAlternativePage />,
  '/workers-comp-appointment-setting': () => <WorkersCompPage />,
  '/new-commercial-producer-validation': () => <ProducerValidationPage />,
  '/cost-per-qualified-meeting-calculator': () => <CostPerMeetingPage />,
  '/commercial-insurance-appointment-glossary': () => <AppointmentGlossaryPage />,
  '/target-list-nobody-to-call': () => <TargetListPage />,
  '/appointment-setting-pilot-insurance-agency': () => <PilotPage />,
  '/virtual-assistant-cold-calling-insurance-agency': () => <VirtualAssistantPage />,
  '/employee-benefits-prospecting-switch-brokers': () => <BenefitsProspectingPage />,
  '/prospecting-when-incumbent-agent-finds-out': () => <ProspectingIncumbentPage />,
  '/owner-top-producer-add-outbound': () => <OwnerTopProducerPage />,
  '/commercial-insurance-producer-pay-structure': () => <ProducerPayPage />,
  '/win-commercial-accounts-before-renewal': () => <WinBeforeRenewalPage />,
  '/cold-email-commercial-insurance-agency': () => <ColdEmailAgencyPage />,
  '/best/outsourced-sdr-companies-for-insurance-agencies': () => <BestOutsourcedSdrPage />,
  '/best/lead-generation-companies-for-commercial-insurance': () => <BestLeadGenerationPage />,
  '/research/insurance-agency-ai-shelf': () => <AiShelfPage />,
  '/research/what-agency-owners-tried-before': () => <TriedBeforePage />,
  '/research/why-agency-owners-distrust-appointment-setters': () => <DistrustSettersPage />,
  '/statistics': () => <StatisticsPage />,
  ...Object.fromEntries(BEST_PAGES.map((b) => [b.path, () => <AnswerPage {...b.CONTENT} />])),
  ...Object.fromEntries([...truckingDataPages(), ...benefitsDataPages(), ...carriersDataPages(), ...industryDataPages(), ...insurerDataPages(), ...licenseDataPages(), ...countsDataPages()].map((p) => [p.path, () => <AnswerPage {...p.CONTENT} />])),
  ...Object.fromEntries(CASE_STUDIES.map((c) => [`${CASE_STUDIES_PATH}/${c.slug}`, () => <CaseStudyPage study={c} />])),
}

/** The static HTML the live page renders for this path (JSON-LD included); the Markdown copy is derived from it. */
export function htmlFor(path: string): string | undefined {
  const el = ELEMENTS[path]
  return el ? renderToStaticMarkup(el()) : undefined
}

export function markdownFor(path: string): string | undefined {
  const el = ELEMENTS[path]
  return el ? htmlToMarkdown(renderToStaticMarkup(el())) : undefined
}

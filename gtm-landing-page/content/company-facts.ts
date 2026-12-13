import { BASED_IN, CLUTCH_REVIEW, FOUNDED, PROFILES } from '@/content/profiles'

/**
 * The "Company facts" block (MAX-917), identical on /about and /reviews. Facts only, every value read from a constant
 * the site already owns (content/profiles.ts: FOUNDED, BASED_IN, PROFILES, CLUTCH_REVIEW; content/about.tsx and the
 * homepage for the founder and who we serve). No prices, terms, guarantees or client names: payment and guarantee
 * wording is undecided (MAX-920) and stays out. References are "on request" only (Max, 2026-12-13).
 */

export const FOUNDER = 'Maksym (Max) Pidvalnyi'
export const WHO_WE_SERVE = 'Independent commercial P&C and employee benefits agencies'

export type CompanyFact = { label: string; value: string; links?: { name: string; url: string }[] }

export const COMPANY_FACTS: CompanyFact[] = [
  { label: 'Founded', value: FOUNDED },
  { label: 'Founder', value: FOUNDER },
  { label: 'Based in', value: BASED_IN },
  { label: 'Who we serve', value: WHO_WE_SERVE },
  { label: 'Verify us', value: '', links: PROFILES.map((p) => ({ name: p.name, url: p.url })) },
]

export const MAXION_RESEARCH_QA = {
  q: 'Is Maxionlabs the same as Maxion Research?',
  a: 'No. Different company, different business.',
}

export const TRUST_QA: { q: string; a: string }[] = [
  {
    q: 'Is Maxionlabs legit?',
    a: `Yes. Maxionlabs is an outsourced outbound agency founded in ${FOUNDED} by Max Pidvalnyi and based in ${BASED_IN}. You can check us on Clutch, G2 and Crunchbase.`,
  },
  { q: 'How new is Maxionlabs?', a: `Maxionlabs was founded in ${FOUNDED}.` },
  { q: 'Who runs Maxionlabs?', a: `${FOUNDER} founded it and runs it. He is the person you talk to on the call.` },
  {
    q: 'What do clients say?',
    a: `Clutch has ${CLUTCH_REVIEW.reviews} review, rated ${CLUTCH_REVIEW.rating} by ${CLUTCH_REVIEW.reviewer.split(', ')[0]} of BlueSteps, dated ${CLUTCH_REVIEW.date}. Client quotes are on the reviews page.`,
  },
  { q: 'Can I talk to a client?', a: 'References on request.' },
  MAXION_RESEARCH_QA,
]

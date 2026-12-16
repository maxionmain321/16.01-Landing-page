import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/outsourced-sdr-insurance-agency'

const TITLE = 'Outsourced SDR for an independent insurance agency | Maxionlabs'
const DESCRIPTION =
  'What an outsourced SDR does for a commercial P&C agency, when it beats hiring one in-house, and five questions to ask a vendor before you pay.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'outsourced SDR for an independent insurance agency',
    'outsourced SDR insurance agency',
    'outsourced sales development for insurance agencies',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function OutsourcedSdrInsuranceAgencyPage() {
  return <AnswerPage {...CONTENT} path="/outsourced-sdr-insurance-agency" />
}

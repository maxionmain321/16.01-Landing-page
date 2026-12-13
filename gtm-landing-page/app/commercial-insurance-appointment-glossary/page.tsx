import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/commercial-insurance-appointment-glossary'

const TITLE = 'Commercial insurance appointment glossary'
const DESCRIPTION =
  'Fourteen terms an agency owner meets when buying meetings, defined the way we use them, from qualified appointment to producer validation.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'commercial insurance appointment glossary',
    'insurance appointment setting terms',
    'commercial insurance appointment definitions',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function CommercialInsuranceAppointmentGlossaryPage() {
  return <AnswerPage {...CONTENT} path="/commercial-insurance-appointment-glossary" />
}

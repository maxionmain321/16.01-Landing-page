import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/commercial-insurance-appointment-setting'

const TITLE = 'Commercial Insurance Appointment Setting Services and Cost'
const DESCRIPTION =
  'Commercial insurance appointment setting services: what a qualified meeting is, the four jobs a vendor must do, and where pricing sits.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'insurance appointment setting services',
    'commercial insurance appointment setting',
    'appointment setting for insurance agencies',
    'insurance agency appointment setting',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function CommercialInsuranceAppointmentSettingPage() {
  return <AnswerPage {...CONTENT} path="/commercial-insurance-appointment-setting" />
}

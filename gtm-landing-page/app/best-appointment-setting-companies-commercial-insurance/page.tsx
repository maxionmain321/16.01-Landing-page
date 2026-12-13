import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/best-appointment-setting-companies'

const TITLE = 'Best Appointment Setting Companies, Commercial Insurance Agencies'
const DESCRIPTION =
  'Seven providers compared for commercial insurance agencies, each read from their own site on 2026-12-13. Written by Maxionlabs, one of the seven.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'best appointment setting company for commercial insurance agencies',
    'appointment setting services for insurance agencies',
    'commercial insurance appointment setting companies',
    'insurance appointment setting cost',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function BestAppointmentSettingCompaniesPage() {
  return <AnswerPage {...CONTENT} />
}

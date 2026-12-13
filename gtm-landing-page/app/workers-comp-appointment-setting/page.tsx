import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/workers-comp-appointment-setting'

const TITLE = PAGE.title
const DESCRIPTION = PAGE.description

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['workers comp appointment setting', 'workers comp appointments for insurance agencies', 'workers comp leads for insurance agencies'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function WorkersCompAppointmentSettingPage() {
  return <AnswerPage {...CONTENT} path="/workers-comp-appointment-setting" />
}

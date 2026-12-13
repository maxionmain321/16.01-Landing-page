import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/virtual-assistant-cold-calling-insurance-agency'

const TITLE = PAGE.title
const DESCRIPTION = PAGE.description

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['virtual assistant cold calling insurance agency', 'VA cold calling did not work', 'insurance agency appointment setting'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function VirtualAssistantColdCallingPage() {
  return <AnswerPage {...CONTENT} path="/virtual-assistant-cold-calling-insurance-agency" />
}

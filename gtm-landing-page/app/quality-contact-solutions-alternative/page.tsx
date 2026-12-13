import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/quality-contact-solutions-alternative'

const TITLE = 'Quality Contact Solutions Pricing and an Alternative'
const DESCRIPTION =
  'What Quality Contact Solutions publishes on price, terms and insurance work, read 2026-12-13, and seven questions to ask it in writing.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['quality contact solutions alternative', 'quality contact solutions pricing', 'quality contact solutions insurance', 'quality contact solutions appointment setting', 'qualitycontactsolutions.com'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function QualityContactSolutionsAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/lead-orchard-alternative'

const TITLE = 'Lead Orchard Pricing, Terms and an Alternative'
const DESCRIPTION =
  'What Lead Orchard publishes on price, terms and replacements, read 2026-12-13, how an insurance-only service differs, and seven questions to ask it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['lead orchard alternative', 'lead orchard pricing', 'lead orchard reviews', 'lead orchard commercial insurance appointments', 'leadorchard.com'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function LeadOrchardAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

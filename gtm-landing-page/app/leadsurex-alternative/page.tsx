import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/leadsurex-alternative'

const TITLE = 'LeadSureX Pricing, Terms and an Alternative'
const DESCRIPTION =
  'What LeadSureX publishes on price, terms and guarantee, read 2026-12-13, how an insurance-only service differs, and seven questions to ask LeadSureX.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['leadsurex alternative', 'leadsurex pricing', 'leadsurex reviews', 'leadsurex commercial insurance appointments', 'leadsurex.com'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function LeadsurexAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

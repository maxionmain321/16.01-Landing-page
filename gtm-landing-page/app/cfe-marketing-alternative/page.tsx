import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/cfe-marketing-alternative'

const TITLE = 'CFE Marketing Services Pricing, Terms and an Alternative'
const DESCRIPTION =
  'What CFE Marketing Services publishes on price, terms and insurance, read 2026-12-13, how an insurance-only service differs, and seven questions to ask CFE.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'cfe marketing services alternative',
    'cfe marketing services pricing',
    'cfe marketing services reviews',
    'cfe marketing services commercial insurance',
    'cfemarketingservices.com',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function CfeMarketingAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

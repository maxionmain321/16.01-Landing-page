import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/abstrakt-alternative'

const TITLE = 'Abstrakt Marketing Group Pricing, Reviews, Alternatives'
const DESCRIPTION =
  'What Abstrakt costs for a commercial insurance agency, what the public reviews say, and an insurance-only alternative. Read live 2026-12-13.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'abstrakt marketing group reviews',
    'abstrakt marketing group cost',
    'abstrakt marketing group pricing',
    'abstrakt alternative',
    'abstrakt alternatives',
    'abstrakt marketing reviews reddit',
    'abstrakt insurance appointment setting',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function AbstraktAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

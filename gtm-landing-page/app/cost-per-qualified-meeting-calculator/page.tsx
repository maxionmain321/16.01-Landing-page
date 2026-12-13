import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/cost-per-qualified-meeting-calculator'

const CANONICAL = `https://www.maxionlabs.com${PAGE.path}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: CANONICAL, ...mdAlternate(PAGE.path) },
  keywords: [
    'cost per qualified meeting',
    'cost per qualified meeting calculator',
    'how much to pay for a qualified insurance meeting',
    'commercial insurance appointment cost',
    'cost per meeting vs one account',
  ],
  openGraph: { images: ['/opengraph-image'], title: PAGE.title, description: PAGE.description, type: 'article', siteName: 'Maxionlabs', url: CANONICAL },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: PAGE.title, description: PAGE.description },
}

export default function Page() {
  return <AnswerPage {...CONTENT} path={PAGE.path} />
}

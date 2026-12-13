import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/getinsureleads-alternative'

const TITLE = 'GetInsureLeads Pricing, Terms and an Alternative'
const DESCRIPTION =
  'What InsureLeads (getinsureleads.com) publishes on price, exclusivity, returns and commercial lines, read 2026-12-13, and what to ask a lead vendor.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'getinsureleads alternative',
    'getinsureleads pricing',
    'insureleads reviews',
    'getinsureleads.com',
    'insureleads commercial insurance leads',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function GetInsureLeadsAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

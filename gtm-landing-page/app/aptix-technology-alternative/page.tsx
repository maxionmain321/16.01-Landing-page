import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/aptix-technology-alternative'

const TITLE = 'Aptix Technology Appointment Setting: An Alternative'
const DESCRIPTION =
  'What Aptix Technology publishes on insurance appointment setting, price and terms, read 2026-12-13, next to ours, and six questions to ask.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['aptix technology alternative', 'aptix technology appointment setting', 'aptix technology pricing', 'aptix insurance appointment setting', 'aptixtechnology.com'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function AptixTechnologyAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

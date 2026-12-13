import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/sets-and-shows-alternative'

const TITLE = 'Sets and Shows Alternative: Terms Compared'
const DESCRIPTION =
  'What Sets and Shows publishes on plans, refunds, show rate and insurance lines, read 2026-12-13, next to our terms for commercial agencies.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['sets and shows alternative', 'sets and shows appointment setting', 'sets and shows pricing', 'sets and shows insurance', 'setsandshows.com'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function SetsAndShowsAlternativePage() {
  return <AnswerPage {...CONTENT} />
}

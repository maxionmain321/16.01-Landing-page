import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { STATS_HUB, buildStatsContent } from '@/content/statistics'

const CANONICAL = `https://www.maxionlabs.com${STATS_HUB.path}`

export const metadata: Metadata = {
  title: STATS_HUB.title,
  description: STATS_HUB.description,
  alternates: { canonical: CANONICAL, ...mdAlternate(STATS_HUB.path) },
  keywords: ['commercial insurance agency prospecting statistics', 'insurance agency sales statistics', 'appointment setting statistics insurance', 'trucking insurance statistics by state'],
  openGraph: { images: ['/opengraph-image'], title: STATS_HUB.title, description: STATS_HUB.description, type: 'article', siteName: 'Maxionlabs', url: CANONICAL },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: STATS_HUB.title, description: STATS_HUB.description },
}

export default function Page() {
  return <AnswerPage {...buildStatsContent()} />
}

import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { hubPage } from '@/content/data/trucking'
import { truckingStates } from '@/lib/trucking-data'

const hub = hubPage(truckingStates())
const CANONICAL = `https://www.maxionlabs.com${hub.PAGE.path}`

export const metadata: Metadata = {
  title: hub.PAGE.title,
  description: hub.PAGE.description,
  alternates: { canonical: CANONICAL, ...mdAlternate(hub.PAGE.path) },
  openGraph: { images: ['/opengraph-image'], title: hub.PAGE.title, description: hub.PAGE.description, type: 'article', siteName: 'Maxionlabs', url: CANONICAL },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: hub.PAGE.title, description: hub.PAGE.description },
}

export default function Page() {
  return <AnswerPage {...hub.CONTENT} />
}

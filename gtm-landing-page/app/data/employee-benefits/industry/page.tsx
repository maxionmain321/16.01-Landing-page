import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { industryHubPage } from '@/content/data/benefits-industry'
import { benefitsIndustries } from '@/lib/benefits-industry-data'

/** The hub exists only once at least one JSON file does (the drip publisher adds them one at a time); until then this route is a 404. */
export function generateMetadata(): Metadata {
  const list = benefitsIndustries()
  if (list.length === 0) return {}
  const hub = industryHubPage(list)
  const canonical = `https://www.maxionlabs.com${hub.PAGE.path}`
  return {
    title: hub.PAGE.title,
    description: hub.PAGE.description,
    alternates: { canonical, ...mdAlternate(hub.PAGE.path) },
    openGraph: { images: ['/opengraph-image'], title: hub.PAGE.title, description: hub.PAGE.description, type: 'article', siteName: 'Maxionlabs', url: canonical },
    twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: hub.PAGE.title, description: hub.PAGE.description },
  }
}

export default function Page() {
  const list = benefitsIndustries()
  if (list.length === 0) notFound()
  return <AnswerPage {...industryHubPage(list).CONTENT} />
}

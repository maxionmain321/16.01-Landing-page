import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { industryPage } from '@/content/data/business-counts'
import { businessCount, businessCounts } from '@/lib/business-counts-data'

/**
 * One route for every industry. The numbers live in content/data/business-counts/<slug>.json (written by the ops repo script
 * seo_business_counts_data.py), the copy in content/data/business-counts.tsx, so a new industry is a new JSON file, never a new page.
 * With no JSON file there is no static param, and dynamicParams is off, so every path under the hub is a 404.
 */

type Props = { params: Promise<{ industry: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return businessCounts().map((s) => ({ industry: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params
  const d = businessCount(industry)
  if (!d) return {}
  const { PAGE } = industryPage(d)
  const canonical = `https://www.maxionlabs.com${PAGE.path}`
  return {
    title: PAGE.title,
    description: PAGE.description,
    alternates: { canonical, ...mdAlternate(PAGE.path) },
    openGraph: { images: ['/opengraph-image'], title: PAGE.title, description: PAGE.description, type: 'article', siteName: 'Maxionlabs', url: canonical },
    twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: PAGE.title, description: PAGE.description },
  }
}

export default async function Page({ params }: Props) {
  const { industry } = await params
  const d = businessCount(industry)
  if (!d) notFound()
  return <AnswerPage {...industryPage(d).CONTENT} />
}

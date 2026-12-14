import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { industryPage } from '@/content/data/benefits-industry'
import { benefitsIndustry, benefitsIndustries } from '@/lib/benefits-industry-data'

/**
 * One route for every sector. The numbers live in content/data/benefits-industry/<slug>.json (written by the ops repo script
 * seo_benefits_carrier_industry_data.py), the copy in content/data/benefits-industry.tsx, so a new page is a new JSON file, never new code.
 */

type Props = { params: Promise<{ sector: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return benefitsIndustries().map((s) => ({ sector: s.sector_slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector } = await params
  const d = benefitsIndustry(sector)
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
  const { sector } = await params
  const d = benefitsIndustry(sector)
  if (!d) notFound()
  return <AnswerPage {...industryPage(d).CONTENT} />
}

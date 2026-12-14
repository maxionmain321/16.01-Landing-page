import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { carrierPage } from '@/content/data/benefits-carriers'
import { benefitsCarrier, benefitsCarriers } from '@/lib/benefits-carriers-data'

/**
 * One route for every carrier. The numbers live in content/data/benefits-carriers/<slug>.json (written by the ops repo script
 * seo_benefits_carrier_industry_data.py), the copy in content/data/benefits-carriers.tsx, so a new page is a new JSON file, never new code.
 */

type Props = { params: Promise<{ carrier: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return benefitsCarriers().map((s) => ({ carrier: s.carrier_slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { carrier } = await params
  const d = benefitsCarrier(carrier)
  if (!d) return {}
  const { PAGE } = carrierPage(d)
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
  const { carrier } = await params
  const d = benefitsCarrier(carrier)
  if (!d) notFound()
  return <AnswerPage {...carrierPage(d).CONTENT} />
}

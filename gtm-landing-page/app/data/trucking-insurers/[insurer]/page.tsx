import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { groupPage, insurerPage } from '@/content/data/trucking-insurers'
import { truckingGroup, truckingGroups, truckingInsurer, truckingInsurers } from '@/lib/trucking-insurers-data'

/**
 * One route for every insurer. The numbers live in content/data/trucking-insurers/<slug>.json (written by the ops repo script
 * seo_trucking_insurer_data.py), the copy in content/data/trucking-insurers.tsx, so a new insurer is a new JSON file, never a new page.
 * With no JSON file there is no static param, and dynamicParams is off, so every path under the hub is a 404.
 */

type Props = { params: Promise<{ insurer: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  // Insurance group pages share the route: /data/trucking-insurers/progressive. A group slug never equals an insurer slug (the generator checks).
  return [...truckingGroups(), ...truckingInsurers()].map((s) => ({ insurer: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { insurer } = await params
  const g = truckingGroup(insurer)
  const d = g ? undefined : truckingInsurer(insurer)
  if (!g && !d) return {}
  const { PAGE } = g ? groupPage(g) : insurerPage(d!)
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
  const { insurer } = await params
  const g = truckingGroup(insurer)
  if (g) return <AnswerPage {...groupPage(g).CONTENT} />
  const d = truckingInsurer(insurer)
  if (!d) notFound()
  return <AnswerPage {...insurerPage(d).CONTENT} />
}

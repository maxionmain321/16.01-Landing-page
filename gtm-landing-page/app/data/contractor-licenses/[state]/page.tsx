import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { statePage } from '@/content/data/contractor-licenses'
import { licenseState, licenseStates } from '@/lib/licenses-data'

/**
 * One route for every state. The numbers live in content/data/contractor-licenses/<st>.json (written by the ops repo script
 * seo_contractor_license_data.py), the copy in content/data/contractor-licenses.tsx, so a new state is a new JSON file, never a new page.
 */

type Props = { params: Promise<{ state: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return licenseStates().map((s) => ({ state: s.state.toLowerCase() }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  const d = licenseState(state)
  if (!d) return {}
  const { PAGE } = statePage(d)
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
  const { state } = await params
  const d = licenseState(state)
  if (!d) notFound()
  return <AnswerPage {...statePage(d).CONTENT} />
}

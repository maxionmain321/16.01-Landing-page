import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { PAGE, buildContent } from '@/content/research/insurance-agency-ai-shelf'

const CANONICAL = `https://www.maxionlabs.com${PAGE.path}`

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: CANONICAL, ...mdAlternate(PAGE.path) },
  keywords: ['insurance agency AI search', 'AI recommendations insurance agency marketing', 'AI shelf study', 'which companies does ChatGPT recommend for insurance agencies'],
  openGraph: { images: ['/opengraph-image'], title: PAGE.title, description: PAGE.description, type: 'article', siteName: 'Maxionlabs', url: CANONICAL },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: PAGE.title, description: PAGE.description },
}

export default function Page() {
  return <AnswerPage {...buildContent()} />
}

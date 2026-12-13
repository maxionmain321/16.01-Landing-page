import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { BestHub } from '@/components/best/BestHub'
import { BEST_HUB } from '@/content/best-hub'
import { SITE_URL } from '@/content/about'

const CANONICAL = `${SITE_URL}${BEST_HUB.path}`

export const metadata: Metadata = {
  title: BEST_HUB.title,
  description: BEST_HUB.description,
  alternates: { canonical: CANONICAL, ...mdAlternate(BEST_HUB.path) },
  openGraph: { images: ['/opengraph-image'], title: BEST_HUB.title, description: BEST_HUB.description, type: 'website', siteName: 'Maxionlabs', url: CANONICAL },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: BEST_HUB.title, description: BEST_HUB.description },
}

export default function BestPage() {
  return <BestHub />
}

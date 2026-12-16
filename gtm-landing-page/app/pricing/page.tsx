import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { PRICING_PAGE } from '@/content/answers/pricing'

const TITLE = 'Maxionlabs pricing: from $2,880 a month, how it compares'
const DESCRIPTION =
  'Plans start at $2,880 a month, month to month, for 8 qualified sales meetings held. $360 back per miss. Compared with a producer, leads or a setter.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.maxionlabs.com/pricing', ...mdAlternate('/pricing') },
  keywords: [
    'Maxionlabs pricing',
    'Maxionlabs cost',
    'commercial insurance appointment setting cost',
    'cost to hire an insurance producer',
    'commercial insurance leads cost',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs', url: 'https://www.maxionlabs.com/pricing' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function PricingPage() {
  return <AnswerPage {...PRICING_PAGE} />
}

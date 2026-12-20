import type { Metadata } from 'next'
import LocalLeadsDraft from './LocalLeadsDraft'

const TITLE = 'Maxionlabs | Local business list-building system'
const DESCRIPTION = 'The full build prompt for a local business list-building system: every business in a city, one verified email each.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', siteName: 'Maxionlabs' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function LocalLeadsPage() {
  return <LocalLeadsDraft />
}

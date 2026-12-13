import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/employee-benefits-prospecting-switch-brokers'

const TITLE = PAGE.title
const DESCRIPTION = PAGE.description

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['employee benefits prospecting', 'switch benefits brokers', 'form 5500 prospecting'],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function EmployeeBenefitsProspectingPage() {
  return <AnswerPage {...CONTENT} path="/employee-benefits-prospecting-switch-brokers" />
}

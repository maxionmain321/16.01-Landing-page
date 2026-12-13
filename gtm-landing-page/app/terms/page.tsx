import type { Metadata } from 'next'
import { LegalPage } from '@/components/home/LegalPage'
import { TERMS_PAGE as PAGE, TERMS_H1, TERMS_LEDE, TERMS_SECTIONS } from '@/content/legal'

const SITE_URL = 'https://www.maxionlabs.com'

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: `${SITE_URL}${PAGE.path}` },
}

export default function Page() {
  return <LegalPage h1={TERMS_H1} lede={TERMS_LEDE} sections={TERMS_SECTIONS} />
}

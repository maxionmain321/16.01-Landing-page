import type { Metadata } from 'next'
import { LegalPage } from '@/components/home/LegalPage'
import { PRIVACY_PAGE as PAGE, PRIVACY_H1, PRIVACY_LEDE, PRIVACY_SECTIONS } from '@/content/legal'

const SITE_URL = 'https://www.maxionlabs.com'

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: `${SITE_URL}${PAGE.path}` },
}

export default function Page() {
  return <LegalPage h1={PRIVACY_H1} lede={PRIVACY_LEDE} sections={PRIVACY_SECTIONS} />
}

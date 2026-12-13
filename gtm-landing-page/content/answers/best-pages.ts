import { BEST as coldEmail } from '@/content/answers/best-cold-email-agencies'
import { BEST as leadGen } from '@/content/answers/best-lead-generation-independent-agencies'
import { BEST as benefits } from '@/content/answers/best-appointment-setting-benefits-brokers'
import { BEST as workersComp } from '@/content/answers/best-appointment-setting-workers-comp'
import { BEST as coldCalling } from '@/content/answers/best-cold-calling'
import { BEST as telemarketing } from '@/content/answers/best-telemarketing'

/** The "/best/<slug>" comparison pages, batch 1a (MAX-738, SEO Desk brief C7, 2026-12-13). One registry so the sitemap, the Markdown copies and the tests read the same list. */
export const BEST_PAGES = [coldEmail, leadGen, benefits, workersComp, coldCalling, telemarketing]

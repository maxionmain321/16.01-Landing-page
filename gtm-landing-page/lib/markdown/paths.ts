import { ANSWER_PAGES, DATA_PAGES, RESEARCH_PAGES } from '@/lib/site-pages'
import { CASE_STUDIES, CASE_STUDIES_PATH } from '@/content/case-studies'

/** The pages that get a plain Markdown copy at <path>.md (home is /index.md). Answer pages and cases come from the same lists the sitemap uses. */
export const MD_PATHS: string[] = [
  '/',
  '/pricing',
  '/about',
  '/reviews',
  '/best',
  '/statistics',
  CASE_STUDIES_PATH,
  ...CASE_STUDIES.map((c) => `${CASE_STUDIES_PATH}/${c.slug}`),
  ...ANSWER_PAGES.map((p) => p.path),
  ...DATA_PAGES.map((p) => p.path),
  ...RESEARCH_PAGES.map((p) => p.path),
]

export function mdUrlPath(path: string): string {
  return path === '/' ? '/index.md' : `${path}.md`
}

/** Next metadata fragment: <link rel="alternate" type="text/markdown" href="...">. Spread into `alternates`. */
export function mdAlternate(path: string) {
  return { types: { 'text/markdown': `https://www.maxionlabs.com${mdUrlPath(path)}` } }
}

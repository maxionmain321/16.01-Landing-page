import { HomeHeader, CONTAINER, SERIF, INK, MUTED, LINE, PAPER, CTA, Mono, H2 } from '@/components/home/InsuranceHome'
import { HomeFooter } from '@/components/home/HomeFooter'
import { LINKEDIN_URL, SITE_URL } from '@/content/about'
import { X_URL } from '@/content/profiles'
import { hasRelated, relatedFor, type Link as RelatedLink } from '@/content/answers/compare-links'

export type AnswerPageProps = {
  eyebrow: string
  h1: string
  lede: string
  sections: { id: string; heading: string; body: React.ReactNode }[]
  faq: { q: string; a: string }[]
  /** `nofollow` marks a competitor's own page (comparison pages), so the link passes no ranking signal. */
  sources: { label: string; url: string; nofollow?: boolean }[]
  /**
   * ISO date the page first went live: `git log --diff-filter=A --format=%as -- content/answers/<route>.tsx`. Article
   * datePublished. Optional only so the archived drafts in content/answers/_archive/ still typecheck; every live page
   * sets it (test/seo-audit.test.tsx).
   */
  published?: string
  /** ISO date the content last changed. Article dateModified and the sitemap lastmod. */
  updated: string
  /** Optional role shown after the author name in the visible byline, e.g. 'founder'. */
  authorRole?: string
  /** The page path, e.g. '/pricing'. When given, a BreadcrumbList joins the JSON-LD graph. */
  path?: string
  /**
   * Breadcrumb trail between the homepage and this page, for pages that sit under a hub (/case-studies/<slug>). Without it the
   * trail is Maxionlabs, then this page named by its eyebrow.
   */
  breadcrumbs?: { name: string; path: string }[]
  /** Extra JSON-LD nodes for the graph (an ItemList of results, an Organization the Article is about). */
  extraGraph?: Record<string, unknown>[]
  /** Nodes merged into the Article node itself (e.g. `about`). */
  article?: Record<string, unknown>
  /** Heading for the FAQ block; the guides use "Questions owners ask". */
  faqHeading?: string
  /** Visible "Sources reviewed" date: the day the page's rival facts were read. Shown next to Updated on /best/ and alternative pages. */
  sourcesReviewed?: string
  /** Guides listed first under "Keep reading" on a page that carries the Compare providers block. */
  keepReading?: RelatedLink[]
  /** Plain links under the booking CTA, outside the page's sections (e.g. /pricing links the case studies). */
  seeAlso?: RelatedLink[]
  /** Render the On this page contents box. The guides keep it, the case pages drop it (lean version). */
  toc?: boolean
}

export type ComparisonTableProps = {
  caption: string
  /** Column headings after the row-label column. */
  columns: string[]
  rows: { label: string; cells: React.ReactNode[] }[]
  /** Break out of the text column on desktop so a 6+ column table shows without a sideways scroll. */
  wide?: boolean
}

/**
 * A plain HTML comparison table for a section body. Server-rendered, so AI crawlers (which run no JavaScript)
 * see every cell in the initial HTML. Scrolls sideways on a phone instead of breaking the layout.
 */
export function ComparisonTable({ caption, columns, rows, wide = false }: ComparisonTableProps) {
  return (
    <div className={`-mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto ${wide ? 'lg:w-[min(1120px,calc(100vw_-_8rem))]' : ''}`}>
      <table data-testid="comparison-table" className={`min-w-[720px] w-full border-collapse text-sm ${INK}`}>
        <caption className={`text-left ${MUTED} text-xs pb-3`}>{caption}</caption>
        <thead>
          <tr className={`border-b-2 ${LINE}`}>
            <th scope="col" className="text-left align-bottom py-2 pr-3 font-mono text-[11px] tracking-[0.18em] uppercase">
              <span className={MUTED}>Compare on</span>
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className={`text-left align-bottom py-2 px-3 ${SERIF} text-base font-medium`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={`border-b ${LINE} align-top`}>
              <th scope="row" className={`text-left py-3 pr-3 font-semibold ${INK}`}>
                {r.label}
              </th>
              {r.cells.map((cell, i) => (
                <td key={i} className={`py-3 px-3 ${MUTED} leading-relaxed`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Shared layout for answer pages: the homepage header, footer and type, one h1, a table of contents, the sections,
 * an FAQ, numbered sources, the booking CTA, and FAQPage plus Article JSON-LD (plus BreadcrumbList when `path` is set).
 */
export function AnswerPage({
  eyebrow,
  h1,
  lede,
  sections,
  faq,
  sources,
  published,
  updated,
  authorRole,
  path,
  breadcrumbs,
  extraGraph,
  article,
  faqHeading = 'Questions owners ask',
  sourcesReviewed,
  keepReading,
  toc = true,
  seeAlso,
}: AnswerPageProps) {
  const related = hasRelated(path) ? relatedFor(path!, keepReading) : null
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: h1,
      description: lede,
      ...(published ? { datePublished: published } : {}),
      dateModified: updated,
      // Same Person as content/about.tsx JSON_LD: url and sameAs resolve the author to one entity.
      author: { '@type': 'Person', '@id': `${SITE_URL}/about#max`, name: 'Max Pidvalnyi', url: `${SITE_URL}/about`, sameAs: [LINKEDIN_URL, X_URL] },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
      ...(path ? { mainEntityOfPage: `${SITE_URL}${path}` } : {}),
      ...(article ?? {}),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  if (path) {
    const trail = [{ name: 'Maxionlabs', path: '/' }, ...(breadcrumbs ?? []), { name: breadcrumbs ? h1 : eyebrow, path }]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        item: `https://www.maxionlabs.com${t.path}`,
      })),
    })
  }
  if (extraGraph) graph.push(...extraGraph)
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph }
  return (
    <>
      <HomeHeader prefix="/" />
      <main className={`min-h-screen overflow-x-clip ${PAPER} ${INK}`}>
        <article className={`${CONTAINER} py-14 lg:py-20`}>
          <div className="max-w-3xl">
            <Mono className="!text-accent">{eyebrow}</Mono>
            <h1
              className={`${SERIF} mt-5 text-[36px] md:text-[48px] font-medium ${INK} leading-[1.05] tracking-[-0.015em]`}
            >
              {h1}
            </h1>
            <p className={`mt-6 text-lg md:text-xl ${MUTED} leading-relaxed`}>{lede}</p>
            <p className={`mt-4 text-xs ${MUTED}`}>
              By{' '}
              <a href="/about" rel="author" className="text-accent hover:underline underline-offset-4">
                Max Pidvalnyi
              </a>
              {authorRole ? `, ${authorRole}` : ''}. Updated {updated}
              {sourcesReviewed ? `. Sources reviewed ${sourcesReviewed}` : ''}
            </p>

            {toc && (
              <nav aria-label="Contents" className={`mt-8 rounded-card border ${LINE} bg-white px-5 py-4`}>
                <Mono>On this page</Mono>
                <ol className="mt-3 flex flex-col gap-1.5 text-sm">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-accent hover:underline underline-offset-4">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-20">
                <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">{s.heading}</H2>
                <div className={`mt-4 flex flex-col gap-4 text-base ${INK} leading-relaxed`}>{s.body}</div>
              </section>
            ))}

            <section id="faq" className="mt-14 scroll-mt-20">
              <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">{faqHeading}</H2>
              <dl className="mt-4">
                {faq.map((f) => (
                  <div key={f.q} data-testid="faq-item" className={`py-4 border-t ${LINE}`}>
                    <dt className={`${SERIF} text-xl ${INK}`}>{f.q}</dt>
                    <dd className={`mt-2 text-base ${MUTED} leading-relaxed`}>{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {related && (
              <div id="related" data-testid="related-block" className="mt-14 scroll-mt-20">
                <nav aria-label="Compare providers">
                  <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">Compare providers</H2>
                  <ul className="mt-4 list-disc pl-5 flex flex-col gap-1.5 text-base">
                    {related.compare.map((l) => (
                      <li key={l.path}>
                        <a href={l.path} className="text-accent hover:underline underline-offset-4">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <p className="mt-4 text-base">
                  <a href="/best" className="text-accent hover:underline underline-offset-4">
                    All provider comparisons
                  </a>
                </p>
                <nav aria-label="Keep reading" className="mt-10">
                  <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">Keep reading</H2>
                  <ul className="mt-4 list-disc pl-5 flex flex-col gap-1.5 text-base">
                    {related.read.map((l) => (
                      <li key={l.path}>
                        <a href={l.path} className="text-accent hover:underline underline-offset-4">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            )}

            <section id="sources" className="mt-14 scroll-mt-20">
              <Mono>Sources</Mono>
              <ol className={`mt-3 list-decimal pl-5 flex flex-col gap-1.5 text-sm ${MUTED}`}>
                {sources.map((s) => (
                  <li key={s.url} data-testid="source-item">
                    <a href={s.url} target="_blank" rel={s.nofollow ? 'nofollow noopener noreferrer' : 'noopener noreferrer'} className="text-accent hover:underline underline-offset-4">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            <div className={`mt-14 rounded-card border-2 border-accent bg-white p-6 lg:p-8`}>
              <p className={`${SERIF} text-2xl ${INK} leading-snug`}>See what this looks like for your agency.</p>
              <a data-cta="page_end" href="/#book-call" className={`${CTA} mt-5`}>
                Book a 20 minute call with Max
              </a>
            </div>
            {seeAlso && seeAlso.length > 0 && (
              <p data-testid="see-also" className={`mt-6 text-sm ${MUTED}`}>
                {seeAlso.map((l, i) => (
                  <span key={l.path}>
                    {i > 0 ? ', ' : ''}
                    <a href={l.path} className="text-accent hover:underline underline-offset-4">
                      {l.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </div>
        </article>
      </main>
      <HomeFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

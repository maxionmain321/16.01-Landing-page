import { HomeHeader, CONTAINER, SERIF, INK, MUTED, LINE, PAPER, CTA, Mono, H2 } from '@/components/home/InsuranceHome'
import { HomeFooter } from '@/components/home/HomeFooter'
import { LINKEDIN_URL, SITE_URL } from '@/content/about'
import { X_URL } from '@/content/profiles'
import { BEST_HUB, BEST_HUB_SECTIONS, BEST_PATH, BEST_UPDATED } from '@/content/best-hub'

const HUB_URL = `${SITE_URL}${BEST_PATH}`
const ENTRIES = BEST_HUB_SECTIONS.flatMap((s) => s.entries)

/** /best: CollectionPage with an ItemList of every comparison page and a BreadcrumbList, same author as the guides. */
export const BEST_HUB_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${HUB_URL}#page`,
      url: HUB_URL,
      name: BEST_HUB.title,
      description: BEST_HUB.description,
      inLanguage: 'en',
      dateModified: BEST_UPDATED,
      author: { '@type': 'Person', '@id': `${SITE_URL}/about#max`, name: 'Max Pidvalnyi', url: `${SITE_URL}/about`, sameAs: [LINKEDIN_URL, X_URL] },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Maxionlabs', url: SITE_URL },
      mainEntity: { '@id': `${HUB_URL}#pages` },
    },
    {
      '@type': 'ItemList',
      '@id': `${HUB_URL}#pages`,
      name: 'Maxionlabs provider comparison pages',
      itemListElement: ENTRIES.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.label, url: `${SITE_URL}${e.path}` })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Maxionlabs', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Provider comparisons', item: HUB_URL },
      ],
    },
  ],
}

export function BestHub() {
  return (
    <>
      <HomeHeader prefix="/" />
      <main className={`min-h-screen overflow-x-clip ${PAPER} ${INK}`}>
        <article className={`${CONTAINER} py-14 lg:py-20`}>
          <div className="max-w-3xl">
            <Mono className="!text-accent">Provider comparisons</Mono>
            <h1 className={`${SERIF} mt-5 text-[36px] md:text-[48px] font-medium ${INK} leading-[1.05] tracking-[-0.015em]`}>
              Provider comparisons for insurance agencies
            </h1>
            <p className={`mt-6 text-lg md:text-xl ${MUTED} leading-relaxed`}>
              Maxionlabs wrote these pages and is one of the providers on them, so #1 on each is our pick. Every other provider is read from its own
              site and dated on the page. Pick the topic you are shopping for.
            </p>
            <p className={`mt-4 text-xs ${MUTED}`}>Updated {BEST_UPDATED}</p>

            {BEST_HUB_SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-20">
                <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">{s.heading}</H2>
                <ul className="mt-4 flex flex-col gap-4">
                  {s.entries.map((e) => (
                    <li key={e.path} className={`border-t ${LINE} pt-4`}>
                      <a href={e.path} className="text-lg font-semibold text-accent hover:underline underline-offset-4">
                        {e.label}
                      </a>
                      <p className={`mt-1 text-base ${MUTED} leading-relaxed`}>{e.line}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className="mt-14 rounded-card border-2 border-accent bg-white p-6 lg:p-8">
              <p className={`${SERIF} text-2xl ${INK} leading-snug`}>See what this looks like for your agency.</p>
              <a data-cta="page_end" href="/#book-call" className={`${CTA} mt-5`}>
                Book a 20 minute call with Max
              </a>
            </div>
          </div>
        </article>
      </main>
      <HomeFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BEST_HUB_JSON_LD) }} />
    </>
  )
}

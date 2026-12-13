import { HomeHeader, CONTAINER, SERIF, INK, MUTED, PAPER, Mono, H2 } from '@/components/home/InsuranceHome'
import { HomeFooter } from '@/components/home/HomeFooter'
import { LEGAL_UPDATED_LABEL, type LegalSection } from '@/content/legal'

/** Plain text page in the /about frame (header, paper, footer) for /privacy and /terms. */
export function LegalPage({ h1, lede, sections }: { h1: string; lede: string; sections: LegalSection[] }) {
  return (
    <>
      <HomeHeader prefix="/" />
      <main className={`min-h-screen overflow-x-clip ${PAPER} ${INK}`}>
        <article className={`${CONTAINER} py-14 lg:py-20`}>
          <div className="max-w-3xl">
            <Mono className="!text-accent">Updated {LEGAL_UPDATED_LABEL}</Mono>
            <h1 className={`${SERIF} mt-5 text-[36px] md:text-[48px] font-medium ${INK} leading-[1.05] tracking-[-0.015em]`}>{h1}</h1>
            <p className={`mt-6 text-lg ${MUTED} leading-relaxed`}>{lede}</p>
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-20">
                <H2 className="!text-[28px] md:!text-[34px] lg:!text-[34px]">{s.heading}</H2>
                <div className="mt-4 flex flex-col gap-4 text-base leading-relaxed">
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <HomeFooter />
    </>
  )
}

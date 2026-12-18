import type { SitePage } from '@/lib/site-pages'
import { PAY_SENTENCE, PRICE_FLEX_LINE, PRICE_STANDARD_LINE } from '@/lib/pricing-copy'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { INK, LINE, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { CASE_STUDIES, CASE_STUDIES_PATH } from '@/content/case-studies'
import { PROFILES, FOUNDED, CLUTCH_REVIEW } from '@/content/profiles'
import { CompanyFacts } from '@/components/home/CompanyFacts'
import { LINKEDIN_URL } from '@/content/about'

/**
 * /reviews (MAX-738). For a prospect already in the funnel who searches "Maxionlabs reviews" or asks an AI engine "is
 * Maxionlabs legit". The answer line comes first, then what clients said in their own words, then where to check us.
 *
 * Rules of the page:
 *  - Quotes are only the cleared testimonials already on the site: each case study's `testimonial` (content/case-studies,
 *    every one traced to OPS proof/testimonials/manifest.md and a QUOTABLE funnel-tracker row), plus Rebecca Ditchey's
 *    on-camera line (manifest row "cleared", verbatim at 13:16 in proof/testimonials/aesc_2026-09-21_youtube-package.md,
 *    video embedded on the homepage since 2026-09-22).
 *  - Attribution is exactly what the case page shows (name, role, date). Names cleared by Max on 2026-11-21: Ivan
 *    Ivankovic (EU tender) and "Conor", first name only (online reputation). An uncleared case reads 'The client'.
 *  - No ratings, stars or review counts we do not have. Clutch and G2 both show 0 reviews (checked 2026-11-21), so the
 *    page says the first ones are being collected and links the profiles. No AggregateRating or Review JSON-LD.
 *  - No location in the body. The registered entity line lives in the footer; /about carries "Based in Madrid, Spain".
 */

export const UPDATED = '2026-12-13'
export const UPDATED_LABEL = 'December 2026'
/** Third-party review counts, read live in the browser on this date (MAX-916). Re-read and re-date on every change. */
export const REVIEWS_CHECKED = '2026-12-13'
export const REVIEW_TABLE = [
  { site: 'Clutch', reviews: CLUTCH_REVIEW.reviews, rating: CLUTCH_REVIEW.rating, detail: `${CLUTCH_REVIEW.reviewer}, ${CLUTCH_REVIEW.date}`, url: 'https://clutch.co/profile/maxionlabs' },
  { site: 'G2', reviews: '0', rating: 'No rating yet', detail: 'Profile claimed', url: 'https://www.g2.com/products/maxionlabs/reviews' },
  { site: 'Trustpilot', reviews: '0', rating: 'No rating yet', detail: 'Profile claimed', url: 'https://www.trustpilot.com/review/maxionlabs.com' },
  { site: 'Crunchbase', reviews: 'Not a review site', rating: '', detail: 'Company listed', url: 'https://www.crunchbase.com/organization/maxionlabs' },
]
export const PRICE_LINE = `${PRICE_STANDARD_LINE} ${PRICE_FLEX_LINE}`

export const PAGE: SitePage = {
  path: '/reviews',
  title: 'Maxionlabs reviews: what clients say, and where to check',
  description:
    'Maxionlabs reviews from named clients on video and in writing, plus our Clutch, G2 and Crunchbase profiles so you can check us yourself.',
  kind: 'about',
  changeFrequency: 'monthly',
  updated: UPDATED,
}

/** The answer line. One sentence: what clients say, and where to verify it. */
export const ANSWER =
  'Clients describe Maxionlabs as honest, easy to work with and worth what they paid, in their own words on video and in writing below, and you can check us yourself on Clutch, G2 and Crunchbase.'

export type ReviewQuote = {
  quote: string
  /** Who said it, as the page may show them: a name only on a named case. */
  who: string
  role: string
  said: string
  /** The public source: the YouTube testimonial where one exists. */
  url?: string
  /** The case study behind the quote, when there is one. */
  casePath?: string
}

/** Rebecca Ditchey, executive education. Not a case page; the homepage embeds her video. */
const AESC: ReviewQuote = {
  quote: 'I saw a return on the investment that we made in you pretty quickly.',
  who: 'Rebecca Ditchey',
  role: 'Senior Program Manager, AESC',
  said: 'Recorded interview, 21 September 2026',
  url: 'https://www.youtube.com/watch?v=laYwFMVGZhw',
}

/** Video quotes first (someone else's face and voice), then written. Within each, the order of the /case-studies hub. */
export const QUOTES: ReviewQuote[] = (() => {
  // Attribution exactly as the case page shows it (CaseStudyPage: name, role, said). Cleared names on anonymized cases
  // (Ivan Ivankovic, "Conor" first name only) appear as they do there; an uncleared one is already 'The client'.
  const fromCases: ReviewQuote[] = CASE_STUDIES.filter((c) => c.testimonial).map((c) => {
    const t = c.testimonial!
    return {
      quote: t.quote,
      who: t.name,
      role: t.role,
      said: t.said,
      url: t.url,
      casePath: `${CASE_STUDIES_PATH}/${c.slug}`,
    }
  })
  const all = [...fromCases, AESC]
  return [...all.filter((q) => q.url), ...all.filter((q) => !q.url)]
})()

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const NAMED = QUOTES.filter((q) => q.who !== 'The client')
/** Derived from the cards so the FAQ count never drifts from what the page shows. */
export const NAMED_LINE = `${WORDS[NAMED.length]} clients put their names to the testimonials on this page, ${WORDS[NAMED.filter((q) => q.url).length]} of them on video`

export const FAQ = [
  {
    q: 'Is Maxionlabs legit?',
    a: `Yes. Maxionlabs is an outsourced outbound agency founded in ${FOUNDED} by Max Pidvalnyi. Where we are is in the footer of every page, payments go through Stripe, and ${NAMED_LINE}. Maxionlabs has no connection to Maxion Research or any other company with a similar name.`,
  },
  {
    q: 'Where can I see independent reviews of Maxionlabs?',
    a: `On Clutch, which has one review: 5.0 from Anisa Ahmed of BlueSteps, dated 24 November 2026. G2 has no reviews yet. Crunchbase lists the company. Counts last checked ${REVIEWS_CHECKED}. The client videos on YouTube are the other independent check, and references are available on request.`,
  },
  {
    q: 'Who runs Maxionlabs?',
    a: 'Max Pidvalnyi (Maksym Pidvalnyi), the founder. He is the person you talk to on the call, and his LinkedIn profile is linked from the about page.',
  },
  {
    q: 'How do you get paid?',
    a: `${PAY_SENTENCE} ${PRICE_LINE}`,
  },
]

const linkCls = 'text-accent hover:underline underline-offset-4'

function QuoteCards() {
  return (
    <ul data-testid="review-quotes" className="flex flex-col gap-4">
      {QUOTES.map((q) => (
        <li key={q.quote} data-testid="review-card" className={`rounded-card border ${LINE} bg-white p-5 lg:p-6`}>
          <blockquote className={`${SERIF} text-xl ${INK} leading-snug`}>{`“${q.quote}”`}</blockquote>
          <p className={`mt-3 text-sm ${INK}`}>
            <span className="font-semibold">{q.who}</span>
            <span className={MUTED}>{`, ${q.role}`}</span>
          </p>
          <p className={`mt-1 text-sm ${MUTED}`}>
            {q.said}
            {q.url && (
              <>
                {'. '}
                <a href={q.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Watch the video
                </a>
              </>
            )}
            {q.casePath && (
              <>
                {'. '}
                <a href={q.casePath} className={linkCls}>
                  Read the case study
                </a>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'Reviews',
  h1: 'Maxionlabs reviews',
  lede: ANSWER,
  published: UPDATED,
  updated: UPDATED,
  path: PAGE.path,
  toc: false,
  faqHeading: 'Questions people ask before they trust us',
  seeAlso: [
    { path: '/commercial-insurance-appointment-setting', label: 'How commercial insurance appointment setting works' },
    { path: '/case-studies', label: 'All case studies' },
  ],
  sections: [
    {
      id: 'in-their-words',
      heading: 'What clients say',
      body: (
        <>
          <p className={MUTED}>
            Every quote is word for word from the client. Names appear only where the client cleared them.
          </p>
          <QuoteCards />
        </>
      ),
    },
    {
      id: 'verify',
      heading: 'Verify us elsewhere',
      body: (
        <>
          <p>Maxionlabs has one review on Clutch so far. Counts last checked {REVIEWS_CHECKED}.</p>
          <table data-testid="review-table" className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left">
                <th className="py-2 pr-4">Site</th>
                <th className="py-2 pr-4">Reviews</th>
                <th className="py-2 pr-4">Rating</th>
                <th className="py-2">Detail</th>
              </tr>
            </thead>
            <tbody>
              {REVIEW_TABLE.map((r) => (
                <tr key={r.site} className="border-t border-[#D8DEE6] align-top">
                  <td className="py-2 pr-4">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {r.site}
                    </a>
                  </td>
                  <td className="py-2 pr-4">{r.reviews}</td>
                  <td className="py-2 pr-4">{r.rating}</td>
                  <td className="py-2">{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>References on request.</p>
          <p className={`text-sm ${MUTED}`}>
            Or check the founder directly on{' '}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
              LinkedIn
            </a>{' '}
            and read <a href="/about" className={linkCls}>who runs Maxionlabs</a>.
          </p>
        </>
      ),
    },
    {
      id: 'company-facts',
      heading: 'Company facts',
      body: <CompanyFacts />,
    },
  ],
  faq: FAQ,
  sources: [
    ...PROFILES.map((p) => ({ label: `Maxionlabs on ${p.name}`, url: p.url })),
    ...QUOTES.filter((q) => q.url).map((q) => ({ label: `${q.who}, ${q.role}, video testimonial on YouTube`, url: q.url! })),
  ],
}

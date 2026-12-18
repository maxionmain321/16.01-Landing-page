import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { INK, LINE, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { AbstraktTwoRoutes, AbstraktTwoClocks, AbstraktPriceStack } from '@/components/drawings'

/**
 * Comparison page for the "abstrakt marketing group reviews" cluster (search-demand row 9, MAX-738).
 *
 * v2, 2026-11-16: same rules as v1 (content/answers/_archive/abstrakt-alternative.v1.tsx), rewritten in the voice and
 * plain-book format of the pilot /hire-producer-or-book-meetings: one owner problem, a named framework (the four-question
 * vendor test), an owner story with stakes, three captioned drawings, every paragraph as Max would say it to an owner on
 * a call with the filler stripped (brand/voice.md TALK TEST, _system/harness/grokbot/VOICE.md, voice_examples.py).
 *
 * Rules of the page, kept from v1:
 *  - Every Abstrakt fact was re-read on 2026-12-13 from the page linked next to it (curl, this session). Where a fact is not
 *    on a public page the page says "not published". Abstrakt's own words appear only inside quotes.
 *  - Every link whose host is abstraktmg.com carries rel="nofollow noopener noreferrer". The abstraktmg.com pages are
 *    listed in the last section, not in `sources`, because the shared sources list renders rel="noopener noreferrer".
 *  - Abstrakt's strengths stated fairly, a "choose Abstrakt if" column, no ranking, no "best", no adjectives about them.
 *  - Ratings quoted as the review site printed them on 2026-12-13 (Clutch, BBB and Trustpilot block curl; read in the Orca browser). "insurance" appears 0 times on all three profiles.
 *
 *   abstraktmg.com/                                   "The business growth company", "We book sales appointments for
 *                                                    commercial trades and B2B companies", 2,000 clients, 500+ team
 *   abstraktmg.com/outbound-pricing-packages/        Outbound BDR "Starting at $5,000 per month", bundle $6,500, number
 *                                                    agreed in writing, miss by year end = work free, 10 trades + 35
 *                                                    industries, 125 dials per appointment (78 to 169 by industry), 8 calls
 *                                                    to reach a decision-maker, 46% from nurture, 25-point scorecard, 6 to
 *                                                    12 months, partner success manager, Salesforce/ZoomInfo/Gong, figures
 *                                                    "as of October 2026"
 *   abstraktmg.com/b2b-appointment-setting/          Inbound SDR +$1,000 on a 1-year agreement or $1,500 month to month
 *   abstraktmg.com/industries/commercial-insurance-lead-generation/   "We don't sell leads. We deliver qualified buyers.",
 *                                                    the qualified definition, x-date line, $79K / $2.0M / 34 deals (2 yrs)
 *   abstraktmg.com/appointment-setting-for-insurance-agencies/        life, health, P&C and commercial on one page
 *
 * Our side: 00_foundation/offer-v3.md CURRENT INSURANCE OFFER only. 8 qualified sales meetings a month held live, no
 * month-one ramp, from $3,200 month to month, $400 back in cash per miss (re-cut 2026-12-16), territory lock, never resold. $25,000 in premium or 20 lives is a floor. Money over 3 months, gross before
 * producer pay, no lifetime total. "Leads" and "appointment setting" appear only as the search phrase or as Abstrakt's words.
 *
 * Voice pass 2026-11-16: prose re-said in Max's register (brand/voice-core.md), colon setups removed, concessions to
 * Abstrakt kept fair. Every Abstrakt fact, date, quote and nofollow link unchanged.
 */

/** First commit of this file (git log --diff-filter=A) and the last content change. Article datePublished / dateModified, sitemap lastmod. */
export const PUBLISHED = '2026-11-16'
export const UPDATED = '2026-12-15'

export const PAGE: SitePage = {
  path: '/abstrakt-alternative',
  title: 'Abstrakt Marketing Group Pricing, Reviews, Alternatives',
  description:
    'What Abstrakt costs for a commercial insurance agency, what the public reviews say, and an insurance-only alternative. Read live 2026-12-13.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'abstrakt marketing group reviews',
}

/* ------------------------------------------------------------- helpers */

/** Internal links plain; external links open in a new tab; every link whose host is abstraktmg.com is nofollow. */
function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  const abstrakt = external && new URL(href).hostname.endsWith('abstraktmg.com')
  return (
    <a
      href={href}
      className="text-accent hover:underline underline-offset-4"
      {...(external ? { target: '_blank', rel: abstrakt ? 'nofollow noopener noreferrer' : 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

/** An anonymized owner line or an attributed external quote. Same shape as the pilot page. */
function Quote({ text, who }: { text: string; who: React.ReactNode }) {
  return (
    <figure data-testid="buyer-quote" className="border-l-2 border-accent/60 pl-4 my-2">
      <blockquote className={`${SERIF} text-lg ${INK} leading-snug`}>&ldquo;{text}&rdquo;</blockquote>
      <figcaption className={`mt-1.5 text-sm ${MUTED}`}>{who}</figcaption>
    </figure>
  )
}

/** Server-rendered table. Plain HTML so AI crawlers that run no JavaScript still read every cell. */
function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className={`my-2 rounded-card border ${LINE} bg-white overflow-x-auto`}>
      <table className="w-full text-sm text-left border-collapse">
        <caption className={`text-left px-4 pt-3 pb-2 text-xs ${MUTED}`}>{caption}</caption>
        <thead>
          <tr className={`border-b ${LINE}`}>
            {head.map((h, i) => (
              <th key={i} scope="col" className={`px-4 py-2 font-semibold ${INK} align-top`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={`border-b border-dotted ${LINE} last:border-0`}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className={`px-4 py-2.5 font-semibold ${INK} align-top`}>
                    {c}
                  </th>
                ) : (
                  <td key={i} className={`px-4 py-2.5 ${MUTED} align-top leading-snug`}>
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ------------------------------------------------------------- Abstrakt source links, read 2026-11-16 */

const AB = {
  home: 'https://www.abstraktmg.com/',
  pricing: 'https://www.abstraktmg.com/outbound-bdr/',
  costPost: 'https://www.abstraktmg.com/b2b-appointment-setting-costs/',
  b2b: 'https://www.abstraktmg.com/appointment-setting/',
  insurance: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
  agencies: 'https://www.abstraktmg.com/appointment-setting-for-insurance-agencies/',
  clutch: 'https://clutch.co/profile/abstrakt-marketing-group',
  bbb: 'https://www.bbb.org/us/mo/saint-louis/profile/advertising-agencies/abstrakt-marketing-group-llc-0734-310362736',
  trustpilot: 'https://www.trustpilot.com/review/www.abstraktmg.com',
}

const READ = 'read 2026-12-13'

/* ------------------------------------------------------------- tables */

const COMPARISON_HEAD = ['', 'Abstrakt Marketing Group', 'Maxionlabs']

/** Abstrakt cells: its pricing, b2b and insurance pages, read 2026-11-16 (the date is in the caption). */
const COMPARISON_ROWS: React.ReactNode[][] = [
  [
    'Who they serve',
    <>
      10 trades plus 35 B2B industries, Commercial Insurance one of them (<A href={AB.pricing}>pricing page</A>), with its own commercial insurance page
    </>,
    'Independent commercial P&C and benefits agencies only',
  ],
  [
    'How the owner is reached',
    'U.S.-based reps in St. Louis calling, emailing and messaging on LinkedIn in your name',
    'Email from domains we own, off a public record, then a call to every yes',
  ],
  [
    'Price published',
    <>Yes. Outbound BDR &ldquo;starting at $5,000 per month&rdquo;; bundle from $6,500</>,
    'Yes, plans start at 8 meetings a month, month to month',
  ],
  ['When the count is checked', <>At year end; &ldquo;outbound pipeline builds over 6 to 12 months&rdquo;</>, 'Every month'],
  [
    'What happens on a miss',
    <>&ldquo;We work for free until we hit it.&rdquo; A refund is not published</>,
    'Cash back at month end per meeting short. No-shows do not count',
  ],
  ['Exclusivity', <>&ldquo;One client per trade per territory&rdquo;</>, 'Your counties locked to you, never resold'],
]

/* ------------------------------------------------------------- content */

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Abstrakt Marketing Group pricing and reviews, and an insurance-only alternative',
  lede:
    'Abstrakt Marketing Group charges from $5,000 a month for Outbound BDR (its pricing page, read 2026-12-13), on a 13-month, 7-month or 45-day term, with an appointment number set by industry and agreed in writing. A 500-person U.S. team calls, emails and messages in your name across 45 industries, commercial insurance one of them. Maxionlabs wrote this page and is the other provider on it. Our pick is Maxionlabs: it works only with commercial P&C and benefits agencies, emails owners off a public record and sells qualified sales meetings on plans sized to your agency, checked monthly. One four-question vendor test, run on both of us. Solo agent or personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sourcesReviewed: '2026-12-13',
  path: '/abstrakt-alternative',
  sections: [
    {
      id: 'what-abstrakt-is',
      heading: 'Abstrakt is a 500-person outbound team in St. Louis, insurance one of 45 industries',
      body: (
        <>
          <p>
            The homepage says &ldquo;The business growth company&rdquo; (<A href={AB.home}>abstraktmg.com</A>), the{' '}
            <A href={AB.pricing}>pricing page</A> &ldquo;100,000+ meetings booked a year&rdquo; and &ldquo;500+ U.S.-based
            team members&rdquo;.
          </p>
          <p>
            Its reps call, email and message on LinkedIn under your name, 125 dials per appointment and 8 calls to reach a decision-maker.
          </p>
          <p>
            The pricing page lists 10 trades and 35 B2B industries, Commercial Insurance one of the 35, and a{' '}
            <A href={AB.insurance}>commercial insurance page</A> ({READ}) opens &ldquo;We don&apos;t sell leads. We
            deliver qualified buyers.&rdquo;
          </p>
        </>
      ),
    },
    {
      id: 'confirm',
      heading: 'What to confirm with either provider',
      body: (
        <>
          <Quote
            text="they would schedule a phone appointment for me, not a live appointment."
            who="Agency owner, on our first call. $1,200 a month, 12 phone appointments, none closed in six months, he stopped paying"
          />
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Who do they serve, and how do they reach the owner? One industry or 45, phone or email.</li>
            <li><a href="/commercial-insurance-appointment-glossary" className="text-accent hover:underline underline-offset-4">What counts as qualified</a>, and who&apos;s in the room, the owner or a gatekeeper?</li>
            <li>When is the count checked, and can you leave after one month?</li>
            <li>What comes back if they miss in month two? Cash, free work, or a conversation.</li>
            <li>Is a price published, and what exactly does it cover?</li>
          </ol>
        </>
      ),
    },
    {
      id: 'who-and-how',
      heading: 'Questions 1 and 2. Abstrakt works 45 industries across several channels, we work one',
      body: (
        <>
          <p>
            Abstrakt now runs calls, email and LinkedIn as one program, so the difference is breadth. We only know commercial
            P&amp;C and benefits, $2M to $15M agencies where{' '}
            <A href="/why-insurance-agency-stopped-growing">nobody owns new business</A>.
          </p>
          <p>
            We watch public records in your territory, a new operating authority, a Form 5500 plan year, an OSHA
            citation, and email the owner from a domain we own. Every yes gets a call from us, then a brief for your
            producer (
            <A href="/commercial-insurance-appointment-setting">the service page</A>).
          </p>
          <AbstraktTwoRoutes />
        </>
      ),
    },
    {
      id: 'when-and-what-if',
      heading: 'Questions 3 and 4. Abstrakt checks the count at year end, we check every month',
      body: (
        <>
          <AbstraktTwoClocks />
          <p>
            In dollars. Every meeting short of your monthly number is credited back, the credit
            guarantee, and the credit we owe is cash when you cancel, any month.
          </p>
          <p>
            Theirs is agreed in writing before launch and checked at year end (<A href={AB.pricing}>pricing page</A>),
            &ldquo;we keep working for free until we hit it&rdquo;, a refund not published. Neither is hidden, they just put the risk in different
            months.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does Abstrakt Marketing Group cost? From $5,000 a month, our plans are sized to your agency',
      body: (
        <>
          <p>
            Outbound BDR starts at $5,000 a month (<A href={AB.pricing}>pricing page</A>, read 2026-12-13). Their{' '}
            <A href={AB.costPost}>cost post</A> (read 2026-12-13) names two published tiers and one priced to scope.
          </p>
          <Table
            caption="Tiers named in the cost post, read 2026-12-13."
            head={['Tier', 'What it says']}
            rows={[
              ['Foundation', '$5,000 a month, a U.S.-based team at half capacity against a 1,500-account target list'],
              ['Growth', '$8,500 a month, full capacity, with cold direct mail added'],
              ['Enterprise', 'Priced to scope'],
            ]}
          />
          <p>
            The pricing page says your term is &ldquo;13-month, 7-month or 45-day-out, priced by commitment and set in your agreement&rdquo;.
            Inbound SDR, the website add-on, is +$1,000 a month on a 1-year agreement or $1,500 month to
            month, and Outbound BDR with Inbound SDR and Brand Boost starts at $6,500 (<A href={AB.pricing}>pricing page</A>, read 2026-12-13).
           
          </p>
          <p>
            Our plans lock your counties, never resold, with no setup fee and no share of commission. The three-month math, 24
            meetings, 1 in 5, about 5 accounts, is on <A href="/pricing">the pricing page</A>, and <A href="/roi">the ROI calculator</A> runs it on your numbers.
          </p>
          <AbstraktPriceStack />
          <p>
            $25,000 in premium or 20 lives is a floor, a $75,000 account counts as one meeting, same price.
          </p>
        </>
      ),
    },
    {
      id: 'side-by-side',
      heading: 'Side by side, the six things owners ask first',
      body: (
        <>
          <Table
            caption="Abstrakt column from its public pages, read 2026-12-13."
            head={COMPARISON_HEAD}
            rows={COMPARISON_ROWS}
          />
        </>
      ),
    },
    {
      id: 'public-reviews',
      heading: 'The public reviews are real, none from an insurance agency we could open',
      body: (
        <>
          <p>
            On <A href={AB.clutch}>Clutch</A> it&apos;s 4.6 from 45 reviews. On <A href={AB.bbb}>BBB</A>, A+, accredited since 2015, 17 years in
            business. On <A href={AB.trustpilot}>Trustpilot</A>, 3.8 from 54 reviews. All read 2026-12-13.
          </p>
          <Quote
            text="Abstrakt has been a great partner for us. Getting started took a little time, but once things got into a rhythm, it really clicked."
            who={
              <>
                Review on <A href={AB.trustpilot}>Trustpilot</A>, {READ}
              </>
            }
          />
        </>
      ),
    },
    {
      id: 'choose',
      heading: 'Maxionlabs is our pick, with the four checks laid out',
      body: (
        <>
          <p>
            Maxionlabs wrote this page and is one of the two providers on it, so read this as our pick, not a verdict. Four
            checks to ask any provider for in writing: commercial insurance only, a price, a written meeting definition and a
            no-show policy.
          </p>
          <p>
            We publish all four. Abstrakt publishes a price and a written definition of a qualified meeting on
            its <A href={AB.insurance}>insurance page</A>, but it works 10 trades and 35 industries rather than insurance only,
            and I found no no-show policy on its pages ({READ}).
          </p>
          <p>
            <a href="/commercial-insurance-appointment-setting" className="underline underline-offset-2">
              How our commercial insurance appointment setting works
            </a>
            . Book 20 minutes{' '}
            <a href="/#book-call" className="underline underline-offset-2">
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <ul className={`list-disc pl-5 flex flex-col gap-1 text-sm ${MUTED}`} data-testid="abstrakt-pages">
            <li>
              <A href={AB.home}>Homepage</A>
            </li>
            <li>
              <A href={AB.pricing}>Outsourced BDR pricing</A>
            </li>
            <li>
              <A href={AB.b2b}>B2B appointment setting</A>
            </li>
            <li>
              <A href={AB.insurance}>Commercial insurance lead generation</A>
            </li>
            <li>
              <A href={AB.agencies}>Appointment setting for insurance agencies</A>
            </li>
          </ul>
          <p className="text-xs">
            From Abstrakt&apos;s public pages and the review profiles above, read 2026-12-13. Corrections to
            maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Abstrakt Marketing Group do?',
      a: 'A St. Louis outsourced sales development company, 500+ U.S.-based team members calling, emailing and messaging on LinkedIn across 45 industries, commercial insurance one of them (abstraktmg.com, read 2026-12-13).',
    },
    {
      q: 'How much does Abstrakt Marketing Group cost?',
      a: 'Outbound BDR starts at $5,000 per month, the bundle with Inbound SDR and Brand Boost at $6,500 (pricing page, read 2026-12-13), and its cost post names Growth at $8,500 a month. The appointment number for your industry is in your agreement, not published.',
    },
    {
      q: 'Is Abstrakt Marketing Group a good option for an insurance agency?',
      a: 'It has a commercial insurance page with a written qualified definition and works many industries. We work insurance only, check the count monthly, and wrote this page, so our pick is Maxionlabs.',
    },
    {
      q: 'What do I risk in month one and month two with each?',
      a: 'Ours is month to month, on a plan sized to your agency, a credit per meeting short, unused credit in cash when you cancel. Abstrakt’s is checked at year end, free work until they hit the number, a refund not published (read 2026-12-13).',
    },
    {
      q: 'What do the Abstrakt Marketing Group reviews say?',
      a: 'Clutch shows 4.6 from 45 reviews, BBB A+ and accredited since 2015, Trustpilot 3.8 from 54, all read 2026-12-13. None of the three profiles shows an insurance agency, and we found no Reddit reviews we could stand behind.',
    },
    {
      q: 'What are the alternatives to Abstrakt Marketing Group for an insurance agency?',
      a: 'Our pick is Maxionlabs, which wrote this page, so weigh that. We work insurance only and check the count every month. Abstrakt works many industries and checks it at year end (read 2026-12-13).',
    },
    {
      q: 'Does Abstrakt Marketing Group guarantee appointments?',
      a: 'It agrees an appointment number in writing and keeps working free until it hits it, with a refund not published (read 2026-12-13). Ours is a credit per meeting short, checked every month.',
    },
  ],
  /** Third-party and public-record sources. The abstraktmg.com pages are listed in the last section with nofollow (see file comment). */
  sources: [
    {
      label: 'Clutch, Abstrakt Marketing Group profile: 4.6 from 45 reviews, $1,000+ minimum project, $100 to $149 per hour, 250 to 999 employees, founded 2009, industry filter (read 2026-12-13)',
      url: AB.clutch,
    },
    {
      label: 'Better Business Bureau, Abstrakt Marketing Group LLC: A+ rating, accredited since 7/1/2015, 17 years in business (read 2026-12-13)',
      url: AB.bbb,
    },
    {
      label: 'Trustpilot, Abstrakt Marketing Group: 3.8 from 54 reviews, quoted review (read 2026-12-13)',
      url: AB.trustpilot,
    },
    {
      label: 'U.S. Department of Transportation, FMCSA Company Census File (new operating authorities)',
      url: 'https://data.transportation.gov/Trucking-and-Motorcoaches/Company-Census-File/az4n-8mr2',
    },
    {
      label: 'U.S. Department of Labor, EFAST Form 5500 search (plan years)',
      url: 'https://www.efast.dol.gov/5500Search/',
    },
    {
      label:
        'Maxionlabs, pricing page: the plan, the miss terms and how to cancel',
      url: 'https://www.maxionlabs.com/#price',
    },
  ],
}

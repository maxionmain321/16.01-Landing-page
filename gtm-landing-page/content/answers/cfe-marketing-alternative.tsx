import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for CFE Marketing Services, the rival our weekly ChatGPT-search check cited most often (AI-check cited
 * rival 2026-11-28). Same shape as /abstrakt-alternative.
 *
 * Every CFE fact was read live on 2026-12-13 (curl, this session) from the page linked next to it. Where a fact is not on
 * a page we opened, the page says "not published". CFE's own words appear only inside quotes. Every link to
 * cfemarketingservices.com is nofollow and carries the read date.
 *
 *   cfemarketingservices.com/                           US based SDRs, cold calling and cold email, one month pilot then
 *                                                       month to month, 30 days notice, "exclusive niche or territory",
 *                                                       200,000+ meetings since 2022 (CFE-reported), BANT, Gainesville GA
 *   cfemarketingservices.com/outsourced-sdr-pricing/    "Pricing is custom per project", no-shows rebooked, shown vs
 *                                                       booked definition, "Historical results, not a forecast or a promise"
 *   cfemarketingservices.com/leads/commercial-insurance "We book meetings rather than selling leads", "Flat monthly retainer
 *                                                       per producer", 7,000+ insurance meetings and "About 250" in the
 *                                                       insurance case figure (both CFE-reported), Atlanta Certified Health
 *   cfemarketingservices.com/case-studies/commercial-insurance   7,000+, timeframe and client names confidential
 *
 * Our side: 00_foundation/offer-v3.md CURRENT INSURANCE OFFER, as already published on /pricing and /abstrakt-alternative.
 * Never the price, never a derived total.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/cfe-marketing-alternative',
  title: 'CFE Marketing Services Pricing, Terms and an Alternative',
  description:
    'What CFE Marketing Services publishes on price, terms and insurance, read 2026-12-13, how an insurance-only service differs, and seven questions to ask CFE.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'cfe marketing services alternative',
}

const READ = '2026-12-13'
const CFE = {
  home: 'https://cfemarketingservices.com/',
  pricing: 'https://cfemarketingservices.com/outsourced-sdr-pricing',
  insurance: 'https://cfemarketingservices.com/leads/commercial-insurance',
  caseStudy: 'https://cfemarketingservices.com/case-studies/commercial-insurance',
}

const LINK = 'underline underline-offset-2'

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

function R({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <RivalLink href={href} read={READ}>
      {children}
    </RivalLink>
  )
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'CFE Marketing Services pricing and terms, and an insurance-only alternative',
  lede:
    'CFE Marketing Services is a US based appointment setting company that calls and emails for B2B businesses, insurance agencies among them. Their terms are a one month pilot, then month to month with 30 days notice, and the price is "custom per project" so there is no number to quote. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies, emails owners off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every CFE fact below is from their own pages, read 2026-12-13, linked each time. Solo agent or personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-cfe-is',
      heading: 'CFE is a US based calling and email team that serves B2B, with a commercial insurance program',
      body: (
        <>
          <p>
            CFE says it was founded in 2022 in Gainesville, Georgia, with US based callers on a script you approve, about 75
            dials a day each (<R href={CFE.pricing}>pricing page</R>). It sells meetings and says outright that it does not sell leads on its{' '}
            <R href={CFE.insurance}>commercial insurance page</R>.
          </p>
          <p>
            It serves US B2B companies selling to US buyers, technology, manufacturing, SaaS and commercial solar first, and
            commercial insurance agencies are one of the listed industries (<R href={CFE.home}>homepage</R>).
          </p>
          <p>
            On insurance it reports 7,000+ meetings in total (<R href={CFE.caseStudy}>case study page</R>) and, on the industry
            page, &ldquo;About 250 meetings booked in commercial insurance&rdquo; (<R href={CFE.insurance}>insurance page</R>). Both
            are CFE-reported, and the timeframe and client names are confidential.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does CFE Marketing Services cost? The price is not published',
      body: (
        <>
          <p>
            CFE writes &ldquo;Pricing is custom per project&rdquo; and sets it on a 30 minute strategy call (
            <R href={CFE.pricing}>pricing page</R>). No dollar figure appears on the pricing page, the homepage or the insurance
            page.
          </p>
          <p>
            One line gets close. The insurance page FAQ says &ldquo;Flat monthly retainer per producer, no per-lead cost&rdquo; (
            <R href={CFE.insurance}>insurance page</R>). That tells you how it is billed, not what it costs.
          </p>
          <p>
            Ours is a monthly plan sized to your agency, month to month, no share of your commission (
            <a href="/commercial-insurance-appointment-setting" className={LINK}>what you get</a>). The terms are on{' '}
            <a href="/pricing" className={LINK}>
              the pricing page
            </a>
            , and <a href="/roi" className={LINK}>the ROI calculator</a> runs it on your numbers.
          </p>
        </>
      ),
    },
    {
      id: 'terms',
      heading: 'The terms are a one month pilot, then month to month, and no guarantee published',
      body: (
        <>
          <Idea>What happens when a meeting misses is the part to read twice.</Idea>
          <p>
            CFE publishes &ldquo;One month pilot, then month to month&rdquo; and &ldquo;Cancel with 30 days notice&rdquo; (
            <R href={CFE.home}>homepage</R>). No-shows are &ldquo;Rebooked at no extra cost&rdquo; (<R href={CFE.pricing}>pricing page</R>).
          </p>
          <p>
            It publishes no refund or credit for a miss. Its figures carry &ldquo;Historical results, not a forecast or a promise&rdquo; and
            it says a meeting is &ldquo;not a guaranteed sale&rdquo; (<R href={CFE.pricing}>pricing page</R>). A typical program is
            &ldquo;40+ shown meetings a month, depending on the market&rdquo;, CFE-reported.
          </p>
          <p>
            Ours is a credit off the next invoice for every meeting short of the monthly number, unused credit in cash when you
            cancel, and a no-show is replaced. $25,000 in premium or 20 lives is a floor for what counts. Both of us are month to month, and the risk sits in different places.
          </p>
        </>
      ),
    },
    {
      id: 'side-by-side',
      heading: 'Side by side, what each of us publishes',
      body: (
        <ComparisonTable
          caption="CFE column from its public pages, read 2026-12-13, links in the sections above. Our column is how we work."
          columns={['CFE Marketing Services', 'Maxionlabs']}
          rows={[
            {
              label: 'What you buy',
              cells: ['Meetings from US based cold calling and cold email. "We book meetings rather than selling leads."', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one.'],
            },
            {
              label: 'Who they serve',
              cells: ['US B2B companies, commercial insurance agencies one of many industries', 'Independent commercial P&C and benefits agencies only'],
            },
            {
              label: 'How the owner is reached',
              cells: ['US based callers, about 75 dials a day each, plus cold email', 'Email from domains we own, off a public record, then a call to every yes'],
            },
            {
              label: 'Price',
              cells: ['Not published. "Custom per project", flat monthly retainer per producer on the insurance page', <>A plan sized to your agency, on the <a href="/pricing" className={LINK}>pricing page</a></>],
            },
            {
              label: 'Term',
              cells: ['One month pilot, then month to month, 30 days notice', 'Month to month'],
            },
            {
              label: 'When a meeting misses',
              cells: ['No-shows rebooked. No refund or credit published', 'A credit per meeting short, cash when you cancel, no-shows replaced'],
            },
            {
              label: 'Exclusivity',
              cells: ['"Each client gets an exclusive niche or territory". Which counties is not published', 'Your counties locked to you, never resold'],
            },
          ]}
        />
      ),
    },
    {
      id: 'ask-cfe',
      heading: 'Seven questions to ask CFE in writing before you sign',
      body: (
        <>
          <p>
            These come from the gaps in what CFE published, so they fit CFE and not every vendor. Get the answers by email, not on
            the call.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>What is the monthly retainer per producer, and what do two producers cost?</li>
            <li>
              You report 7,000+ insurance meetings on one page and &ldquo;About 250&rdquo; on another. How many were for commercial
              agencies like mine, and over what period?
            </li>
            <li>What premium floor will a meeting be measured against? BANT covers budget, authority, need and timeline, and I want the dollar line in the contract.</li>
            <li>If a shown meeting is a $3,000 account, is that a miss or a meeting?</li>
            <li>Which counties and lines does &ldquo;exclusive niche or territory&rdquo; cover, and does it hold if I add a producer?</li>
            <li>If I give 30 days notice, do I pay for those 30 days, and does the pilot month cost the same as month two?</li>
            <li>Whose name is on the call and the email, mine or yours?</li>
          </ol>
          <p>
            Ask us the same list. The answers for us are on the pricing page and in the first call. The{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>{' '}
            and the <a href="/abstrakt-alternative" className={LINK}>Abstrakt comparison</a> run the same test on other vendors.
          </p>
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
            We publish all four. CFE publishes two as of {READ}: a meeting definition (BANT, plus premium size,
            coverage lines, renewal timing and decision authority, <R href={CFE.insurance}>insurance page</R>) and a no-show
            policy (rebooked at no extra cost). It serves US B2B companies across industries, and it publishes no price.
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">
            CFE facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does CFE Marketing Services do?',
      a: 'Outsourced B2B appointment setting. US based callers run cold calling and cold email and put meetings on your calendar, qualified with BANT (cfemarketingservices.com, read 2026-12-13).',
    },
    {
      q: 'How much does CFE Marketing Services cost?',
      a: 'Not published. CFE says pricing is custom per project, set on a 30 minute call, and its insurance page FAQ describes a flat monthly retainer per producer (read 2026-12-13).',
    },
    {
      q: 'What are CFE Marketing Services contract terms?',
      a: 'A one month pilot, then month to month, cancel with 30 days notice. No-shows are rebooked at no extra cost. No refund or guarantee is published (read 2026-12-13).',
    },
    {
      q: 'Does CFE Marketing Services work with insurance agencies?',
      a: 'Yes, commercial insurance agencies are a listed industry, with 7,000+ meetings reported by CFE, timeframe confidential (read 2026-12-13). Solo agents and personal lines shops are not described on the pages we read.',
    },
    {
      q: 'How is Maxionlabs different from CFE?',
      a: 'We work only with commercial P&C and benefits agencies, email owners off a public record, and sell qualified sales meetings held live on a plan sized to your agency, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'CFE Marketing Services, homepage: terms, territory, reported totals (read 2026-12-13)', url: CFE.home, nofollow: true },
    { label: 'CFE Marketing Services, outsourced SDR pricing guide: "Pricing is custom per project", no-shows, definitions (read 2026-12-13)', url: CFE.pricing, nofollow: true },
    { label: 'CFE Marketing Services, commercial insurance page: meetings not leads, retainer per producer, About 250 (read 2026-12-13)', url: CFE.insurance, nofollow: true },
    { label: 'CFE Marketing Services, commercial insurance case study: 7,000+ meetings, timeframe confidential (read 2026-12-13)', url: CFE.caseStudy, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}

import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for Lead Orchard, a rival the weekly ChatGPT-search check cited (AI-check cited rival 2026-11-28).
 * Same shape as /leadsurex-alternative.
 *
 * Every Lead Orchard fact was read live on 2026-12-13 (leadorchard.com is a client-rendered site: the homepage and the
 * terms page were read rendered in Chrome, this session) from the page linked next to it. Where a fact is not on a page
 * we opened, the page says "not published". Lead Orchard's own words appear only inside quotes. Every link to
 * leadorchard.com is nofollow and carries the read date.
 *
 *   leadorchard.com/                  commercial P&C appointments, "Guaranteed, Exclusive, Confirmed", two plans by business size
 *                                     (up to 10 employees, 10+), both "Request Quote", "No setup fee, No long term contract,
 *                                     No minimum order size", replacement guarantee, confirmation call the business day before,
 *                                     SIC code classes, county or mile radius, renewals 30-120 days out, 80,000+ appointments
 *                                     since 2010, Mangan Financial Inc. (DBA Lead Orchard)
 *   leadorchard.com/terms-of-service  effective 06/10/2025, "separate client agreements and/or invoices", "billed in advance",
 *                                     "no guarantees ... specific outcomes", terminate "at any time, without notice",
 *                                     Pennsylvania law, Philadelphia County courts
 *
 * Our side: 00_foundation/offer-v3.md CURRENT INSURANCE OFFER, as already published on /pricing and /leadsurex-alternative.
 * Never the price, never a derived total.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/lead-orchard-alternative',
  title: 'Lead Orchard Pricing, Terms and an Alternative',
  description:
    'What Lead Orchard publishes on price, terms and replacements, read 2026-12-13, how an insurance-only service differs, and seven questions to ask it.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'lead orchard alternative',
}

const READ = '2026-12-13'
const LO = {
  home: 'https://leadorchard.com/',
  terms: 'https://leadorchard.com/terms-of-service',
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
  h1: 'Lead Orchard pricing and terms, and an insurance-only alternative',
  lede:
    'Lead Orchard is a commercial P&C appointment setting company, run by Mangan Financial Inc., that calls business owners for you and sells exclusive, confirmed appointments with a replacement guarantee. It has no price list, only two plans split by business size, each marked Request Quote, and it says no setup fee, no long term contract and no minimum order size, while its terms page says services are billed in advance. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies, emails owners off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every Lead Orchard fact below is from their own pages, read 2026-12-13, linked each time. Solo agent or personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-lead-orchard-is',
      heading: 'Lead Orchard is a phone team that sets appointments for commercial agents',
      body: (
        <>
          <p>
            Lead Orchard sells commercial P&amp;C appointments. Its homepage says it sets &ldquo;guaranteed, exclusive, and
            confirmed sales appointments&rdquo; with business owners and decision makers in the industries you want to quote, and
            reports 80,000+ appointments scheduled since 2010 (<R href={LO.home}>homepage</R>). The company behind the site is
            Mangan Financial Inc., doing business as Lead Orchard (<R href={LO.terms}>terms page</R>).
          </p>
          <p>
            It describes the work in four steps. It calls the business &ldquo;on behalf of you and your agency&rdquo;, a supervisor calls
            back to verify the decision maker, address and time before releasing it to your account, and a confirmation call goes out
            one business day prior to the appointment (<R href={LO.home}>homepage</R>). Each appointment comes with the current
            carrier, renewal date, number of locations, employees and vehicles, and the insurance declarations.
          </p>
          <p>
            You choose the classes by SIC code, the territory by county or mile radius, and your open days on a shared calendar. It
            targets businesses within 30-120 days of renewal (<R href={LO.home}>homepage</R>). Its results are its own: the homepage
            shows named agents in testimonials, and the premium in play figure is Lead Orchard&apos;s count.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does Lead Orchard cost? No prices are published',
      body: (
        <>
          <p>
            The homepage lists two plans. Standard is for &ldquo;Businesses with up to 10 employees&rdquo; and Plus is for
            &ldquo;Businesses with 10+ employees&rdquo;, and it says the only difference between them is the size of businesses it
            targets for you (<R href={LO.home}>homepage</R>). Both end in a Request Quote button and no amount is shown.
          </p>
          <p>
            The terms page says &ldquo;Pricing, subscription plans, and payment terms are set forth in separate client agreements and/or
            invoices&rdquo; and that all services are billed in advance (<R href={LO.terms}>terms page</R>). The amount billed in
            advance, the price per appointment and any monthly figure are not published on either page.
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
      heading: 'No contract is promised on the homepage, and the terms page leaves the rest to an agreement you have not seen',
      body: (
        <>
          <Idea>The homepage says what you can walk away from. The terms page says the real terms are somewhere else.</Idea>
          <p>
            Both plans list &ldquo;No setup fee&rdquo;, &ldquo;No long term contract&rdquo; and &ldquo;No minimum order size&rdquo;. The
            guarantee reads &ldquo;If the business is not in the class you select, in the territory you choose, or if the prospect
            cancels the appointment - We will replace it&rdquo; (<R href={LO.home}>homepage</R>). It names a wrong class, a wrong
            territory and a cancellation. A prospect who agrees and does not show is not named in that text, and no time window or cap on
            replacements is published.
          </p>
          <p>
            A testimonial on that page says &ldquo;Lead Orchard replaces the lead if the prospect does not keep the appointment&rdquo;, so ask which governs.
          </p>
          <p>
            The terms page, effective 06/10/2025, says Lead Orchard makes &ldquo;no guarantees that use of our Site or services will result in
            specific outcomes, revenue, or business success&rdquo;. It may end your access &ldquo;at any time, without notice&rdquo;
            for conduct it believes violates the terms, and disputes go to the courts in Philadelphia County, Pennsylvania (
            <R href={LO.terms}>terms page</R>). Notice to cancel and what happens to money billed in advance are not published.
          </p>
          <p>
            Ours is a credit off the next invoice for every meeting short of the monthly number, unused credit in cash when you
            cancel, and a no-show is replaced. $25,000 in premium or 20 lives is a floor for what counts. Both of us may be month to month, you can only check that for us.
          </p>
        </>
      ),
    },
    {
      id: 'side-by-side',
      heading: 'Side by side, what each of us publishes',
      body: (
        <ComparisonTable
          caption="Lead Orchard column from its public pages, read 2026-12-13, links in the sections above. Our column is how we work."
          columns={['Lead Orchard', 'Maxionlabs']}
          rows={[
            {
              label: 'What you buy',
              cells: ['Exclusive, confirmed appointments set by phone, each replaced if it misses the guarantee', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one.'],
            },
            {
              label: 'Who they serve',
              cells: ['Commercial P&C agents. Plans split by business size, up to 10 employees and 10+', 'Independent commercial P&C and benefits agencies only'],
            },
            {
              label: 'How the owner is reached',
              cells: ['A phone team calling on behalf of your agency, renewals 30-120 days out', 'Email from domains we own, off a public record, then a call to every yes'],
            },
            {
              label: 'Price',
              cells: ['Not published, Request Quote on both plans', <>A plan sized to your agency, on the <a href="/pricing" className={LINK}>pricing page</a></>],
            },
            {
              label: 'Term',
              cells: ['"No long term contract" on the homepage, agreement terms not published', 'Month to month'],
            },
            {
              label: 'When a meeting misses',
              cells: ['A replacement for a wrong class, a wrong territory or a cancellation', 'A credit per meeting short, cash when you cancel, no-shows replaced'],
            },
            {
              label: 'Exclusivity',
              cells: ['"Only for your agency" on the homepage', 'Your counties locked to you, never resold'],
            },
          ]}
        />
      ),
    },
    {
      id: 'ask-lead-orchard',
      heading: 'Seven questions to ask Lead Orchard in writing before you sign',
      body: (
        <>
          <p>
            These come from the gaps in what Lead Orchard published, so they fit Lead Orchard and not every vendor. Get the answers by
            email, not on the call.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>What is the price per appointment on Standard and on Plus for an agency like mine, and how much is billed in advance each time?</li>
            <li>What happens to money billed in advance if I stop, and how much notice do I give to cancel?</li>
            <li>The guarantee names a wrong class, a wrong territory and a cancellation. Is a prospect who agrees and does not show replaced, and is that a no-show or a cancel in your count?</li>
            <li>How many days do you have to replace one, and is there a cap on replacements in a month?</li>
            <li>What does &ldquo;qualified&rdquo; mean in writing, is there a premium floor, and do you sell below $25,000 in premium?</li>
            <li>Which SIC classes and counties are mine, and does your exclusivity hold if you sign another agency in the same county?</li>
            <li>The homepage says no long term contract and the terms page says pricing is in a separate client agreement. Can I read that agreement before the call?</li>
          </ol>
          <p>
            Ask us the same list. The answers for us are on the pricing page and in the first call. The{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            , the <a href="/abstrakt-alternative" className={LINK}>Abstrakt comparison</a> and the{' '}
            <a href="/leadsurex-alternative" className={LINK}>LeadSureX comparison</a> run the same test on other vendors.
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
            We publish all four. Lead Orchard is commercial insurance focused with a replacement
            guarantee, but as of {READ} it shows no price: both plans end in Request Quote (<R href={LO.home}>homepage</R>).
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">
            Lead Orchard facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Lead Orchard do?',
      a: 'Commercial P&C appointment setting. It calls business owners on behalf of an agency and sells exclusive, confirmed appointments with a replacement guarantee (leadorchard.com, read 2026-12-13).',
    },
    {
      q: 'How much does Lead Orchard cost?',
      a: 'No price is published. It lists two plans by business size, up to 10 employees and 10+, each with Request Quote, and its terms page says services are billed in advance (read 2026-12-13).',
    },
    {
      q: 'What are the Lead Orchard contract terms and guarantee?',
      a: 'The homepage says no setup fee, no long term contract and no minimum order size. It replaces an appointment in the wrong class or territory or one the prospect cancels, and the terms page says pricing and payment terms are in a separate client agreement (read 2026-12-13).',
    },
    {
      q: 'Does Lead Orchard work with commercial insurance agencies?',
      a: 'Yes, commercial P&C only, with classes chosen by SIC code and territory by county or mile radius. Its results and testimonials are Lead Orchard-reported (read 2026-12-13).',
    },
    {
      q: 'How is Maxionlabs different from Lead Orchard?',
      a: 'We work only with commercial P&C and benefits agencies, email owners off a public record, and sell qualified sales meetings held live on a plan sized to your agency, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'Lead Orchard, homepage: model, plans, guarantee, workflow, targeting (read 2026-12-13)', url: LO.home, nofollow: true },
    { label: 'Lead Orchard, terms of service: billing in advance, no guarantee of outcomes, termination, governing law (read 2026-12-13)', url: LO.terms, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
    { label: 'Maxionlabs, commercial insurance appointment setting: what you get', url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting' },
  ],
}

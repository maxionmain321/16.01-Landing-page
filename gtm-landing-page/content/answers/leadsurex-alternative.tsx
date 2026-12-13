import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for LeadSureX, a rival the weekly ChatGPT-search check cited (AI-check cited rival 2026-11-28).
 * Same shape as /cfe-marketing-alternative.
 *
 * Every LeadSureX fact was read live on 2026-12-13 (curl with a browser user agent, this session) from the page linked next
 * to it. Where a fact is not on a page we opened, the page says "not published". LeadSureX's own words appear only inside
 * quotes. Every link to leadsurex.com is nofollow and carries the read date.
 *
 *   leadsurex.com/              commercial lines only, W-2 callers, Greensboro GA, comparison table ($50 to $150 per appointment,
 *                               72% show rate, one buyer per appointment), ROI calculator ($95 average, "Actual pricing and
 *                               results vary by territory and vertical")
 *   leadsurex.com/for-agencies  external prospecting team, "monthly fee + performance options", 2 to 50 producer brokerages,
 *                               sample call opens "this is Marcus with LeadSureX"
 *   leadsurex.com/for-agents    appointments sold one per agent, priced on premium, employees and complexity, 70% show rate
 *                               guarantee (first 10, 5 more free), pilot program with founding rates
 *   leadsurex.com/terms         "does not guarantee specific outcomes", fees and refunds "set in your engagement document"
 *   leadsurex.com/success       three case studies, "Results from pilot clients (Q1-Q2 2026)", names shortened
 *
 * Our side: 00_foundation/offer-v3.md CURRENT INSURANCE OFFER, as already published on /pricing and /cfe-marketing-alternative.
 * Never the price, never a derived total.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/leadsurex-alternative',
  title: 'LeadSureX Pricing, Terms and an Alternative',
  description:
    'What LeadSureX publishes on price, terms and guarantee, read 2026-12-13, how an insurance-only service differs, and seven questions to ask LeadSureX.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'leadsurex alternative',
}

const READ = '2026-12-13'
const LSX = {
  home: 'https://leadsurex.com/',
  agencies: 'https://leadsurex.com/for-agencies',
  agents: 'https://leadsurex.com/for-agents',
  terms: 'https://leadsurex.com/terms',
  success: 'https://leadsurex.com/success',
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
  h1: 'LeadSureX pricing and terms, and an insurance-only alternative',
  lede:
    'LeadSureX is a commercial insurance appointment setting company in Greensboro, Georgia, with a calling service for agencies and exclusive appointments sold to individual agents. It has no price list and no contract length published, only a $50 to $150 cost per appointment in a comparison table, and its terms page says it does not guarantee show rates while its agent and agency pages offer a 70% show rate guarantee. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies, emails owners off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every LeadSureX fact below is from their own pages, read 2026-12-13, linked each time. Solo agent or personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-leadsurex-is',
      heading: 'LeadSureX is a commercial lines calling team that also sells exclusive appointments',
      body: (
        <>
          <p>
            LeadSureX says it only does commercial lines, workers&apos; comp, group health and general liability, with
            full-time callers who are W-2 employees, not freelancers (<R href={LSX.home}>homepage</R>). The office is in
            Greensboro, Georgia.
          </p>
          <p>
            There are two products. For agencies it is &ldquo;a full-time prospecting team&rdquo; that books into your calendar, and it lists
            brokerages with 2 to 50 producers as the fit (<R href={LSX.agencies}>for agencies page</R>). For agents it sells
            appointments one at a time, each one exclusive to one agent (<R href={LSX.agents}>for agents page</R>).
          </p>
          <p>
            Its sample call script has the caller open with &ldquo;this is Marcus with LeadSureX&rdquo;, then offer to set a
            conversation with a licensed commercial agent (<R href={LSX.agencies}>for agencies page</R>). The results are
            LeadSureX-reported, three case studies from &ldquo;Results from pilot clients&rdquo; with agency names shortened (
            <R href={LSX.success}>success stories page</R>).
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does LeadSureX cost? There is a range, not a price list',
      body: (
        <>
          <p>
            The homepage comparison table puts LeadSureX at $50 to $150 a cost per appointment, and its ROI calculator assumes a
            $95 average appointment cost with the note &ldquo;Actual pricing and results vary by territory and vertical&rdquo; (
            <R href={LSX.home}>homepage</R>). The same table lists a 72% show rate for LeadSureX, a figure it reports itself. Its calculator shows an &ldquo;Estimated program cost / mo&rdquo; of $2,280 on its default settings, labelled an illustrative estimate, and no plan or fee list is published.
          </p>
          <p>
            The agency page says &ldquo;Transparent pricing (monthly fee + performance options)&rdquo; with no amounts (
            <R href={LSX.agencies}>for agencies page</R>). The agent page says an appointment is &ldquo;priced based on estimated premium,
            employee count, and complexity&rdquo; and you see the price before each one (<R href={LSX.agents}>for agents page</R>).
            It also lists a pilot program with &ldquo;founding rates before standard pricing goes live&rdquo;, so the standard rate is not
            published either.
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
      heading: 'Contract length is not published, and the guarantee and the terms page say different things',
      body: (
        <>
          <Idea>Two pages on one site give two answers on what happens when people do not show.</Idea>
          <p>
            The agent page says &ldquo;If your first 10 appointments don&apos;t result in at least 7 showing up (a 70% show rate), we&apos;ll
            book you 5 additional appointments free of charge&rdquo;. Its terms for it say &ldquo;Reschedules requested by the prospect count as shows&rdquo; (
            <R href={LSX.agents}>for agents page</R>). The agency page carries the same 70% show rate guarantee, applied to
            appointments in your agreed territory and criteria (<R href={LSX.agencies}>for agencies page</R>).
          </p>
          <p>
            The terms page says LeadSureX &ldquo;does not guarantee specific outcomes, including appointment counts, show rates&rdquo;. Fees,
            billing and refunds are &ldquo;set in your engagement document&rdquo; and liability is capped at fees paid in the prior three
            months (<R href={LSX.terms}>terms page</R>). Contract length and notice to cancel are not published on any page we read.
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
          caption="LeadSureX column from its public pages, read 2026-12-13, links in the sections above. Our column is how we work."
          columns={['LeadSureX', 'Maxionlabs']}
          rows={[
            {
              label: 'What you buy',
              cells: ['A calling service for agencies, or appointments sold one at a time to agents', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one.'],
            },
            {
              label: 'Who they serve',
              cells: ['Commercial lines agencies and individual agents, 2 to 50 producer brokerages named as the fit', 'Independent commercial P&C and benefits agencies only'],
            },
            {
              label: 'How the owner is reached',
              cells: ['Callers working x-date and public filing lists, W-2 employees', 'Email from domains we own, off a public record, then a call to every yes'],
            },
            {
              label: 'Price',
              cells: ['$50 to $150 per appointment in a table, no price list', <>A plan sized to your agency, on the <a href="/pricing" className={LINK}>pricing page</a></>],
            },
            {
              label: 'Term',
              cells: ['Not published', 'Month to month'],
            },
            {
              label: 'When a meeting misses',
              cells: ['70% show rate guarantee on the agent and agency pages, no guarantee of show rates in the terms page', 'A credit per meeting short, cash when you cancel, no-shows replaced'],
            },
            {
              label: 'Exclusivity',
              cells: ['"One buyer per appointment". Pilot agencies limited per state', 'Your counties locked to you, never resold'],
            },
          ]}
        />
      ),
    },
    {
      id: 'ask-leadsurex',
      heading: 'Seven questions to ask LeadSureX in writing before you sign',
      body: (
        <>
          <p>
            These come from the gaps in what LeadSureX published, so they fit LeadSureX and not every vendor. Get the answers by
            email, not on the call.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>What is the monthly fee for an agency like mine, and is the $50 to $150 per appointment on the homepage what I will pay?</li>
            <li>What is the standard rate after the pilot, and how long do the founding rates hold?</li>
            <li>Which governs, the 70% show rate guarantee on the agent and agency pages or the terms page saying show rates are not guaranteed?</li>
            <li>The guarantee counts a reschedule the prospect asks for as a show. Does the owner have to be in the room on a reschedule for it to count?</li>
            <li>What is the premium floor for an appointment, and do you sell below $25,000 in premium?</li>
            <li>What does my engagement document say on contract length, notice to cancel and refunds, and can I read it before the strategy call?</li>
            <li>Which states and counties are mine, and does your exclusivity hold if you sign another agency in the same state?</li>
          </ol>
          <p>
            Ask us the same list. The answers for us are on the pricing page and in the first call. The{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            , the <a href="/abstrakt-alternative" className={LINK}>Abstrakt comparison</a> and the{' '}
            <a href="/cfe-marketing-alternative" className={LINK}>CFE comparison</a> run the same test on other vendors.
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
            We publish all four. LeadSureX publishes three as of {READ}: commercial lines only, a written
            definition (decision-maker or direct influencer confirmed, renewal window verified, <R href={LSX.agents}>for agents page</R>) and a show rate guarantee. It publishes no price list.
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">
            LeadSureX facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does LeadSureX do?',
      a: 'Commercial insurance appointment setting. It runs a calling service for agencies and sells exclusive appointments to individual agents (leadsurex.com, read 2026-12-13).',
    },
    {
      q: 'How much does LeadSureX cost?',
      a: 'No price list is published. Its homepage table shows $50 to $150 per appointment, its agency page says a monthly fee plus performance options, and agent appointments are priced on premium, employees and complexity (read 2026-12-13).',
    },
    {
      q: 'What are the LeadSureX contract terms and guarantee?',
      a: 'Contract length is not published. The agent and agency pages offer 5 free appointments if fewer than 7 of the first 10 show, and the terms page says show rates are not guaranteed (read 2026-12-13).',
    },
    {
      q: 'Does LeadSureX work with commercial insurance agencies?',
      a: 'Yes, commercial lines only, with brokerages of 2 to 50 producers named as the fit. Its case studies are LeadSureX-reported pilot results with names shortened (read 2026-12-13).',
    },
    {
      q: 'How is Maxionlabs different from LeadSureX?',
      a: 'We work only with commercial P&C and benefits agencies, email owners off a public record, and sell qualified sales meetings held live on a plan sized to your agency, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'LeadSureX, homepage: model, comparison table, ROI calculator (read 2026-12-13)', url: LSX.home, nofollow: true },
    { label: 'LeadSureX, for agencies: the calling service, fit, sample call script, the same 70% show rate guarantee (read 2026-12-13)', url: LSX.agencies, nofollow: true },
    { label: 'LeadSureX, for agents: exclusive appointments, pricing basis, 70% show rate guarantee, pilot (read 2026-12-13)', url: LSX.agents, nofollow: true },
    { label: 'LeadSureX, terms of service: no guarantee of results, engagement document (read 2026-12-13)', url: LSX.terms, nofollow: true },
    { label: 'LeadSureX, success stories: pilot client results, names shortened (read 2026-12-13)', url: LSX.success, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}

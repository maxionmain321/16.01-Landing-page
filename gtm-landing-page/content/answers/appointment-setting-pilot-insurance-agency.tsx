import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "what should an appointment setting pilot for an insurance agency include and what should it cost"
 * (AI-check zero-citation question, 2026-11-30: 8 different domains cited, none us). No Google autocomplete or volume
 * measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - Gmail spam rate under 0.3%, best practice under 0.10%: MEASURED, Google Workspace Admin Help "Email sender
 *    guidelines", page opened 2026-11-30 ("Keep spam rates reported in Postmaster Tools below 0.10% and avoid ever
 *    reaching a spam rate of 0.30% or higher").
 *  - The 90-day pilot length, the week-by-week scorecard and every "pass" line are OUR VIEW, no study behind them. The page says so.
 *  - How pilots are usually structured (fixed term, monthly fee or a fee per meeting held, credit or refund on a miss) is
 *    described as what to ask, not as a market survey. No vendor price is quoted. No price of ours (Max 2026-11-21): /pricing owns it.
 *  - Offer facts (8 qualified sales meetings a month, four tests, no-shows replaced, credit per miss, domains we own)
 *    match /outsourced-sdr-insurance-agency and 00_foundation/offer-v3.md.
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE, so none is quoted.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-11-30'

export const PAGE: SitePage = {
  path: '/appointment-setting-pilot-insurance-agency',
  title: 'What an insurance agency appointment setting pilot should include',
  description:
    'A week-by-week scorecard, the terms to get in writing, a fair pilot length and how pilots are usually priced, for an independent commercial insurance agency.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'appointment setting pilot insurance agency',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'What should an appointment setting pilot for an insurance agency include, and what should it cost?',
  lede:
    "An appointment setting pilot for an insurance agency should include a written definition of a qualified meeting, a fixed term of about 90 days (our view), a count of qualified sales meetings held live with a credit for every one short, and a scorecard you read every week. What it should cost is a fee you can defend against the commission on one account, paid upfront for a written count, with a credit back for every meeting short. Ours is 8 qualified sales meetings held live a month, and this page is the checklist I would use on any vendor, us included. Solo agent or personal lines shop, this isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'include',
      heading: 'What a pilot should include',
      body: (
        <>
          <Idea>A pilot is a test with a pass mark, written down first.</Idea>
          <p>
            Most pilots that go wrong never said what passing was. The vendor says it is working, the owner feels it is not,
            and the argument starts at month three. Four things fix that before anything sends.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>A definition of qualified you sign: premium above your floor, a need now or a renewal inside 3 months, your counties and carriers, the decider in the room.</li>
            <li>A count, in held meetings, not slots on a calendar.</li>
            <li>A fixed end date and what you can still do before it.</li>
            <li>A scorecard you both read every week, so a miss shows up in week 3, not week 12.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'scorecard',
      heading: 'The pilot scorecard, week by week',
      body: (
        <>
          <Idea>Read the same five numbers every week.</Idea>
          <ComparisonTable
            caption="Our view. No study behind the weeks or the pass marks, so change them to fit your sales cycle. The spam line is Google's, read November 30, 2026."
            columns={['What to measure', 'What passing looks like', 'A red flag']}
            rows={[
              {
                label: 'Weeks 1 to 2',
                cells: [
                  'Setup. Sending domains, warmup, your client list blocked, copy you approved.',
                  'Nothing sends before you approve the list and the copy. Spam complaints stay under 0.3%, Google\'s line, and under 0.10% if you can.',
                  'Mail going out from your agency domain, or no suppression list.',
                ],
              },
              {
                label: 'Weeks 3 to 4',
                cells: [
                  'Replies, and how many yeses were phoned and checked against your floor.',
                  'Every yes is called before a producer hears about it. The first qualified sales meetings are on the calendar.',
                  'Yeses that nobody has checked against your floor.',
                ],
              },
              {
                label: 'Weeks 5 to 8',
                cells: [
                  'Meetings held against the count, show rate, and how many met your four tests.',
                  'Held meetings on the plan, a no-show replaced, and your producers saying the owners were real.',
                  'A count made of slots that never held, or accounts under your floor.',
                ],
              },
              {
                label: 'Weeks 9 to 13',
                cells: [
                  'Held against promised, credits owed, and what your producers did with the meetings.',
                  'The count is met or the credit is calculated. You decide to keep going on numbers, not on feel.',
                  'A vendor that explains the miss instead of showing it.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'terms',
      heading: 'The written terms to demand',
      body: (
        <>
          <Idea>If it is not in the agreement, it is not in the pilot.</Idea>
          <ul className="list-disc pl-5 space-y-2">
            <li>The definition of qualified, with your premium floor in dollars.</li>
            <li>The count, in meetings that happened, with the unit named in the agreement.</li>
            <li>No-show and wrong-size meetings replaced, free.</li>
            <li>A credit for every meeting short of the count, and when it is paid.</li>
            <li>Sending domains the vendor owns, never one with your agency name on it, and your client list blocked first.</li>
            <li>Who owns the list and the replies if you cancel. You should own the replies from your market.</li>
            <li>The right to cancel, and what you owe if you do.</li>
            <li>No share of your commission.</li>
          </ul>
          <p className={MUTED}>
            Our terms for the first three are on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and what to ask any vendor is on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'length',
      heading: 'How long a pilot should run',
      body: (
        <>
          <Idea>Ninety days, in our view. Less and you are grading the warmup.</Idea>
          <p>
            Cold email takes a few weeks before replies start, the yeses have to be phoned, and owners pick a day on the calendar.
            Under 60 days you are mostly measuring setup. Past 120 you are paying for a pilot that should have become a decision.
            This is our view, not a study. If your sales cycle is long, hold the pilot to meetings held and judge the closes
            later.
          </p>
        </>
      ),
    },
    {
      id: 'cost',
      heading: 'What it should cost',
      body: (
        <>
          <Idea>Judge the fee against one account, not against other vendors.</Idea>
          <p>
            Pilots are usually priced one of three ways. A monthly fee for a count. A smaller setup fee plus a fee per meeting
            held. Or a one-time fee up front for a block. The one to avoid is a fee for slots with no credit when a meeting
            misses. Whatever the shape, ask what is refundable, what is a credit, and when the credit is paid.
          </p>
          <p>
            Then do the math on your own numbers: what one new account pays you in commission, how many meetings it takes to
            land one, and what that makes a held meeting worth. The{' '}
            <a href="/cost-per-qualified-meeting-calculator" className={LINK}>
              cost per qualified meeting calculator
            </a>{' '}
            does it for you. Our plans and the credit are on the{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'next',
      heading: 'Next step',
      body: (
        <>
          <p>
            A 20-minute call with me, no sales rep. Bring your floor, your counties and the terms of any pilot you are looking at,
            and I&apos;ll mark it up against this list.{' '}
            <a href="/#book-call" className={LINK}>
              Book a call
            </a>
            .
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What should an appointment setting pilot for an insurance agency include?',
      a: 'A signed definition of a qualified meeting with your premium floor, a count of meetings held, a fixed end date, replacement of no-shows, a credit for every meeting short, and a weekly scorecard.',
    },
    {
      q: 'How long should the pilot be?',
      a: 'About 90 days, in our view. Under 60 days you are measuring setup, not results, and past 120 it should be a decision, not a pilot.',
    },
    {
      q: 'How are insurance appointment setting pilots usually priced?',
      a: 'A monthly fee for a count, a setup fee plus a fee per meeting held, or a one-time fee for a block. Ask what is refundable and what is a credit. Our plans are on the pricing page.',
    },
    {
      q: 'What should I check in the first four weeks?',
      a: 'That the mail goes out from domains you do not own, your client list is blocked, spam complaints stay under 0.3%, and every yes is phoned and checked against your floor before a producer sees it.',
    },
  ],
  sources: [
    {
      label: 'Google Workspace Admin Help, "Email sender guidelines": keep spam rates below 0.10% and avoid reaching 0.30%, the limit is 0.3% (read November 30, 2026)',
      url: 'https://support.google.com/a/answer/81126',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, cost per qualified meeting calculator: what one held meeting is worth to your agency',
      url: 'https://www.maxionlabs.com/cost-per-qualified-meeting-calculator',
    },
  ],
}

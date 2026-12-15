import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "how do I get workers comp appointments with 5 to 200 employee businesses without hurting my
 * agency's reputation" (AI-check zero-citation question, 2026-11-30: 9 different domains cited across 3 answers, none us).
 * No Google autocomplete or volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - Gmail spam rate under 0.3%, best practice under 0.10%, bulk sender line 5,000 a day: MEASURED, Google Workspace
 *    Admin Help "Email sender guidelines", page opened 2026-11-30.
 *  - Contact insureds mid-year or quarterly to update payroll and avoid a year-end shock audit: MEASURED, Big I
 *    "Back to Basics, Lead with Workers Compensation Coverage", page opened 2026-11-30. The page gives no renewal lead time.
 *  - The renewal-window table (days before renewal) is OUR OWN ESTIMATE, no study behind it. It says so on the page.
 *  - Offer facts (12 then 15 qualified sales meetings, four tests, domains we own) match /outsourced-sdr-insurance-agency
 *    and 00_foundation/offer-v3.md. No price (Max 2026-11-21).
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE (Cosmo and Heritage are PENDING MAX), so none is quoted.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-15'

export const PAGE: SitePage = {
  path: '/workers-comp-appointment-setting',
  title: 'Workers comp appointment setting without burning your agency name',
  description:
    'How to get workers comp meetings with 5 to 200 employee businesses: renewal and payroll targeting, separate sending domains, and what counts as qualified.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'workers comp appointment setting',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Workers comp appointment setting for 5 to 200 employee businesses, without burning your agency name',
  lede:
    "To get workers comp meetings with 5 to 200 employee businesses without burning your agency's name, go after owners by renewal date and payroll, send from domains that are not yours, and count a meeting as qualified only when the decider is in the room. Keep Gmail spam complaints under 0.3%, Google's hard line, and under 0.10% if you can, so one bad week never reaches your own inbox. Ours are qualified sales meetings held live, 12 in month one and 15 a month after. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'who',
      heading: 'Who to go after, by renewal date and payroll',
      body: (
        <>
          <Idea>Call on the date, not the company.</Idea>
          <p>
            A 40-person roofer is a prospect all year and a buyer for about two months. The date is the first filter. The second is
            payroll. A business that is hiring, or one that just added a second location, is about to get a different premium
            than the one on its policy, and that is a reason to talk that has nothing to do with you.
          </p>
          <p>
            Big I says to reach insureds mid-year, or quarterly for larger ones, so they can update payroll and avoid a
            year-end shock audit (Big I, read November 30, 2026). That works for you the same way. An owner who is worried about
            the audit takes the call.
          </p>
          <p>
            Where the date comes from matters. Treat any renewal date on a list as a guess until the owner says it out
            loud.
          </p>
        </>
      ),
    },
    {
      id: 'timing',
      heading: 'When to send, by days before renewal',
      body: (
        <>
          <Idea>Start the first conversation about 120 days before renewal, and quote later, inside the 60 days or so a quote holds.</Idea>
          <ComparisonTable
            caption="My estimate, no study behind it. Set your own windows from your last 20 workers comp wins."
            columns={['What the owner is doing', 'What to do']}
            rows={[
              {
                label: '120 to 90 days before renewal',
                cells: [
                  'Not comparing yet, but this is when a first conversation fits.',
                  'Start the talking. Ask what they want from the renewal and whether payroll has changed. The quote comes later, since quotes hold for about 60 days.',
                ],
              },
              {
                label: '90 to 60 days before renewal',
                cells: [
                  'The incumbent is about to send the renewal. Open to hearing about a better one.',
                  'Keep the conversation going. Ask for last year payroll and the current carrier, nothing else.',
                ],
              },
              {
                label: '60 to 30 days before renewal',
                cells: ['Has the renewal in hand and is comparing, or is annoyed by it.', 'Best window. Offer to look at the audit and the class codes.'],
              },
              {
                label: 'Under 30 days before renewal',
                cells: ['Mostly decided. A late quote has to beat the one in front of them.', 'Only follow up a reply that already asked for a meeting.'],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'domains',
      heading: 'How not to burn your name',
      body: (
        <>
          <Idea>Your agency domain never sends cold email.</Idea>
          <p>
            Google tells senders to keep spam rates under 0.3% and, as best practice, under 0.10% (Google Workspace Admin Help,
            read November 30, 2026). Past 5,000 messages a day to Gmail you also need DMARC and one-click unsubscribe. If the
            cold email goes out from your agency domain and the rate climbs, your renewal notices and client mail go with it.
          </p>
          <p>
            So the outreach goes from domains we own, never one with your agency name on it, and your client list is suppressed
            before anything sends. Ask any vendor to do the same, in writing. A business owner who is already your client and gets
            a cold email from a lookalike domain is the quickest way to lose that client.
          </p>
        </>
      ),
    },
    {
      id: 'qualified',
      heading: 'What counts as qualified, and a checklist before you start',
      body: (
        <>
          <Idea>A meeting with a $3,000 account fills the calendar like a $25,000 one.</Idea>
          <p>Four tests, signed before anything sends. A meeting that fails one is replaced, a no-show too.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Premium above your floor. Work it out from payroll times your class rate before you accept the meeting.</li>
            <li>A need now, or a renewal inside 3 months.</li>
            <li>Inside your counties and your carriers&apos; appetite for the class.</li>
            <li>The decider in the room, the owner or whoever signs the audit, not the office manager.</li>
          </ul>
          <p>Before you start, check these six.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Cold email goes out from domains that are not yours.</li>
            <li>Your client list is blocked before the first send.</li>
            <li>The renewal date is a guess until the owner confirms it.</li>
            <li>You know your premium floor in dollars.</li>
            <li>Someone phones every yes before it reaches a producer.</li>
            <li>You have the class codes your carriers will write, so you do not chase the rest.</li>
          </ul>
          <p className={MUTED}>
            More on the four tests on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and who does the calling on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            . Providers that name workers comp are compared on the{' '}
            <a href="/best/appointment-setting-companies-for-workers-comp-agencies" className={LINK}>
              appointment setting for workers comp agencies page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'producer-or-meetings',
      heading: 'If the producers are the limit',
      body: (
        <>
          <p>
            More meetings only help if someone is free to sit in them. If your producers are full, you need a seat filled, not
            meetings. I laid out that math on{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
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
            A 20-minute call with me, no sales rep. Bring your counties, your floor and the classes you want, and I&apos;ll
            show you how many owners in your state renew in the next 90 days. The{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>{' '}
            has the plans.{' '}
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
      q: 'When should I contact a business about workers comp?',
      a: 'My estimate is to start the conversation about 120 days before renewal and quote later, inside the 60 days or so a quote holds. The best window to quote is 60 to 30 days, when the owner has the renewal in hand. Big I also says to reach insureds mid-year to update payroll. Treat a predicted renewal date as a guess until the owner confirms it.',
    },
    {
      q: 'Will cold email hurt my agency reputation?',
      a: 'Not if it never leaves your domain. Google wants spam rates under 0.3% and best practice is under 0.10%. We send from domains we own, never one with your name, and your client list is blocked first.',
    },
    {
      q: 'What counts as a qualified workers comp meeting?',
      a: 'Premium above your floor, a need now or inside 3 months, your counties and carrier appetite, and the decider in the room. Fail one and the meeting is replaced.',
    },
    {
      q: 'Does this work for a solo agent or a personal lines shop?',
      a: 'No. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'Google Workspace Admin Help, "Email sender guidelines": spam rate under 0.3%, best practice under 0.10%, bulk sender line 5,000 messages a day (read November 30, 2026)',
      url: 'https://support.google.com/a/answer/81126',
    },
    {
      label: 'Big I (Independent Insurance Agents & Brokers of America), "Back to Basics: Lead with Workers Compensation Coverage": reach insureds mid-year to update payroll and avoid a year-end shock audit (read November 30, 2026)',
      url: 'https://www.independentagent.com/vu_resource/lead-with-workers-compensation-coverage/',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
  ],
}

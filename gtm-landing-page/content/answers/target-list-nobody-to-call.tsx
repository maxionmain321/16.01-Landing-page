import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "we have a list of who we want to write but nobody to make the phone calls, what do we do"
 * (AI-check zero-citation question, 2026-11-30: 8 different domains cited, none us). No Google autocomplete or volume
 * measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - Payscale, SDR average salary $53,192 in 2026 (667 profiles, updated Nov 08 2026): MEASURED, page opened 2026-11-30.
 *  - BLS Occupational Outlook Handbook, insurance sales agents median $62,280 in May 2025 (page modified Aug 27 2026):
 *    MEASURED, page opened 2026-11-30. All insurance sales agents, personal lines included, so it is context, not a commercial producer figure.
 *  - Every "weeks to the first meeting" and every cost line for a virtual assistant is OUR OWN ESTIMATE and says so on the page.
 *    No VA price is quoted: none was opened live.
 *  - Offer facts (8 qualified sales meetings a month, four tests, domains we own, every yes phoned) match
 *    /outsourced-sdr-insurance-agency and 00_foundation/offer-v3.md. No price (Max 2026-11-21).
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE, so none is quoted.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-11-30'

export const PAGE: SitePage = {
  path: '/target-list-nobody-to-call',
  title: 'A target list and nobody to make the phone calls | Maxionlabs',
  description:
    'You know who you want to write but nobody has time to call them. Four ways to get the calls made, what each needs to work, and where each one breaks.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'target list nobody to make the phone calls',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'We have a list of who we want to write but nobody to make the phone calls. What do we do?',
  lede:
    "We have a list of who we want to write but nobody to make the phone calls, so you have four ways out: your own producers, an in-house caller, a virtual assistant, or an outsourced service. A salaried caller averages $53,192 a year (Payscale, 2026) before data, phones and the hours you spend managing them, so the list is the cheap half of the job. Pick by who is free to sit in the meetings, then make whoever calls hand you qualified sales meetings, not names on a spreadsheet. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'why',
      heading: 'Why the list is not the problem',
      body: (
        <>
          <Idea>A list nobody works is worth nothing.</Idea>
          <p>
            Most owners who say this have the hard part done. They know the classes they want, the counties, the size of
            business, and often a few hundred names. What they do not have is a person whose whole day is the first
            conversation. Producers are busy servicing the book, and the list sits in a spreadsheet for a quarter.
          </p>
          <p>
            So the question is not where to get more names. It is who calls, who checks that the yes is real, and who sits in the
            room. Those can be three different people, and that is where most of the fixes go wrong.
          </p>
        </>
      ),
    },
    {
      id: 'options',
      heading: 'The four ways to get the calls made',
      body: (
        <>
          <Idea>Same list, four very different jobs for you.</Idea>
          <ComparisonTable
            caption="My view, from what I see owners try. The weeks are my estimate, no study behind them. Salary figures are linked in the sources."
            columns={['Own producers', 'In-house caller', 'Virtual assistant', 'Outsourced service']}
            rows={[
              {
                label: 'What it needs to work',
                cells: [
                  'A protected block in the calendar, the same hours every week, and a rule that service work waits.',
                  'A hire, a script, the list, a phone line, data, and someone who manages them every week.',
                  'Your script, your list, your number, a written definition of qualified, and someone who checks every yes.',
                  'A written definition of qualified, your premium floor and counties, your approval of the list and copy, and a call to every yes before a producer sees it.',
                ],
              },
              {
                label: 'What it costs you',
                cells: [
                  'Producer time, the most expensive time you have. BLS puts the median for all insurance sales agents at $62,280 a year (May 2025).',
                  'About $53,192 a year base (Payscale, 2026), plus data, tools and your hours managing them.',
                  'The lowest cash cost of the four. I have no sourced rate to quote, so ask for the hourly rate and hours in writing.',
                  <>
                    A monthly plan or a fee per meeting held. The{' '}
                    <a href="/pricing" className={LINK}>
                      pricing page
                    </a>{' '}
                    has ours.
                  </>,
                ],
              },
              {
                label: 'Weeks to a qualified meeting',
                cells: [
                  '1 to 2 weeks, but it stops the first time a renewal lands.',
                  'My estimate is 12 to 24 weeks: hire, train, feed them a list.',
                  'My estimate is 3 to 6 weeks to a first call, and a yes is not a qualified meeting yet.',
                  'Weeks, not months. Ours is 8 qualified sales meetings held live a month.',
                ],
              },
              {
                label: 'Where it breaks',
                cells: [
                  'Service work wins every week and the calls stop, and your best seller is doing the lowest-value hour.',
                  'The caller leaves, or never gets good, and you start over. You also own the domain and the reputation risk.',
                  'Nobody checks who said yes, so the calendar fills with $3,000 accounts and shoppers.',
                  'A vendor that counts a slot on the calendar, not a held meeting. Ask for the definition in writing.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'pick',
      heading: 'Which one to pick, by what you have free',
      body: (
        <>
          <Idea>Choose by who is free to sit in the meeting.</Idea>
          <p>
            If a producer has room and the book is small enough to wait, let them call for 8 weeks. It costs nothing but their
            time, and you learn which classes pick up. If your producers are full, more calls only make a pile no one can
            work, and you need a seat filled before anything else. I walk through that on the{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              producer or more meetings
            </a>{' '}
            page.
          </p>
          <p>
            A virtual assistant is fine for dialing and for reading a script. It is a weak fit for deciding whether the owner on
            the phone meets your floor. If you go that way, you still need someone who qualifies every yes.
          </p>
          <p>
            An outsourced service fits when you want meetings without hiring, training or owning the sending. What to ask a vendor
            is on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            . We run ours mainly by email, from domains we own, and our team phones every yes before it reaches a producer. If
            you specifically want a calling room, say so up front and ask for it in writing.
          </p>
        </>
      ),
    },
    {
      id: 'handover',
      heading: 'What to hand over before anybody calls',
      body: (
        <>
          <Idea>Whoever calls can only be as good as what you tell them.</Idea>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your premium floor in dollars, so nobody books a $3,000 account into a producer&apos;s week.</li>
            <li>Your counties and the classes your carriers will write.</li>
            <li>A need now, or a renewal inside 3 months, as the test for a yes.</li>
            <li>The decider is the owner or whoever signs the audit, not the office manager.</li>
            <li>Your client list, so nobody phones the people who already pay you.</li>
          </ul>
          <p>
            Those are the four tests we sign before anything sends, and they work for a producer or a hire too. The full version
            is on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and if you want to know what a held meeting is worth before you pick, use the{' '}
            <a href="/cost-per-qualified-meeting-calculator" className={LINK}>
              cost per qualified meeting calculator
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
            A 20-minute call with me, no sales rep. Bring the list, your floor and your counties, and I&apos;ll tell you which of
            the four fits your agency, even when it is not us.{' '}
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
      q: 'We have a list of who we want to write but nobody to make the phone calls. What do we do?',
      a: 'You have four choices, your own producers, an in-house caller, a virtual assistant, or an outsourced service. Choose by who is free to sit in the meetings, and make whoever calls hand over qualified sales meetings that meet your premium floor, not just names.',
    },
    {
      q: 'Can a virtual assistant make the calls for an insurance agency?',
      a: 'Yes, for dialing and reading a script. It is a weak fit for qualifying, so someone on your side has to check every yes against your floor and counties before a producer spends an hour on it.',
    },
    {
      q: 'Should my producers just make the calls themselves?',
      a: 'For a few weeks, if one has room. It stops the first time renewals land, and it costs your best seller their highest-value hours, so treat it as a test, not the plan.',
    },
    {
      q: 'Do you make the phone calls for us?',
      a: 'Our first touch is email, from domains we own, never one with your name. Our team phones every yes before it reaches your producer. If you want a dedicated calling room, tell us up front and get it in writing.',
    },
  ],
  sources: [
    {
      label: 'Payscale, Sales Development Representative (SDR) salary, United States: average $53,192 in 2026, 667 profiles, updated November 8, 2026 (read November 30, 2026)',
      url: 'https://www.payscale.com/research/US/Job=Sales_Development_Representative_(SDR)/Salary',
    },
    {
      label: 'US Bureau of Labor Statistics, Occupational Outlook Handbook, insurance sales agents: median annual wage $62,280 in May 2025, all insurance sales agents, page modified August 27, 2026 (read November 30, 2026)',
      url: 'https://www.bls.gov/ooh/sales/insurance-sales-agents.htm',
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

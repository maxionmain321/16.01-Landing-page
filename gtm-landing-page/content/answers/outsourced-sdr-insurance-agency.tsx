import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "outsourced SDR for an independent insurance agency" (AI-check gap 2026-11-28).
 * Why it exists: the weekly ChatGPT-search check (OPS _system/data/ai-visibility/runs.csv) asked this question 7 times on
 * 2026-11-28; Maxionlabs was cited 0 times while cfemarketingservices.com, callingagency.com, abstraktmg.com and
 * leadsurex.com were cited. No Google autocomplete or volume was measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - Payscale, average SDR salary 2026 $53,192: MEASURED, page opened 2026-11-30. Same figure now on /pricing and the appointment-setting page (updated 2026-11-30).
 *  - "$1,000 each" at a 50% close: Insurance Journal, Randy Schwantz, Dec 2018, line opened 2026-11-30.
 *  - Our column is how we work, from 00_foundation/offer-v3.md and /pricing (never the price, Max 2026-11-21).
 *  - The "in-house" column states only what an in-house SDR is by construction (your payroll, your domain, your hours).
 *  - The per-appointment column is what to ask, not a claim about any one vendor. No competitor is described.
 *  - Proof: funnel-tracker row "EU tender procurement software", QUOTABLE, quoted as written: "19 qualified meetings held
 *    in one month". Historical, engagement ended by the client 2026-10-05. The construction-software row is older than 7
 *    days (verified 2026-11-21) and is linked, not quoted.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-16'

export const PAGE: SitePage = {
  path: '/outsourced-sdr-insurance-agency',
  title: 'Outsourced SDR for an independent insurance agency | Maxionlabs',
  description:
    'What an outsourced SDR does for a commercial P&C agency, when it beats hiring one in-house, and five questions to ask a vendor before you pay.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'outsourced SDR for an independent insurance agency',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Outsourced SDR for an independent insurance agency: what you get, and what to ask before you pay',
  lede:
    "An outsourced SDR for a commercial agency is someone off your payroll who finds business owners, gets them to say yes, and puts qualified sales meetings in front of your producers, ours are held live, on plans sized to your agency. It beats an in-house SDR when you can't spend 3 to 6 months hiring and feeding one, Payscale's 2026 average base is $53,192 before data, tools and your hours. Ask any vendor who checks the yes against your floor before your producer sees it. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-it-does',
      heading: 'What an outsourced SDR does, in four jobs',
      body: (
        <>
          <Idea>Find them, get a yes, check the yes, hand it over.</Idea>
          <p>
            That&apos;s the whole job, in insurance or anywhere else. Most outsourced SDRs get paid at job two, when the owner
            agrees, and nobody does job three, checking that yes against your rules. I wrote up the four jobs on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              commercial insurance appointment setting page
            </a>
            .
          </p>
          <p>
            For a commercial shop job three is the one that matters, because a meeting with a $3,000 account fills the calendar
            the same as a meeting with a $25,000 one.
          </p>
        </>
      ),
    },
    {
      id: 'compare',
      heading: 'In-house SDR, per-appointment service, or an outsourced SDR that checks the meeting',
      body: (
        <>
          <Idea>Same title, three different deals.</Idea>
          <ComparisonTable
            caption="The in-house column is what a salaried hire is by construction (Payscale, 2026). The middle column is what to ask any per-appointment vendor, not a claim about one. Our column is how we work."
            columns={['In-house SDR', 'Per-appointment service', 'Maxionlabs, outsourced']}
            rows={[
              {
                label: 'What you pay',
                cells: [
                  'About $53,192 base (Payscale, 2026), plus data, email infrastructure and your hours managing them.',
                  'A fee per appointment. At a 50% close that works out to $1,000 a sale (Insurance Journal, 2018). Ask what the fee is.',
                  <>
                    A monthly plan sized to your agency, month to month, no share of your commission. See the{' '}
                    <a href="/pricing" className={LINK}>
                      pricing page
                    </a>
                    .
                  </>,
                ],
              },
              {
                label: 'What counts as a meeting',
                cells: [
                  'Whatever you define and then manage.',
                  'Whatever the contract says. Ask for it in writing, with the premium floor.',
                  'Four tests you sign before anything sends: premium above your floor, a need now or inside 3 months, your counties and appetite, the decider in the room.',
                ],
              },
              {
                label: 'Time to the first qualified sales meeting',
                cells: [
                  'Hire, train and give them a list first. I put it at 3 to 6 months, my estimate.',
                  'Ask how long to the first one and who is on the phone.',
                  '12 qualified sales meetings held live in month one, 15 a month after.',
                ],
              },
              {
                label: 'When a meeting misses',
                cells: [
                  'You paid the salary anyway.',
                  'Ask whether a no-show or a wrong-size account is replaced or refunded.',
                  'A no-show is replaced, and a credit comes off for every meeting under the number.',
                ],
              },
              {
                label: 'Whose name is on the email',
                cells: [
                  'Your domain, your name.',
                  'Ask. Some put your agency name on their script.',
                  'Domains we own, never one with your name on it. Every yes gets a call from us before your producer sees it.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'when-it-wins',
      heading: 'When outsourced beats hiring, and when it does not',
      body: (
        <>
          <Idea>It wins when your producers close fine and run out of owners to sit with.</Idea>
          <p>
            If your producers close and don&apos;t have enough owners to sit across from, outsourced is faster than a hire and
            the miss is on the vendor. If your setter already lands 15 qualified meetings a month, keep them.
          </p>
          <p>
            If the producers themselves are the limit, you need a seat filled, not meetings. I laid out that math on{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
            </a>
            . Comparing vendors by name? See{' '}
            <a href="/best/outsourced-sdr-companies-for-insurance-agencies" className={LINK}>
              SDR companies
            </a>
            ,{' '}
            <a href="/best/cold-email-agencies-for-insurance-agencies" className={LINK}>
              cold email agencies
            </a>{' '}
            and{' '}
            <a href="/best/telemarketing-companies-for-insurance-agencies" className={LINK}>
              telemarketing companies
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'ask-a-vendor',
      heading: 'Five things to ask any vendor before you pay',
      body: (
        <>
          <Idea>The answers sort them in one call.</Idea>
          <ul className="list-disc pl-5 space-y-2">
            <li>Who checks the yes against my premium floor, and when, before or after my producer is on the calendar?</li>
            <li>What premium did your last three meetings carry?</li>
            <li>What happens to a no-show, and to a meeting that fails my floor?</li>
            <li>Whose domain does the outreach come from, and whose name is on it?</li>
            <li>Do you work for another agency in my counties while you work for me?</li>
          </ul>
          <p className={MUTED}>
            For us the last answer is no, the territory lock is in the plan and a meeting we set for you is never resold.
          </p>
        </>
      ),
    },
    {
      id: 'proof',
      heading: 'What it looks like in another industry',
      body: (
        <>
          <Idea>Same model, different buyer.</Idea>
          <p>
            For an EU tender procurement software company we held 19 qualified meetings in one month, emailing companies
            that had just won a public tender. The client ended the engagement in October 2026, so it&apos;s history, not a
            promise. Insurance is a different buyer with a different floor, which is why the four tests above are yours to set.
          </p>
          <p>
            <a href="/case-studies/eu-tender-software" className={LINK}>
              The full EU tender software case
            </a>{' '}
            has how the meetings were counted.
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
            A 20-minute call with me, no sales rep. Bring your lines, counties and floor, and I&apos;ll show you how many
            owners in your state have a reason to talk today.{' '}
            <a href="/#book-call" className={LINK}>
              Book a call
            </a>{' '}
            and ask me who does job three.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does an outsourced SDR do for an insurance agency?',
      a: 'Four jobs. Find businesses in your appetite with a reason to talk now, get the owner to agree, check that yes against your rules, and hand the qualified sales meeting to a producer. Most vendors stop after job two.',
    },
    {
      q: 'Is an outsourced SDR cheaper than hiring one?',
      a: 'A hire averages $53,192 base (Payscale, 2026) before data, tools and your hours, and runs whether 15 meetings land or 3. An outsourced plan is a monthly fee sized to your agency with a credit per miss. The pricing page has the terms.',
    },
    {
      q: 'What counts as a qualified meeting?',
      a: 'A meeting that passes four tests: premium above your floor, a need now or inside 3 months, inside your counties and carrier appetite, and the decider in the room. Fail one and it is replaced, same for a no-show.',
    },
    {
      q: 'Does this work for a solo agent or a personal lines shop?',
      a: 'No. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'Payscale, Sales Development Representative (SDR) salary, United States: average $53,192 in 2026 (read November 30, 2026)',
      url: 'https://www.payscale.com/research/US/Job=Sales_Development_Representative_(SDR)/Salary',
    },
    {
      label: 'Insurance Journal, Randy Schwantz, "Should You Hire an Appointment Setter?" (December 17, 2018): "If you can close 50 percent of the time, the cost of a sale becomes $1,000 each" (read November 30, 2026)',
      url: 'https://www.insurancejournal.com/magazines/mag-ideaexchange/2018/12/17/511777.htm',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, case: 19 qualified meetings held in one month for an EU tender procurement software company',
      url: 'https://www.maxionlabs.com/case-studies/eu-tender-software',
    },
  ],
}

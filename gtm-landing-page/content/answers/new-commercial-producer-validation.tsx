import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Answer page for "how long does a new commercial insurance producer take to validate and how do I protect the agency
 * during that time" (AI-check zero-citation question, 2026-11-30: 8 different domains cited across 3 answers, none us).
 * No Google autocomplete or volume measured for this wording, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - "about three years" to validate, "one year" the minimum, salary drops by a third in year two and again in year
 *    three, commission only by year four, $50,000 salary at 25% = $200,000 renewable commission: MEASURED, Pie
 *    Insurance "producer validation", opened 2026-11-30. The page is undated; it cites Independent Agent (Nov 2021) and
 *    Agency Consulting Group. NUPP (net unvalidated producer payroll) named by Reagan Consulting per the same page.
 *  - Validation rates historically poor, structured onboarding and mentorship: MEASURED, Zywave blog, published
 *    2026-09-22, opened 2026-11-30. Blaney quote as printed there.
 *  - The month-by-month scorecard targets are OUR OWN ESTIMATE, labelled so on the page. Pie says to set targets from
 *    your own agency data.
 *  - Offer facts (12 then 15 qualified sales meetings) from 00_foundation/offer-v3.md. No price (Max 2026-11-21).
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE, so none is quoted.
 *  - Legal: the page says only "have a lawyer in your state write it".
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): newer producers need a pipeline (at the 3-call floor). Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/new-commercial-producer-validation',
  title: 'New commercial producer validation: how long, and how to protect the agency',
  description:
    'How long a new commercial insurance producer takes to validate, a month-by-month scorecard, and how to protect the agency while the draw runs.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'new commercial producer validation',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies hiring a producer. Not for solo agents or personal lines shops.',
  h1: 'New commercial producer validation: how long it takes, and how to protect the agency while it does',
  lede:
    "A new commercial producer takes about three years to validate, and one year is the minimum, per Independent Agent magazine and Agency Consulting Group as quoted by Pie Insurance. Validated means the renewing commission they bring in covers what you pay them, $200,000 against a $50,000 salary at a 25% rate in Pie's example. You protect the agency with a draw that steps down, written goals checked every month and a lawyer in your state writing the agreement, and meetings held live with owners fix the one thing a draw cannot buy, a full calendar. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'how-long',
      heading: 'How long validation takes',
      body: (
        <>
          <Idea>Plan for three years. Judge it at one.</Idea>
          <p>
            Pie Insurance says a new producer should validate in about three years with proper training, and that one year is
            the minimum (Pie Insurance, read November 30, 2026). Its page is undated and quotes Independent Agent and Agency
            Consulting Group, so treat the three years as the common planning number, not a measured average.
          </p>
          <p>
            The math is simple. Salary divided by your commission rate is the renewing commission the producer has to bring in:
            $50,000 divided by 25% is $200,000. Use your own rate. Lines pay different rates, Pie&apos;s example has 20% for
            homeowners and 10% for auto, so a mix of lines moves the number.
          </p>
          <p>
            Zywave&apos;s recap of the growth leaders on the subject, September 22, 2026, says validation rates have been poor
            and points at the agency, not the hire: onboarding, mentorship and the tools. One of them put it as &ldquo;We have at
            times failed producers versus they&apos;ve failed us.&rdquo; (Zywave, read November 30, 2026).
          </p>
        </>
      ),
    },
    {
      id: 'scorecard',
      heading: 'The month-by-month scorecard',
      body: (
        <>
          <Idea>Check the same five lines every month, and write the numbers down on day one.</Idea>
          <ComparisonTable
            caption="The targets are my estimate, no study behind them. Pie says to set yours from your own agency data. Change the numbers, keep the five lines."
            columns={['Months 1 to 3', 'Months 4 to 6', 'Months 7 to 12']}
            rows={[
              {
                label: 'Meetings held with owners a month',
                cells: ['6 or more. Calendar full is the whole job.', '8 or more.', '8 or more, and half come from his own network.'],
              },
              {
                label: 'Proposals out a month',
                cells: ['2 or more.', '4 or more.', '4 or more, with a reason for each loss.'],
              },
              {
                label: 'New accounts closed',
                cells: ['None expected. Do not judge here.', 'The first one, or a clear near miss.', 'One every two months or better.'],
              },
              {
                label: 'Draw as a share of what he has written',
                cells: ['All draw, nothing to compare.', 'Track it, no verdict yet.', 'Compare to the $200,000 line on your own rate.'],
              },
              {
                label: 'Your call',
                cells: [
                  'Fix the system: leads, list, mentor time.',
                  'Fix the pitch: sit in on his meetings.',
                  'No close in a year and nothing trending up, Pie says it may be time to move on.',
                ],
              },
            ]}
          />
          <p className={MUTED}>
            Pie also names net unvalidated producer payroll as a percent of net revenue, which Reagan Consulting calls the best
            overall measure, with no target. Keep it, it shows what the whole class of hires costs you.
          </p>
        </>
      ),
    },
    {
      id: 'protect',
      heading: 'How to protect the agency during the ramp',
      body: (
        <>
          <Idea>A draw that steps down, goals in writing, and a lawyer for the rest.</Idea>
          <p>
            The pay shape Pie describes is a guaranteed salary in year one plus full commission, a third less in year two, a
            third less again in year three, and commission only by year four. That caps what a miss costs you. Put the sales
            needed to validate in writing on day one, and check them in the scorecard above.
          </p>
          <p>
            Vesting, who owns the book if he leaves, and the non-solicit are where the real money sits. I am not going to
            tell you what is enforceable, it changes by state. Have a lawyer in your state write it before the producer starts,
            not after the first good year.
          </p>
        </>
      ),
    },
    {
      id: 'meetings',
      heading: 'Where meetings shorten the ramp',
      body: (
        <>
          <Idea>A draw pays for time. It does not fill a calendar.</Idea>
          <p>
            I can&apos;t tell you meetings cut the three years, nobody has that number. What I can say is that the first months
            of validation are spent finding owners to sit across from, and that is the part you can buy. Ours are qualified
            sales meetings, held live, 12 in month one and 15 a month after, so a new producer starts with a full calendar
            and the scorecard shows you the pitch, not the pipeline.
          </p>
          <CallDataBox findings={['new-producers']} />
          <p>
            Whether to hire or buy meetings first is on{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
            </a>
            . How we count a meeting is on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and who makes the calls is on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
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
            A 20-minute call with me, no sales rep. Bring the producer&apos;s start date and your draw terms, and we&apos;ll
            work out what his first 90 days of meetings look like. The{' '}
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
      q: 'How long does a new commercial producer take to validate?',
      a: 'About three years is the common planning number, with one year the minimum, per Pie Insurance quoting Independent Agent and Agency Consulting Group. Judge the trend at 12 months, not the total.',
    },
    {
      q: 'What does validated mean?',
      a: 'The renewing commission the producer brings in covers what you pay them. In Pie Insurance example, $50,000 of salary at a 25% rate means $200,000 of renewing commission.',
    },
    {
      q: 'How do I protect the agency while a new producer ramps?',
      a: 'A draw that steps down, written validation goals checked every month, and a vesting and non-solicit agreement written by a lawyer in your state. A draw that steps down caps what a miss costs.',
    },
    {
      q: 'Do held meetings shorten validation?',
      a: 'I could not find a published number on that. They remove the empty calendar, the part of the ramp you can fix. Ours are qualified sales meetings held live, 12 in month one and 15 a month after.',
    },
  ],
  sources: [
    {
      label: 'Pie Insurance, "Producer validation": about three years, one year minimum, stepping salary, $200,000 at 25% on a $50,000 salary; page undated, cites Independent Agent (November 2021) and Agency Consulting Group (read November 30, 2026)',
      url: 'https://www.pieinsurance.com/blog/for-agents/producer-validation',
    },
    {
      label: 'Zywave, "Producer validation in 2026: 3 takeaways from the industry\'s top growth leaders" (September 22, 2026): validation rates historically poor, structured onboarding and mentorship (read November 30, 2026)',
      url: 'https://www.zywave.com/blog/producer-validation-in-2026-3-takeaways-from-the-industrys-top-growth-leaders/',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, producer compensation or more sales meetings: the draw and the three-month math',
      url: 'https://www.maxionlabs.com/hire-producer-or-book-meetings',
    },
  ],
}

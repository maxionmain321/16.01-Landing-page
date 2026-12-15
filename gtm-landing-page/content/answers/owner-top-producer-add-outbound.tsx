import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Answer page for "the owner is the top producer and growth stops when I step out, how do I add outbound without
 * hiring" (AI-check zero-citation question, 2026-11-30: ChatGPT-search cited 7 different domains, none us).
 * No Google autocomplete or volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - No external number is used. The hours in the "owner hours freed" worksheet (3, 2, 2, 1) are OUR OWN ESTIMATE, no
 *    study behind them, and the page says so and tells the owner to count their own week.
 *  - "About an hour a week for approvals" is RECORDED in 00_foundation/offer-v3.md section 3 (the honest ask); the page
 *    labels it our estimate.
 *  - Offer facts (12 then 15 qualified sales meetings, four tests, domains we own, client list blocked first, a miss is
 *    replaced) match /workers-comp-appointment-setting and 00_foundation/offer-v3.md. No price.
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE (read 2026-11-30), so none is quoted.
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): more meetings than they can work. Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-27'

export const PAGE: SitePage = {
  path: '/owner-top-producer-add-outbound',
  title: 'Owner is the top producer: add outbound without hiring',
  description:
    'When the owner is the top producer and growth stops when you step out: which sales tasks to hand off, which to keep, and a worksheet for the hours freed.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'owner top producer add outbound',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'The owner is the top producer and growth stops when I step out: how to add outbound without hiring',
  lede:
    "When the owner is the top producer, hand off everything that happens before the meeting (the list, the first outreach, the replies, the scheduling) and keep only the sale in the room. Our estimate is that frees about 8 hours a week, worked out in the worksheet below, and nobody gets hired. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'why',
      heading: 'Why growth stops when the owner steps out',
      body: (
        <>
          <Idea>Every hour you spend finding people to talk to is an hour you aren&apos;t in the room.</Idea>
          <p>
            The top producer is usually the owner, and the owner is also the one quoting, servicing the biggest accounts and
            chasing the next ones. So new business comes in when you have a free week and stops when you don&apos;t. Nobody else
            is doing the part before the meeting, so the calendar goes quiet the moment you step out.
          </p>
          <p>
            <a href="/new-commercial-producer-validation" className={LINK}>Hiring another producer</a> doesn&apos;t fix that on its own, because that person needs meetings too. I wrote up the
            three causes of flat growth on{' '}
            <a href="/why-insurance-agency-stopped-growing" className={LINK}>
              why an agency stops growing
            </a>
            . This page is about cause two, nobody owns new business, when that somebody is you.
          </p>
        </>
      ),
    },
    {
      id: 'worksheet',
      heading: 'The owner hours freed worksheet',
      body: (
        <>
          <Idea>Split your week into what only you can do and what only needs doing.</Idea>
          <ComparisonTable
            caption="Our view and our estimate, no study behind the hours. Replace them with your own week."
            columns={['You keep or hand off', 'Hours a week today (our estimate)', 'Why']}
            rows={[
              {
                label: 'Building the target list',
                cells: ['Hand off', '3', 'Finding businesses, their renewal month and a decider. It needs no producer.'],
              },
              {
                label: 'Writing and sending the first outreach',
                cells: ['Hand off', '2', 'It gets done every week or it does not get done. Your week decides which.'],
              },
              {
                label: 'Replying to a yes and scheduling it',
                cells: ['Hand off', '2', 'A reply that waits two days goes cold.'],
              },
              {
                label: 'Checking the account fits your floor',
                cells: ['Hand off, with your four tests written down', '1', 'You set the floor once. Someone else applies it.'],
              },
              {
                label: 'The sale in the room',
                cells: ['You keep', 'The meeting itself', 'This is the part the account buys from you.'],
              },
              {
                label: 'Quoting and carrier work',
                cells: ['You keep, or hand to your account manager', 'Yours today', 'It stays where the licence and the carrier relationship are.'],
              },
              {
                label: 'Your own referral relationships',
                cells: ['You keep', 'Yours today', 'Referrals are your name. Outbound adds to them, it does not replace them.'],
              },
            ]}
          />
          <p>
            Hand off column adds up to about 8 hours a week on these numbers. That&apos;s the estimate, not your number.
            Here&apos;s how to get yours.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>For 5 working days, write down the minutes you spend on each row. Round up if you&apos;re unsure.</li>
            <li>Mark each row keep or hand off. If you can&apos;t say why you keep it, hand it off.</li>
            <li>Add the hand-off minutes and divide by 5. That&apos;s the hours a week you get back on your own week.</li>
          </ol>
          <p>
            If your total comes out small, outbound won&apos;t change your week much and you&apos;re better off fixing something
            else first.
          </p>
        </>
      ),
    },
    {
      id: 'what-stays',
      heading: 'What stays with you, and the honest limit',
      body: (
        <>
          <p>
            You still sit in the meetings. That is the limit, and it&apos;s a real one. More meetings only help if someone is
            free to take them. If you&apos;re the only one who can run a meeting, tell me how many you can sit in before we
            start, and we plan the targeting around that. If your calendar is already full of servicing, you may need a seat
            filled, and{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
            </a>{' '}
            has the math.
          </p>
          <CallDataBox findings={['too-many']} />
          <p>
            What the meetings are worth to the agency itself, apart from your own week, is on{' '}
            <a href="/insurance-agency-valuation" className={LINK}>
              what new business does to your agency valuation
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'how',
      heading: 'How outbound runs without a hire',
      body: (
        <>
          <p>Three things, and only the first one is yours.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              You decide what counts as qualified, meaning premium above your floor, a need now or a renewal inside 3 months, your counties and
              your carriers&apos; appetite, and the decider in the room.
            </li>
            <li>
              We send from domains we own, never one with your agency name, and your client list is blocked before anything
              sends.
            </li>
            <li>
              Every yes gets a phone call, then lands on your calendar. A meeting that fails a test is replaced, a no-show too.
            </li>
          </ul>
          <p>
            Ours are qualified sales meetings held live, 12 in month one and 15 a month after. About an hour a week of your time
            goes on approvals (our estimate), plus the meetings you sit in. The four tests are explained on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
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
            A 20-minute call with me, no sales rep. Bring the worksheet with your own hours and I&apos;ll tell you straight
            whether it frees enough of your week to be worth it. The{' '}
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
      q: 'How do I add outbound when I am the top producer and don’t want to hire?',
      a: 'Hand off the list, the first outreach, the replies and the scheduling, and keep the sale in the room. Our estimate is about 8 hours a week handed off. Count your own week to get your number.',
    },
    {
      q: 'What should the owner hand off first?',
      a: 'Replies and scheduling, because a yes that waits two days goes cold. Then the list and the first outreach. Keep the sale, the quoting and your own referral relationships.',
    },
    {
      q: 'How much of my time does this still take?',
      a: 'About an hour a week on approvals, our estimate, plus the meetings you sit in. If you can only take a few meetings a month, say so before we start.',
    },
    {
      q: 'Does this work for a solo agent or a personal lines shop?',
      a: 'No. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'Maxionlabs, why an insurance agency stops growing: the three causes and the calendar-and-book check',
      url: 'https://www.maxionlabs.com/why-insurance-agency-stopped-growing',
    },
    {
      label: 'Maxionlabs, producer compensation or more sales meetings: what each option costs over 3, 12 and 36 months',
      url: 'https://www.maxionlabs.com/hire-producer-or-book-meetings',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
  ],
}

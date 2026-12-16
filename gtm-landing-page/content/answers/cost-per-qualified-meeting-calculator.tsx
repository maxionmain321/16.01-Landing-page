import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { PRICE_FLEX_LINE } from '@/lib/pricing-copy'
import { MUTED, INK, SERIF } from '@/components/home/InsuranceHome'
import { CostPerMeetingCalculator } from '@/components/answer/CostPerMeetingCalculator'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Answer page for the owner question "how much should I pay for a qualified commercial insurance meeting?" Asked in our
 * weekly AI check (2026-11-28), and "cost per meeting vs one new account" is an objection on 6 of 19 insurance sales
 * calls (knowledge_base/maxionlabs-acquisition/seo-call-mined-questions-2026-11-30.md, RECORDED). No Google demand
 * measured, so the page sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Every number on the page is an illustration of the arithmetic and says so. No market benchmark is shown: a typical
 * commission rate or close rate would need a source opened live, and none was. The close rate of 1 in 5 is the
 * assumption the other guides use (offer-v3: 24 meetings, about 5 accounts), assumed, not measured.
 * First-year break-even on NET contribution (offer-v3 First-year break-even), no gross or multi-year total. No price is quoted;
 * PRICE_FLEX_LINE is the canonical line and the number lives on /pricing.
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): run the ROI out loud, money personal or unplanned. No Maxionlabs price in the box. Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/cost-per-qualified-meeting-calculator',
  title: 'Cost per qualified meeting calculator for insurance',
  description:
    'What one qualified meeting is worth to a commercial insurance agency, and the most you can pay for one. A calculator, the formula and a worked example.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'cost per qualified meeting calculator',
}

const A = 'text-accent hover:underline underline-offset-4'

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'How much should you pay for a qualified sales meeting with a commercial insurance owner?',
  lede:
    'Up to what one held meeting is likely to earn you in the first year, and not a dollar more. That is your break-even price. In the example below, an account with $50,000 of premium at a 12% commission leaves $3,600 net after producer pay and servicing, and with 1 in 5 held meetings closing, one meeting is worth $720. Those are example numbers, not a market figure. Put in yours and the page works out your own break-even.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'meeting-vs-account',
      heading: 'Compare a meeting to the commission on one account',
      body: (
        <>
          <Idea>A meeting looks expensive until you remember it is one fifth of an account.</Idea>
          <p>
            Owners tell me a price per meeting feels high. It is when you set it next to nothing. Set it next to what an
            account pays and it looks different. If 1 in 5 held meetings closes, you pay for 5 meetings to win 1
            account. So the price of an account is 5 times the price of a meeting, and the account pays you every year
            you keep it.
          </p>
          <p>
            That is why cost per lead is the wrong number. A lead may never turn into a conversation. A held meeting
            with the owner, in the room, is the thing your producers close from.
          </p>
          <CallDataBox findings={['roi-out-loud', 'money-personal']} />
        </>
      ),
    },
    {
      id: 'meeting-calculator',
      heading: 'What one held meeting is worth to your agency',
      body: (
        <>
          <p>
            It starts on an example, so you see the answer before you touch it. The defaults are illustrations, not a
            benchmark and not a market figure, and the 40% for producer split plus servicing is our assumption. Change
            all four to yours.
          </p>
          <CostPerMeetingCalculator />
          <div className="flex flex-col gap-3">
            <p className={`${SERIF} text-lg ${INK}`}>The formula</p>
            <p>
              What one held meeting is worth = premium x commission rate x (1 - producer split and servicing %) x close
              rate. The break-even price per held meeting is the same number, and it counts the first year only.
            </p>
            <p className={`${SERIF} text-lg ${INK}`}>The example, worked by hand</p>
            <ol className="list-decimal pl-5 flex flex-col gap-2">
              <li>$50,000 x 12% = $6,000 of commission on one account in its first year.</li>
              <li>$6,000 minus 40% = $3,600 net first year, after producer split and servicing.</li>
              <li>$3,600 x 20% = $720 for one held meeting, because 1 in 5 closes.</li>
              <li>1 in 5 means about 5 held meetings for each account you win.</li>
            </ol>
            <p>
              If you keep the account, each renewal year adds about $3,600 net. That is not counted in the break-even,
              and there is no multi-year total here.
            </p>
            <p className={`text-sm ${MUTED} leading-relaxed`}>
              All four inputs are illustrative. The $50,000, the 12% and the 20% are mine to show the arithmetic, not a
              benchmark, and I did not find a published figure I could open for any of them. The 40% is our assumption,
              so use your own producer pay and servicing, plus owner time if it applies. Break-even is the floor, not
              a reason to buy. You want profit above it, and the first year only, so the cash comes in over the year.
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'what-it-leaves-out',
      heading: 'What the number leaves out, and what to check on the meeting',
      body: (
        <>
          <p>
            Premium is not your commission, and commission is not profit. That is why the calculator takes producer pay
            and servicing off first. Add any extra staff or owner time too. Then compare it with what a new producer
            costs to find the same account, which the{' '}
            <a href="/hire-producer-or-book-meetings" className={A}>
              producer compensation and meetings test page
            </a>{' '}
            walks through.
          </p>
          <p>
            Your close rate is the input to be honest about. Use your own held meetings from the last 12 months. If you
            don&apos;t have the history, 1 in 5 is a fair guess to start from and it is a guess. Replace it after 20
            meetings of your own.
          </p>
          <p>
            Then check the meeting is what you are pricing. It is with the decision maker, above your premium floor, in a
            renewal window you can win, held live. A no-show does not count.{' '}
            <a href="/commercial-insurance-appointment-setting" className={A}>
              Commercial insurance appointment setting
            </a>{' '}
            has the full list.
          </p>
        </>
      ),
    },
    {
      id: 'who-we-are',
      heading: 'What we charge, and where it fits',
      body: (
        <>
          <p>
            We run cold email to commercial owners in your territory, confirm fit and timing, and a qualified sales
            meeting lands on your producer&apos;s calendar. {PRICE_FLEX_LINE} The number is on the{' '}
            <a href="/pricing" className={A}>
              pricing page and how it compares
            </a>
            , and I put it there so you can run it through the calculator above.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'How much should I pay for a qualified commercial insurance meeting?',
      a: 'No more than the net first-year contribution it is likely to earn: premium x commission rate x (1 - producer split and servicing %) x close rate. In our example, $50,000 x 12% x 60% x 20% is $720. Those are illustrative numbers, not a market figure, and yours will differ. It counts the first year only.',
    },
    {
      q: 'What close rate should I use?',
      a: 'Your own, from the meetings held with a new owner in the last 12 months. The example uses 1 in 5, which is an assumption we use for examples and not a measured rate. We did not find a published close rate for commercial insurance meetings that we could open, so there is none on this page.',
    },
    {
      q: 'Why not compare the cost to one account instead of one meeting?',
      a: 'You can, and it gives the same answer. At 1 in 5, an account costs 5 held meetings. If its net first-year contribution is more than 5 times the price of a meeting, the meeting pays back in the first year. The calculator does this for you.',
    },
    {
      q: 'Is cost per meeting or cost per lead the better number?',
      a: 'Cost per held qualified meeting. A lead can sit unanswered and never become a conversation with the owner, and a meeting that was not held cannot close. Price what your producers can actually close from.',
    },
  ],
  sources: [
    {
      label: 'Maxionlabs, pricing page: plans, what qualified means and how it compares to hiring a producer',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, producer compensation and the meetings test',
      url: 'https://www.maxionlabs.com/hire-producer-or-book-meetings',
    },
  ],
}

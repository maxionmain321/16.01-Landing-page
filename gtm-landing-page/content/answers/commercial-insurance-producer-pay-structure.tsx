import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "how should I structure pay for a first commercial insurance producer" (AI-check question: 0 of 7
 * answers cite us; cited insurancejournal.com, independentagent.com, ilbigi.org at 3 of 7, thehartford.com 2).
 * Google autocomplete 2026-12-05 for "commercial insurance producer pay structure" returned no string that equals or
 * extends it (it returned "commercial insurance producer salary", "commercial insurance agent commission structure").
 * Serpstat volume not measured: treg balance too low on 2026-12-05. So it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Scope: the pay plan. The validation timeline and scorecard are /new-commercial-producer-validation; this page only
 * links there.
 *
 * Facts, all opened 2026-12-05 (MEASURED):
 *  - $62,280 median annual wage, insurance sales agents, May 2025; agency employees paid salary only, salary plus
 *    commission or salary plus bonus: BLS Occupational Outlook Handbook.
 *  - Commercial 40% new, 30% renewal; most common 40% new, 25% renewal; commercial new 30% to 40% first year only;
 *    rarely afford much more than 35% new and 25% renewal: Aubrey Lovejoy, IndependentAgent.com (Big I), May 8, 2012.
 *  - Renewal 25% to 35% commercial; new 40% up to 50% (50% usually with 25% renewal); $5,000 a month draw on a
 *    $300,000 book; draws "only as a convenience"; owners may dip into profits until they validate: Schoeffler and Oak,
 *    Insurance Journal, June 15, 2020.
 *  - Straight salary for the first year or two then shift to salary plus commission or straight commission; draw is a
 *    repayable advance, producer owes the agency when the draw exceeds commissions: Shulman, Insurance Journal,
 *    May 19, 2008.
 *  - $50,000 to $70,000 for an experienced hire, 100% draw for a period, draw decreases in year two or three, three
 *    years to validate for experienced hires, up to five years: IA Magazine (Big I), April 3, 2019.
 *  - Do not give ownership in a book and expect the noncompete to hold: Burand, Insurance Journal, March 9, 2026.
 *  - Nonsolicitation the most popular covenant; noncompete six months to two years; California bars noncompetes and
 *    nonsolicitation: Lagos and Tatum, Insurance Journal, April 3, 2017.
 *  - The first-year table is OUR EXAMPLE, built from the BLS median and the 40% commercial new-business split. Labelled
 *    so on the page. Payroll tax and benefits left out.
 *  - Offer facts (12 then 15 qualified sales meetings) from 00_foundation/offer-v3.md via the validation page. No price.
 *  - Proof: none quoted; no insurance row in funnel-tracker.md is QUOTABLE.
 *  - Not used: thehartford.com producer-compensation pages are carrier-to-agency commission, not agency-to-producer pay.
 *    ilbigi.org Agency Compensation 360 page has no figures (results to participants only); its employment-law page
 *    redirects to a member login.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-19'

export const PAGE: SitePage = {
  path: '/commercial-insurance-producer-pay-structure',
  title: 'Commercial insurance producer pay structure for your first hire',
  description:
    'How to pay a first commercial producer: salary, draw, new and renewal splits, what year one costs the agency, and how to protect the book.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'commercial insurance producer pay structure',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

const MONTHLY = 5190
const SPLIT = 0.4
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

const MONTH_ROWS = Array.from({ length: 12 }, (_, i) => {
  const paid = MONTHLY * (i + 1)
  return { label: `Month ${i + 1}`, cells: [usd(MONTHLY), usd(paid), usd(paid / SPLIT)] }
})

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies hiring their first producer. Not for solo agents or personal lines shops.',
  h1: 'Commercial insurance producer pay structure: how to pay your first producer',
  lede:
    "Pay a first commercial producer a salary or a draw for year one, then move them onto commission, with a higher split on new business than renewals, like 40% new and 30% renewal on commercial. For the salary, the BLS median for insurance sales agents is $62,280 a year (May 2025). That means you carry about $62,280 in year one before payroll tax, and they need $155,700 of new commission written at 40% to have covered it. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'structures',
      heading: 'The four ways agencies pay a new producer',
      body: (
        <>
          <Idea>Salary first, commission later. Almost every plan is some version of that.</Idea>
          <p>
            Straight salary for the first year or two, then a shift to salary plus commission or straight commission, is the
            common start, per Insurance Journal (Alan Shulman, May 19, 2008). It costs you the most cash but the producer can
            spend the year in front of owners instead of worrying about rent.
          </p>
          <p>
            A draw against commission is the second shape. The draw is a repayable advance, so when the draw runs ahead of their
            commission, they owe the agency the difference (same article). IA Magazine&apos;s 2019 piece on new commercial
            producers describes a 100% draw for a period, stepping down in year two or three as their own commission takes over.
          </p>
          <p>
            Salary plus commission and straight commission are the other two. The BLS lists salary only, salary plus
            commission and salary plus bonus for agency employees, and commission as the most common pay for experienced
            agents (BLS, May 2025 data).
          </p>
          <p>
            One more thing to know. Insurance Journal (Bill Schoeffler and Catherine Oak, June 15, 2020) says salaries and draws
            should be a convenience for the producer, trued up against what they actually write. Like a $5,000 a month draw on a
            $300,000 book. The draw is cash flow. The split is the real pay.
          </p>
        </>
      ),
    },
    {
      id: 'splits',
      heading: 'What split to pay on new business and renewals',
      body: (
        <>
          <Idea>Pay more for new business than for renewals. Then check you can afford it.</Idea>
          <p>
            The Big I&apos;s Virtual University (Aubrey Lovejoy, May 8, 2012) lists 40% new and 30% renewal for commercial at
            small and mid-size agencies, with 40% new and 25% renewal the most common overall. The same page says most agencies
            can rarely afford much more than 35% new and 25% renewal, and that commercial new commission is usually 30% to 40%,
            first year only.
          </p>
          <p>
            The newer read is close. Insurance Journal in 2020 puts commercial renewal at 25% to 35%, and new business at 40% up
            to 50%, the 50% usually where renewal is 25%. So the range moved a little in eight years, the shape didn&apos;t.
          </p>
          <p>
            Pick a split you can still pay when the producer is validated and their renewals are most of the check. A rich new
            business rate feels cheap in year one because there is little to pay it on. It is the renewal rate you live with.
          </p>
        </>
      ),
    },
    {
      id: 'first-year-cost',
      heading: 'What the first year costs the agency before they pay for themselves',
      body: (
        <>
          <Idea>Count the cash you are out, and the new commission it takes to cover it.</Idea>
          <p>
            Here is year one worked out month by month. Two cited figures go in: the BLS median wage of $62,280 a year, paid as
            a flat salary or draw of $5,190 a month, and the 40% new business split for commercial from the Big I page. The
            right column is the new commission they have to have written by that month for their 40% to cover everything you paid
            them so far.
          </p>
          <ComparisonTable
            caption="An example built from two cited figures, not a benchmark: the BLS median wage ($62,280 a year, May 2025) and the 40% commercial new business split (Big I Virtual University). Payroll tax, benefits and their expenses are not in it. Swap in your own salary and split."
            columns={['Paid this month', 'Paid so far (your cash out)', 'New commission written to cover it at 40%']}
            rows={MONTH_ROWS}
          />
          <p>
            So by month 12 you are $62,280 out, and they need $155,700 of new commission on the books to have earned it at 40%.
            Under a draw, that same $62,280 is what they owe back if they haven&apos;t written it.
          </p>
          <p>
            Validated is the next line. To carry $62,280 a year on renewals alone at a 30% renewal split, they need a renewing
            book of $207,600. IA Magazine quotes three years for even an experienced hire to validate, and up to five from
            onboarding. Pay held flat for three years is $186,840 in pay alone, before any commission comes back. Most plans
            step the salary down to cut that, and the{' '}
            <a href="/new-commercial-producer-validation" className={LINK}>
              validation page
            </a>{' '}
            has the timeline and a monthly scorecard.
          </p>
          <p className={MUTED}>
            IA Magazine (2019) also quotes an owner saying an experienced hire may need $50,000 to $70,000 a year just to keep
            their bills paid, so the BLS median sits inside what owners report.
          </p>
        </>
      ),
    },
    {
      id: 'protect',
      heading: 'How to protect the agency with book ownership and a non-solicit',
      body: (
        <>
          <Idea>Write down who owns the book before they write the first policy.</Idea>
          <p>
            Chris Burand in Insurance Journal (March 9, 2026) puts it plainly: do not give ownership in a book and then expect
            your noncompete to be upheld. If you want vesting, Burand warns deferred pay runs into federal tax rules (Section 409A),
            so it needs a proper document. The Big I page above says book ownership is for the people who will carry on the
            agency, not a form of pay.
          </p>
          <p>
            The non-solicit is the one that matters most. Insurance Journal (Jeff Lagos and Tony Tatum, April 3, 2017) calls
            it the most popular covenant in insurance, because it stops them soliciting your clients and prospects. A noncompete
            usually runs six months to two years, and that piece says California bars both. Every state is different, so have a lawyer in
            your state write it before the producer&apos;s first day.
          </p>
          <p>
            For a draw, put the repayment terms in the same agreement. A draw nobody can collect is a salary you didn&apos;t
            budget for.
          </p>
        </>
      ),
    },
    {
      id: 'meetings',
      heading: 'Where meetings fit into the pay plan',
      body: (
        <>
          <Idea>You are paying $5,190 a month for their time. It pays back only if their calendar fills with owners.</Idea>
          <p>
            Every month in the table above where they aren&apos;t in front of owners is a month of pay with nothing written
            against it. That part you can buy. Ours are <a href="/commercial-insurance-appointment-setting" className={LINK}>qualified sales meetings</a>, held live, 12 in month one and 15 a month
            after, so the draw goes on meetings instead of on building a list.
          </p>
          <p>
            Whether to hire first or buy meetings first is on{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
            </a>
            . What one held meeting is worth to your agency is on the{' '}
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
            A 20-minute call with me, no sales rep. Bring the salary or draw you are thinking of and your splits, and we&apos;ll
            work out how many meetings the producer&apos;s first 90 days need to cover it. The{' '}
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
      q: 'Should a first commercial producer get a salary or a draw?',
      a: 'Either works. A salary for the first year or two is the common start, then a shift to commission. A draw is an advance the producer owes back if commission falls short, so it puts more risk on them and needs the repayment terms in writing.',
    },
    {
      q: 'What commission split should I pay on new business and renewals?',
      a: 'Commercial is commonly 40% new and 30% renewal per the Big I Virtual University, and Insurance Journal in 2020 put renewal at 25% to 35% and new at 40% up to 50%. Pick a renewal rate you can still afford once renewals are most of the producer’s pay.',
    },
    {
      q: 'How much does a new producer cost the agency in year one?',
      a: 'At the BLS median of $62,280 a year, you are $62,280 out by month 12 before payroll tax and benefits, and the producer needs $155,700 of new commission written at 40% to have covered it. That is our example from cited figures, not a benchmark.',
    },
    {
      q: 'Who owns the book if the producer leaves?',
      a: 'Whatever the agreement says, so write it down before the producer starts. Burand warns that giving a producer ownership weakens your noncompete. A non-solicit is the most common protection, and enforceability changes by state, so a lawyer in your state should write it.',
    },
  ],
  sources: [
    {
      label:
        'U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, Insurance Sales Agents: median annual wage $62,280, May 2025; salary only, salary plus commission or salary plus bonus for agency employees (read December 5, 2026)',
      url: 'https://www.bls.gov/ooh/sales/insurance-sales-agents.htm',
    },
    {
      label:
        'Aubrey Lovejoy, IndependentAgent.com (Big I Virtual University), "How Much Should I Pay My Producers?" (May 8, 2012): commercial 40% new, 30% renewal; most common 40% new, 25% renewal; ownership not a form of pay (read December 5, 2026)',
      url: 'https://www.independentagent.com/vu_resource/How-Much-Should-I-Pay-My-Producers/',
    },
    {
      label:
        'Bill Schoeffler and Catherine Oak, Insurance Journal, "What\'s New Today in Producer Compensation?" (June 15, 2020): renewal 25% to 35%, new 40% up to 50%, $5,000 a month draw on a $300,000 book (read December 5, 2026)',
      url: 'https://www.insurancejournal.com/magazines/mag-features/2020/06/15/572064.htm',
    },
    {
      label:
        'Alan Shulman, Insurance Journal, "The Pros and Cons of Producer Compensation Methods" (May 19, 2008): salary for the first year or two then commission; draw is a repayable advance (read December 5, 2026)',
      url: 'https://www.insurancejournal.com/magazines/mag-features/2008/05/19/156363.htm',
    },
    {
      label:
        'Jacquelyn Connelly, IA Magazine (Big I), "The Long Game: Compensating New Commercial Producers" (April 3, 2019): 100% draw for a period, $50,000 to $70,000 for an experienced hire, three to five years to validate (read December 5, 2026)',
      url: 'https://www.iamagazine.com/2019/04/03/the-long-game-compensating-new-commercial-producers/',
    },
    {
      label:
        'Chris Burand, Insurance Journal, "Critical Legal Factors for Producer Contracts" (March 9, 2026): book ownership and noncompetes, Section 409A on deferred pay (read December 5, 2026)',
      url: 'https://www.insurancejournal.com/magazines/mag-features/2026/03/09/860632.htm',
    },
    {
      label:
        'Jeff Lagos and Tony Tatum, Insurance Journal, "A Look at Restrictive Covenants and Obstacles that Keep Producers from Making a Move" (April 3, 2017): nonsolicitation most popular, noncompete six months to two years, California bars both (read December 5, 2026)',
      url: 'https://www.insurancejournal.com/magazines/mag-features/2017/04/03/446014.htm',
    },
    {
      label: 'Maxionlabs, new commercial producer validation: how long it takes and a monthly scorecard',
      url: 'https://www.maxionlabs.com/new-commercial-producer-validation',
    },
  ],
}

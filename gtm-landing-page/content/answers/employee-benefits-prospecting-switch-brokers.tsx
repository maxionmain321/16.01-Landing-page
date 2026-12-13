import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Answer page for "how do I find prospects for employee benefits groups of 10 to 100 employees who are ready to switch
 * brokers" (AI-check zero-citation question, 2026-11-30: 7 different domains cited, none us).
 * No Google autocomplete or volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - A welfare plan covering fewer than 100 participants at the start of the plan year is exempt from filing an annual
 *    report if it meets paragraph (b) (unfunded, insured, or both): MEASURED, 29 CFR 2520.104-20 on Cornell LII, opened
 *    2026-11-30 (page shows its latest amendment as 78 FR 13796, Mar. 1, 2013). Paragraph (a) opened; the unfunded or
 *    insured detail sits in (b)(2) per the page, summarised by secondary sources (Thomson Reuters, Newfront). A 2016
 *    Federal Register proposal to remove the exemption was NOT confirmed as finalised: the CFR page shows no later change.
 *  - DOL Form 5500 datasets: structured data from Form 5500 and Form 5500-SF, "typically updated around the first of each
 *    month", 2025 datasets listed, about 800,000 retirement and welfare plans: MEASURED, DOL EBSA datasets page, opened
 *    2026-11-30. The EFAST2 search page itself returned HTTP 403 to our fetch, so it is not cited.
 *  - Small employer "generally one with 1-50 employees" on the SHOP side: MEASURED, HealthCare.gov small business page,
 *    opened 2026-11-30. Only used to say check your own state's definition.
 *  - The signals table's "how much to trust it" column and the renewal window are OUR OWN ESTIMATE. The page says so.
 *  - Offer facts (12 then 15 qualified sales meetings, four tests) match /workers-comp-appointment-setting and
 *    00_foundation/offer-v3.md. No price.
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE (Cosmo and Heritage are PENDING MAX).
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): benefits cut only, 9 benefits calls: group size or participation floor, incumbent broker relationship; open enrollment finding skipped (Q4 bias). Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/employee-benefits-prospecting-switch-brokers',
  title: 'Employee benefits prospecting: groups ready to switch brokers',
  description:
    'How to find groups of 10 to 100 employees ready to switch brokers: the public signals, what the Form 5500 shows, and how to confirm the renewal.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'employee benefits prospecting switch brokers',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'How to find employee benefits prospects with 10 to 100 employees who are ready to switch brokers',
  lede:
    "Start with the renewal date and a reason to move, not a list of every company that size. The public record is thinner than most owners expect, because a welfare plan with fewer than 100 participants at the start of the plan year that is insured or unfunded generally doesn't file a Form 5500 (29 CFR 2520.104-20, read November 30, 2026), so the filing data mostly covers the 100 and up. For groups of 10 to 100 you build the signals yourself and ask the owner for the date out loud, and if you're a solo agent or a personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'signals',
      heading: 'Public signals a 10 to 100 employee group may be ready to move',
      body: (
        <>
          <Idea>A signal gets you the list. Only the owner&apos;s own words get you the meeting.</Idea>
          <p>
            Nobody publishes a list of groups that are unhappy with their broker. What you can do is rank a list of groups in
            your counties by things you can see, then ask the ones at the top. Here is what I would look at, and where each
            one comes from.
          </p>
          <ComparisonTable
            caption="Where it comes from is sourced where marked and read November 30, 2026. How much to trust it is my estimate, no study behind it."
            columns={['Where it comes from', 'What it tells you', 'How much to trust it']}
            rows={[
              {
                label: 'Form 5500 filing',
                cells: [
                  'DOL Form 5500 datasets, public structured data from Form 5500 and Form 5500-SF, updated about monthly.',
                  'The group sponsors a plan and roughly how big it is. Mostly a 401(k) at this size. A fully insured health plan under 100 participants generally files nothing.',
                  'Good for size and for who runs the plan. Weak for timing.',
                ],
              },
              {
                label: 'Hiring growth',
                cells: [
                  'The group’s own careers page and job boards.',
                  'New hires mean new enrollment and a bigger premium. Growing groups also hit size lines, so check your state’s small group definition.',
                  'Medium. A reason to call, not a reason to switch.',
                ],
              },
              {
                label: 'A new decider',
                cells: [
                  'Their website team page, LinkedIn, local business news.',
                  'A new HR head, CFO or owner often reviews every vendor in the first year.',
                  'Medium to good. The best public sign of a review.',
                ],
              },
              {
                label: 'Their broker changed',
                cells: [
                  'The broker’s own site and news. A producer left or the agency was bought.',
                  'The person who knew them is gone. They are open to hearing from someone local.',
                  'Medium. Hard to find at scale.',
                ],
              },
              {
                label: 'Renewal timing',
                cells: [
                  'Only the owner or HR knows. Ask for it.',
                  'The date the plan renews, which sets the window.',
                  'Strong, once the owner says it. A date on a list is a guess.',
                ],
              },
              {
                label: 'A bad renewal',
                cells: [
                  'Only from a reply. Owners say "our renewal came in high" to someone who asks.',
                  'The group is already shopping.',
                  'Strongest. It is the one signal no database sells.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'form-5500',
      heading: 'What the Form 5500 will and will not tell you',
      body: (
        <>
          <p>
            The DOL publishes the filings as data files, from Form 5500 and the shorter Form 5500-SF, covering about 800,000
            retirement and welfare plans (DOL, read November 30, 2026). That sounds like the answer. For groups of 10 to 100 it
            mostly isn&apos;t.
          </p>
          <p>
            The rule says a welfare plan with fewer than 100 participants at the beginning of the plan year is exempt from the
            annual report when it is unfunded, insured, or both (29 CFR 2520.104-20, read November 30, 2026). A plan funded
            through a trust is the exception, and participants are counted, which is not the same as employees. So a 60-person
            group with a fully insured health plan usually isn&apos;t in the data. The same group&apos;s 401(k) probably is, and
            that tells you the group is real, how big the plan is and who runs it. It does not tell you the health renewal date.
          </p>
          <p>
            I haven&apos;t confirmed whether a 2016 proposal to remove the small plan exemption was ever finalized. The rule text
            I read shows no change after 2013. Check the current instructions before you build on it.
          </p>
        </>
      ),
    },
    {
      id: 'confirm',
      heading: 'Confirm the renewal, then check it is worth a meeting',
      body: (
        <>
          <Idea>Ask for the date, out loud, in one line.</Idea>
          <p>
            Ask when the group plan renews and who handles it today. My estimate is that 120 to 60 days before renewal is when an
            owner will talk, and under 60 most of them have decided. Workers comp runs later, I covered that on the{' '}
            <a href="/workers-comp-appointment-setting" className={LINK}>
              workers comp page
            </a>
            , and the owner may want a different window.
          </p>
          <p>Four tests, written down before anything sends. A meeting that fails one is replaced, and so is a no-show.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>A group in your size band, enrolled lives above your floor.</li>
            <li>A need now, or a renewal inside 3 months.</li>
            <li>Inside your counties and your carriers&apos; appetite.</li>
            <li>The decider in the room, the owner or whoever signs the renewal, not the office manager.</li>
          </ul>
          <CallDataBox benefits findings={['benefits-size-floor', 'benefits-incumbent']} />
          <p className={MUTED}>
            More on the four tests on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and what one held meeting is worth on the{' '}
            <a href="/cost-per-qualified-meeting-calculator" className={LINK}>
              cost per qualified meeting calculator
            </a>
            . Providers that sell to benefits brokers are compared on the{' '}
            <a href="/best/appointment-setting-companies-for-employee-benefits-brokers" className={LINK}>
              appointment setting for employee benefits brokers page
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
            A 20-minute call with me, no sales rep. Bring your counties, your size band and your floor, and I&apos;ll show you
            how many groups in your state fit and how we ask for the renewal date. Ours are qualified sales meetings held live,
            12 in month one and 15 a month after. The{' '}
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
      q: 'How do I find groups of 10 to 100 employees that are ready to switch brokers?',
      a: 'Rank groups in your counties by what you can see: a new decider, hiring growth, a changed broker and Form 5500 data where it exists. Then ask the owner for the renewal date. A bad renewal is the strongest signal and only a reply gives it to you.',
    },
    {
      q: 'Do small groups file a Form 5500?',
      a: 'Generally not for health. A welfare plan with fewer than 100 participants at the start of the plan year is exempt from the annual report when it is unfunded, insured, or both, per 29 CFR 2520.104-20 (read November 30, 2026). Their 401(k) usually does file.',
    },
    {
      q: 'When should I reach out before a group renews?',
      a: 'My estimate is 120 to 60 days before renewal. Under 60 most owners have decided. Treat a renewal date on a list as a guess until the owner confirms it.',
    },
    {
      q: 'Does this work for a solo agent or a personal lines shop?',
      a: 'No. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'eCFR text on Cornell LII, 29 CFR 2520.104-20: welfare plans with fewer than 100 participants at the beginning of the plan year are exempt from the annual report (read November 30, 2026)',
      url: 'https://www.law.cornell.edu/cfr/text/29/2520.104-20',
    },
    {
      label: 'U.S. Department of Labor, EBSA Form 5500 datasets: structured data from Form 5500 and Form 5500-SF, updated about monthly, about 800,000 plans (read November 30, 2026)',
      url: 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/public-disclosure/foia/form-5500-datasets',
    },
    {
      label: 'HealthCare.gov, small business employers: a small employer is generally one with 1-50 employees on SHOP, so check your state’s definition (read November 30, 2026)',
      url: 'https://www.healthcare.gov/small-businesses/employers/',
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

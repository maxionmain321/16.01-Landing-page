import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "how do I win commercial accounts before renewal" (AI-check zero-citation question, 2026-12-05:
 * 0 of 7 answers cited us, top cited domains gov.uk, pmi.org, gartner.com, all off topic). No Google autocomplete or
 * volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier (every source opened 2026-12-05):
 *  - Insurance Business, Sep 9 2026: Trucordia moved much of its sales and renewal activity to 120 to 150 days before
 *    expiry; some commercial brokers start up to five months out. MEASURED.
 *  - Florida Statutes 627.444: loss run statement within 15 calendar days of the insured's written request, 5 years of
 *    claims history, one a year free, carrier notifies the agent of record. MEASURED.
 *  - Insurance Journal, Jul 27 2006: New York cut the time to supply commercial loss runs from 20 to 10 days. MEASURED
 *    (old article, the page dates it).
 *  - Big I New York "Ask Tim", Aug 19 2022: nonrenewal and conditional renewal notices 60 to 120 days before expiration
 *    for most policies (NY Ins. Law 3426). MEASURED.
 *  - Nationwide agent blog, Nov 21 2022: agencies typically start renewal reminders 90 days before the X-date. MEASURED.
 *  - Chubb, Guidelines in Using Broker of Record Letters (PDF): BOR only once the insured has decided to appoint another
 *    agent, not for a renewal quotation; letterhead, carrier, policy numbers; waiting periods; never backdated; former
 *    broker keeps the full annual commission; new broker carries the E&O exposure. MEASURED.
 *  - Hylant, Apr 16 2025: BOR usually lets the insured change their mind within 5 to 10 days; warns about brokers who
 *    get a BOR signed just to obtain quotes. MEASURED.
 *  - IIABA Virtual University, Mar 6 2015: BOR taken four days before renewal with the incumbent's apps and quote;
 *    "neither the insurer nor the other agent appear to have acted ethically". MEASURED.
 *  - The countdown table is OUR VIEW, assembled from those sources, and says so. 1/1 and 4/1 back-dates are arithmetic.
 *  - Owner quotes ("close rate is almost 100 if i get them off cycle", "this is the busiest time of the year",
 *    "December is a weak month"): anonymised, from our sales-call mining
 *    (knowledge_base/maxionlabs-acquisition/seo-call-mined-questions-2026-11-30.md), one owner each, not a study.
 *  - Offer facts (12 then 15 qualified sales meetings, renewal date from the owner) match /prospecting-when-incumbent-agent-finds-out
 *    and the glossary. No price. Proof: none, no insurance row in funnel-tracker.md is QUOTABLE.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-05'

export const PAGE: SitePage = {
  path: '/win-commercial-accounts-before-renewal',
  title: 'How to win commercial accounts before renewal: a 120-day countdown',
  description:
    'When to start on a commercial account before its X-date, what to ask the owner for, how a broker of record letter works, and a 120-day renewal countdown.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'win commercial accounts before renewal',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'How do I win commercial accounts before renewal?',
  lede:
    "To win commercial accounts before renewal, start working each account 120 days before its X-date and use the first month to get the owner's dec pages and loss runs in hand. One broker, Trucordia, now does much of its renewal work 120 to 150 days before expiry (Insurance Business, September 2026), and one owner on our sales calls told us the accounts they first reach off cycle, when nobody else is calling, close almost every time. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'off-cycle',
      heading: 'Why you win when you get them off cycle',
      body: (
        <>
          <Idea>&ldquo;close rate is almost 100 if i get them off cycle&rdquo;</Idea>
          <p>
            That&apos;s an agency owner on one of our sales calls. One owner, no study behind it. Inside the last 60 days every
            agent in town is calling and you&apos;re one of three quotes on the desk.
          </p>
          <p>
            Off cycle means the first conversation happens months before the{' '}
            <a href="/commercial-insurance-appointment-glossary#x-date" className={LINK}>
              X-date
            </a>
            , the day the policy expires. Nobody is quoting yet. You learn how the business runs, the owner tells you the date
            themselves, and at renewal you&apos;re the one they already trust.
          </p>
          <p className={MUTED}>
            How to word that first touch when the owner already has an agent is on the{' '}
            <a href="/prospecting-when-incumbent-agent-finds-out" className={LINK}>
              incumbent agent page
            </a>
            . This page is the work after the owner says yes.
          </p>
        </>
      ),
    },
    {
      id: 'countdown',
      heading: 'The renewal countdown, from 120 days out to renewal day',
      body: (
        <>
          <Idea>Work back from the X-date.</Idea>
          <ComparisonTable
            caption="Our view, built from the sources below and what owners tell us on calls. The legal days are Florida and New York examples; check your own state. Set your own windows from your last 20 wins."
            columns={['What the agency does', 'Who does it', 'Why then']}
            rows={[
              {
                label: 'Off cycle, 6 to 12 months out',
                cells: [
                  'Talk to the owner about the business. Get the X-date from them and put it on the calendar. No quote.',
                  'Producer',
                  'Nobody else is calling. You are first in line when it counts.',
                ],
              },
              {
                label: '120 days',
                cells: [
                  'Open the file. Ask the owner for the current dec pages and to request loss runs from each carrier.',
                  'Producer asks, account manager chases',
                  'Trucordia, one broker, starts 120 to 150 days out. Hard classes need the longer end.',
                ],
              },
              {
                label: '90 days',
                cells: [
                  'Loss runs in hand. Build the submission: dec pages, 5 years of loss runs, payroll, sales, vehicles, a clean application.',
                  'Account manager',
                  'Florida gives carriers 15 days to send loss runs, New York 10. Agencies typically start their own renewal reminders around 90 days.',
                ],
              },
              {
                label: '60 days',
                cells: [
                  'Submissions out to markets. Quotes come back. Ask the owner what the incumbent has sent them.',
                  'Producer and account manager',
                  'In New York a nonrenewal or a renewal on worse terms has to reach the owner 60 to 120 days before expiration on most policies.',
                ],
              },
              {
                label: '30 days',
                cells: [
                  'Sit down with the owner and lay the options side by side. If they move and your best market is their current carrier, they sign a broker of record letter.',
                  'Producer, owner signs',
                  'Carriers can hold a broker of record letter for a waiting period. Leave room before the date.',
                ],
              },
              {
                label: 'Renewal day',
                cells: [
                  'Bind, issue certificates, set the next X-date on the calendar 120 days back.',
                  'Account manager',
                  'From here the account is yours, and so is the E&O exposure.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'what-to-ask',
      heading: 'Ask the owner for the X-date, dec pages and loss runs',
      body: (
        <>
          <Idea>Three things, in this order.</Idea>
          <p>
            The X-date comes first, from the owner. A date off a bought list is a guess until the owner says it. Then the dec pages, so
            you know what they carry and with whom. Then the loss runs, the claims history each carrier keeps on the account.
          </p>
          <p>
            Loss runs are the one that slows everything down, so ask at 120 days. In Florida the insured requests them in
            writing, the carrier has 15 calendar days to send 5 years of history, one a year is free, and the carrier tells the
            agent of record it sent them. New York cut its deadline for commercial loss runs from 20 days to 10 back in 2006.
            Other states differ, so check yours.
          </p>
          <p>
            That notice to the agent of record means the incumbent may hear about it. Tell the owner up front so they aren&apos;t
            surprised.
          </p>
        </>
      ),
    },
    {
      id: 'bor',
      heading: 'The broker of record letter, and when it crosses the line',
      body: (
        <>
          <Idea>A broker of record letter is for an owner who already decided.</Idea>
          <p>
            A broker of record letter, or BOR, tells a carrier that the owner has appointed a new agent on a policy. You need it
            when your best quote comes from the carrier the owner already has. Chubb&apos;s guidelines say to use it only when the insured has decided to appoint another agent, never
            just to get a renewal quotation. For a quote, get a plain letter from the owner authorizing you to approach the
            carrier.
          </p>
          <p>
            The letter goes on the owner&apos;s letterhead, names the carrier and the policy numbers, and carries the
            signer&apos;s name, title and date. It is never backdated. Many carriers hold it for a waiting period. Hylant says most letters let the owner change their mind within 5 to 10 days.
            Chubb also says the old broker keeps the full annual commission on the current term, and the new broker takes on
            the E&O exposure from the day of appointment.
          </p>
          <p>
            The dirty version is a BOR signed early to lock out the incumbent&apos;s markets, or one filed days before renewal on
            the back of the incumbent&apos;s own applications. The Big &ldquo;I&rdquo; Virtual University looked at exactly that
            case, a BOR taken four days before renewal, and its answer was that neither the carrier nor the other agent appeared
            to have acted ethically. If you started at 120 days you never need to play it that way.
          </p>
        </>
      ),
    },
    {
      id: 'who',
      heading: 'Who works the account, the producer or the account manager',
      body: (
        <>
          <p>
            The producer owns the owner and every conversation with them. The account manager owns the paper: chasing loss runs, building the submission, tracking what each
            market sent back. You, the agency owner, look at the calendar once a week and ask one question about every account
            inside 120 days, what&apos;s the next step and who has it.
          </p>
          <p>When the producer does the paper too, the loss runs come in late and you&apos;re back in the three-quote pile.</p>
        </>
      ),
    },
    {
      id: 'calendar',
      heading: '"This is the busiest time of the year": what a renewal calendar looks like',
      body: (
        <>
          <Idea>Sort the calendar by the day the work starts.</Idea>
          <p>
            A renewal calendar is one row per account: the business, the X-date the owner gave you, the lines, the premium, the
            date 120 days before the X-date, the next step and who has it. Sort it by the 120-day column. That&apos;s the day the
            work starts.
          </p>
          <p>
            It also explains why owners tell us &ldquo;December is a weak month&rdquo;. A January 1 renewal is 120 days out on
            September 3. If the 1/1 accounts weren&apos;t opened by early September, December is too late to win them. December
            is the month to open April 1 renewals, which hit 120 days on December 2.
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
            If the calendar has more empty rows than accounts, that&apos;s the part we do. We get owners to agree to a
            conversation about their renewal, take the X-date from them on the call, and hand your producer qualified sales
            meetings held live, 12 in month one and 15 a month after. The four tests are on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>{' '}
            and the{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>{' '}
            has the plans. Or a 20-minute call with me, no sales rep, and bring your next 20 X-dates.{' '}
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
      q: 'How do I win commercial accounts before renewal?',
      a: 'Start 120 days before the X-date, get the dec pages and loss runs in the first month, have the submission out by 60 days and sit down with the owner by 30. The best accounts are the ones you first talked to off cycle, months before anyone else called.',
    },
    {
      q: 'How many days before renewal should I contact a commercial account?',
      a: 'Open the file at 120 days. Hard-to-place classes need longer. An off-cycle conversation 6 to 12 months out, with no quote, is better still.',
    },
    {
      q: 'Can I use a broker of record letter to get a quote?',
      a: 'No. Chubb’s guidelines say a broker of record letter is only for an owner who has decided to appoint a new agent. For a quote, get a letter from the owner authorizing you to approach the carrier.',
    },
    {
      q: 'How long does it take to get loss runs?',
      a: 'It depends on the state. Florida gives carriers 15 calendar days after the insured’s written request, and New York cut commercial loss runs to 10 days in 2006. Ask at 120 days so they are never the reason you are late.',
    },
  ],
  sources: [
    {
      label: 'Insurance Business, "The 30-day renewal is dead": Trucordia moved much of its sales and renewal activity to between 120 and 150 days before expiry, September 9, 2026 (read December 5, 2026)',
      url: 'https://www.insurancebusinessmag.com/us/news/breaking-news/the-30day-renewal-is-dead--why-brokers-are-starting-earlier-than-ever-589195.aspx',
    },
    {
      label: 'Florida Statutes 627.444: loss run statement within 15 calendar days of the insured’s written request, 5 years of claims history, one a year free (read December 5, 2026)',
      url: 'https://www.flsenate.gov/Laws/Statutes/2025/627.444',
    },
    {
      label: 'Insurance Journal, New York cuts the time to supply commercial loss runs from 20 to 10 days, July 27, 2006 (read December 5, 2026)',
      url: 'https://www.insurancejournal.com/news/east/2006/07/27/70855.htm',
    },
    {
      label: 'Big I New York, Ask Tim: nonrenewal and conditional renewal notices 60 to 120 days before expiration on most commercial policies, August 19, 2022 (read December 5, 2026)',
      url: 'https://www.biginy.org/news/ask-tim-news/insurers-get-your-act-together-on-commercial-lines-renewals/',
    },
    {
      label: 'Nationwide Agency Forward: agencies typically begin renewal reminders ninety days before the X-date, November 21, 2022 (read December 5, 2026)',
      url: 'https://agentblog.nationwide.com/agency-management/technology/navigating-technology-renewal-capabilities/',
    },
    {
      label: 'Chubb, Guidelines in Using Broker of Record Letters: not to be used to obtain a renewal quotation, letterhead and policy numbers, waiting periods, never backdated (read December 5, 2026)',
      url: 'https://www.chubb.com/marketplace/CMSContent/en-us/documents/borrequestform.pdf',
    },
    {
      label: 'Hylant, What is a broker of record letter: change of mind within five to 10 days, warning on BORs signed to obtain quotes, April 16, 2025 (read December 5, 2026)',
      url: 'https://www.hylant.com/2022/10/broker-of-record-letter/',
    },
    {
      label: 'IIABA Virtual University, Broker of Record Letters and Ethics, Aubrey Lovejoy, March 6, 2015 (read December 5, 2026)',
      url: 'https://www.independentagent.com/?p=8217',
    },
  ],
}

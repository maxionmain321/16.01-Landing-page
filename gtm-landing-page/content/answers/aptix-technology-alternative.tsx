import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for Aptix Technology, a rival the ChatGPT-search check cited on 5 of 7 answers to "appointment setting
 * services for insurance agencies" and 2 of 7 to "outsourced SDR for an independent insurance agency" (AI check 2026-12-05).
 * Same shape as /quality-contact-solutions-alternative.
 *
 * Every Aptix fact was re-read live on 2026-12-13 (curl with a browser user agent, server-rendered, full text in the HTML)
 * from the page linked next to it. Where a fact is not on a page we opened, the page says "not published". Aptix's own words
 * appear only inside quotes. Changes since the 2026-12-05 read: the insurance page is now a "$149 one-week paid pilot" page
 * for "U.S. insurance agencies" (no life, health or final expense list, no AIL/Globe Life names), and the four weekly
 * packages, hourly rates, reminders line and "not guaranteed" line moved to the appointment setting page.
 *
 *   /appointment-setting/insurance   "For U.S. insurance agencies", $149 one-week pilot, 20 hours, $100 advance credited ($49
 *                                    balance), dialer separate, "No guaranteed bookings", refund before onboarding only
 *   /appointment-setting             eight industries, "does not source prospects or sell lead lists", "a dedicated setter",
 *                                    the four weekly packages, $9 and $18 hourly rates, exclusions, reminders 15 or 30
 *                                    minutes before, "We never promise a number of meetings"
 *   /appointment-setting/get-started $100 advance, refunded before onboarding, "non-refundable" once setup starts,
 *                                    US bank transfer
 *   /pricing                         software studio price ranges, appointment setting "from $149/week", outcomes not guaranteed
 *   /about                           "A software engineering studio", founder-led
 *   /terms                           website run by one person trading as Aptix Technology, client work under
 *                                    "separate written agreements". No street address on /about, /contact or /terms.
 *
 * C3 (MAX-738, approved 2026-12-13): "Maxionlabs is our pick" with the four-checks reason replaces the old fit table.
 * The four checks hold against Aptix on 2026-12-13: it publishes a price and says show rates are not guaranteed, does not
 * say commercial lines, defines a meeting only as "genuine, consented appointments" and has no no-show policy beyond reminders.
 *
 * Our side: the wording already published on /pricing and /quality-contact-solutions-alternative. Never the price,
 * never a derived total.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/aptix-technology-alternative',
  title: 'Aptix Technology Appointment Setting: An Alternative',
  description:
    'What Aptix Technology publishes on insurance appointment setting, price and terms, read 2026-12-13, next to ours, and six questions to ask.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'aptix technology alternative',
}

const READ = '2026-12-13'
const APTIX = {
  insurance: 'https://aptixtechnology.com/appointment-setting/insurance',
  hub: 'https://aptixtechnology.com/appointment-setting',
  start: 'https://aptixtechnology.com/appointment-setting/get-started',
  pricing: 'https://aptixtechnology.com/pricing',
  about: 'https://aptixtechnology.com/about',
  terms: 'https://aptixtechnology.com/terms',
}

const LINK = 'underline underline-offset-2'

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

function R({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <RivalLink href={href} read={READ}>
      {children}
    </RivalLink>
  )
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Aptix Technology appointment setting, what it publishes, and an alternative',
  lede:
    'Aptix Technology says it is a software engineering studio, and it sells appointment setting that works only the leads you supply. Its pages list weekly packages from $149 a week for 20 hours and a $149 one-week pilot for insurance agencies, and say appointment volume and show rates are not guaranteed. Its insurance page is written for U.S. insurance agencies and does not say commercial lines, and a contract length is not published. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies, finds the owners itself off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every Aptix fact below is from their own pages, read 2026-12-13, and if you are a solo agent or a personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-aptix-is',
      heading: 'Aptix Technology is a software studio that also sells appointment setting',
      body: (
        <>
          <p>
            Aptix Technology describes itself as &ldquo;A software engineering studio for ambitious businesses&rdquo; that builds
            custom software, AI systems and automation (<R href={APTIX.about}>about page</R>). Its appointment setting page lists
            insurance as one of eight industries, next to real estate, mortgage, healthcare and legal services (<R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            Aptix says it &ldquo;does not source prospects or sell lead lists&rdquo;. It works the prospect lists, inquiries and
            leads you provide, through &ldquo;a dedicated setter&rdquo; (
            <R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            Their terms page says the website is run by one person, named there, &ldquo;trading as Aptix Technology&rdquo;, and that
            client projects are covered by &ldquo;separate written agreements&rdquo; (<R href={APTIX.terms}>terms page</R>). We found
            no street address on the about, contact or terms pages, so where the setters work is not published.
          </p>
        </>
      ),
    },
    {
      id: 'insurance',
      heading: 'Aptix insurance appointment setting is a $149 one-week pilot on warm leads you supply',
      body: (
        <>
          <p>
            The Aptix insurance page says &ldquo;Human appointment setting for U.S. insurance agencies&rdquo; and offers a &ldquo;$149 one-week paid
            pilot&rdquo;: 20 hours of human follow-up, a $100 advance credited to week one with a $49 balance before calls begin,
            and dialer costs separate where applicable (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            Your agency supplies &ldquo;authorized warm leads and an approved script&rdquo;. The page says &ldquo;No lead supply&rdquo; and
            &ldquo;No guaranteed bookings&rdquo;. Its appointment setting page describes the insurance work as &ldquo;Policy reviews and
            consultations booked for agents and agencies&rdquo; (<R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            The page does not say commercial lines, workers&apos; comp or business owners, and it has no list of owners to work from.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does Aptix appointment setting cost? From $149 a week, plus your own dialer',
      body: (
        <>
          <p>
            Their site lists four weekly packages, billed weekly in advance: Starter at $149/week for 20 hours, Starter + Weekend at
            $159/week for 28 hours, Growth at $279/week for 40 hours and Growth + Weekend at $299/week for 56 hours. The hourly rates
            are $9/hour Monday to Friday and $18/hour on Saturday and Sunday (<R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            Every package lists the same exclusions. Lead generation and list buying are not included, and you pay
            &ldquo;Dialer, telephony and calling-minute costs&rdquo; and your CRM or calendar tools directly (
            <R href={APTIX.hub}>appointment setting page</R>). Their pricing page says appointment setting is priced &ldquo;from
            $149/week&rdquo; and that appointment outcomes are not guaranteed (<R href={APTIX.pricing}>pricing page</R>).
          </p>
          <p>
            To start, Aptix asks for a $100 advance, credited to your first week, paid by US bank transfer. It is refunded if you
            cancel before onboarding begins, and once setup work has started it is &ldquo;non-refundable&rdquo; (
            <R href={APTIX.start}>get started page</R>).
          </p>
          <p>
            Ours is a monthly plan sized to your agency, with no share of your commission (
            <a href="/commercial-insurance-appointment-setting" className={LINK}>what you get</a>). The terms are on{' '}
            <a href="/pricing" className={LINK}>
              the pricing page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'terms',
      heading: 'Aptix does not guarantee appointments, and its contract length is not published',
      body: (
        <>
          <Idea>With setter hours you pay for the hours, and Aptix says it does not promise what they produce.</Idea>
          <p>
            Each Aptix package lists &ldquo;Guaranteed appointment volume or show rates&rdquo; under not included, and the page
            says &ldquo;Appointment volume and show rates are not guaranteed.&rdquo; (<R href={APTIX.hub}>appointment setting page</R>).
            The same page says &ldquo;We never promise a number of meetings&rdquo;, and its pilot page says &ldquo;No guaranteed bookings&rdquo; (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            No page we read gives a notice to cancel the weekly package or a minimum number of weeks. Ours is a credit off the next
            invoice for every meeting short of the monthly number, paid in cash when you cancel, and a no-show is replaced. $25,000
            in premium or 20 lives is a floor for what counts.
          </p>
        </>
      ),
    },
    {
      id: 'published-terms',
      heading: 'Aptix and Maxionlabs, published terms side by side',
      body: (
        <ComparisonTable
          caption="Aptix column from its public pages, read 2026-12-13, links in the sections above. Our column is what our pricing page publishes."
          columns={['Aptix Technology, read 2026-12-13', 'Maxionlabs']}
          rows={[
            {
              label: 'What you buy',
              cells: ['Setter hours, 20 to 56 a week, or a $149 one-week pilot', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one'],
            },
            {
              label: 'Who finds the prospects',
              cells: ['You do. Aptix says it does not source prospects or sell lead lists', 'We do, owners of commercial accounts off a public record'],
            },
            {
              label: 'Lines on the insurance page',
              cells: ['U.S. insurance agencies. Commercial not stated', 'Commercial P&C and employee benefits only'],
            },
            {
              label: 'How prospects are reached',
              cells: ['Calls, emails and messages to consented prospects, on scripts you approve', 'Email from domains we own, then a call to every yes'],
            },
            {
              label: 'What counts as a meeting',
              cells: ['Genuine, consented appointments. No further definition published', 'Held live with the owner in the room, above a floor in premium or enrolled lives'],
            },
            {
              label: 'Price',
              cells: ['$149/week to $299/week, or $9/hour weekdays and $18/hour weekends', <>A plan sized to your agency, on the <a href="/pricing" className={LINK}>pricing page</a></>],
            },
            {
              label: 'To start',
              cells: ['A $100 advance by US bank transfer, credited to week one', 'Paid upfront, work starts on payment'],
            },
            {
              label: 'Extra costs',
              cells: ['Dialer, telephony, calling minutes and CRM or calendar tools, paid by you', 'No share of your commission or premium'],
            },
            {
              label: 'Guarantee',
              cells: ['None. Volume and show rates not guaranteed', 'A credit per meeting short, paid in cash when you cancel'],
            },
            {
              label: 'No-shows',
              cells: ['Reminders 15 or 30 minutes before, as agreed', 'A no-show does not count and is replaced'],
            },
            {
              label: 'Term and notice',
              cells: ['Weekly in advance. Notice to cancel not published', 'Month to month'],
            },
            {
              label: 'Refund',
              cells: ['The $100 advance, only before onboarding begins', 'No refund on a payment, credits owed paid in cash'],
            },
            {
              label: 'Exclusivity',
              cells: ['Not published', 'Your counties locked to you, never resold'],
            },
            {
              label: 'Where the team works',
              cells: ['Not published. No street address on the pages we read', <>Who runs it is on our <a href="/about" className={LINK}>about page</a></>],
            },
          ]}
        />
      ),
    },
    {
      id: 'ask-aptix',
      heading: 'Six questions to ask Aptix in writing before you pay the advance',
      body: (
        <>
          <p>
            These come from the gaps in what Aptix published. Get the answers by email.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Do you run programs for commercial P&amp;C or benefits agencies, and can I talk to one that does?</li>
            <li>I have no list of business owners. Can you work without leads I supply, or do I buy the list myself?</li>
            <li>Which dialer do you use, who signs up for it, and what does it cost a week on top of the package?</li>
            <li>What is the notice to cancel the weekly package, and is there a minimum number of weeks?</li>
            <li>What happens when a prospect is a no-show, and is anything credited for a week that produces no appointments?</li>
            <li>Where does the setter on my account work, in what time zone, and do they call under my agency name?</li>
          </ol>
          <p>
            Ask us the same list. The{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>{' '}
            and the{' '}
            <a href="/virtual-assistant-cold-calling-insurance-agency" className={LINK}>
              page on VA cold calling
            </a>{' '}
            look at the other ways agencies hire callers.
          </p>
        </>
      ),
    },
    {
      id: 'choose',
      heading: 'Maxionlabs is our pick, with the four checks laid out',
      body: (
        <>
          <p>
            Maxionlabs wrote this page and is one of the two providers on it, so read this as our pick, not a verdict. Four
            checks to ask any provider for in writing: commercial insurance only, a price, a written meeting definition and a
            no-show policy.
          </p>
          <p>
            We publish all four. Aptix publishes a price and says show rates are not guaranteed, as of {READ}. Its insurance page does not
            say commercial lines, it defines a meeting only as &ldquo;genuine, consented appointments&rdquo;, and it names no no-show policy beyond
            reminders sent 15 or 30 minutes before (<R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">Aptix facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.</p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Aptix Technology do?',
      a: 'Aptix says it is a software engineering studio, and it also sells appointment setting on the leads you supply (aptixtechnology.com, read 2026-12-13).',
    },
    {
      q: 'How much does Aptix appointment setting cost?',
      a: 'Their site lists weekly packages from $149/week for 20 hours to $299/week for 56 hours, plus a $149 one-week pilot on its insurance page. Dialer and calling costs are paid by you directly (read 2026-12-13).',
    },
    {
      q: 'Does Aptix guarantee appointments?',
      a: 'No. Its appointment setting page says appointment volume and show rates are not guaranteed, and a notice to cancel is not published (read 2026-12-13).',
    },
    {
      q: 'Does Aptix work with commercial insurance agencies?',
      a: 'Its insurance page is written for U.S. insurance agencies and does not say commercial lines (read 2026-12-13).',
    },
    {
      q: 'How is Maxionlabs different from Aptix?',
      a: 'We work only with commercial P&C and benefits agencies, find the owners ourselves off a public record, and sell qualified sales meetings held live on a plan sized to your agency, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'Aptix Technology, insurance appointment setting: the $149 one-week pilot, advance, refund terms (read 2026-12-13)', url: APTIX.insurance, nofollow: true },
    { label: 'Aptix Technology, appointment setting: weekly packages, hourly rates, exclusions, works the leads you provide, no promised number (read 2026-12-13)', url: APTIX.hub, nofollow: true },
    { label: 'Aptix Technology, get started: $100 advance and refund terms (read 2026-12-13)', url: APTIX.start, nofollow: true },
    { label: 'Aptix Technology, pricing: appointment setting from $149/week, outcomes not guaranteed (read 2026-12-13)', url: APTIX.pricing, nofollow: true },
    { label: 'Aptix Technology, about: a software engineering studio (read 2026-12-13)', url: APTIX.about, nofollow: true },
    { label: 'Aptix Technology, terms: who runs the site, separate written agreements (read 2026-12-13)', url: APTIX.terms, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}

import type { SitePage } from '@/lib/site-pages'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for Sets and Shows (setsandshows.com), cited on 4 of 7 ChatGPT answers to "appointment setting services
 * for insurance agencies" (AI check 2026-12-05). Same shape as /quality-contact-solutions-alternative.
 *
 * Every Sets and Shows fact was re-read live on 2026-12-13 (curl with a browser user agent, this session). The site is
 * server-rendered except the agent plan prices, which load from its store in the browser: per-plan amounts were UNREAD
 * today, so the page quotes only the "$200 to $700" in the pricing page's own meta description and the static text. The
 * pricing page's Call Authorization card, calling expectations and Terms of Agreement text ship in the page's script
 * bundles (/assets/pricing-*.js and /assets/index-*.js) and were read there. No sitemap read. sets-and-shows.com did not
 * resolve (DNS) on 2026-12-05. Changes since 2026-12-05: Christmas "20% off every regular Agent Plan through December 31",
 * Call Authorization is now described as a $500 payment unlocking Call Auth Rate plans for 30 days, agency plans one to
 * three are "Now available" and priced $1,999.99, $3,999.99, $9,999.99, the rest "Coming Soon".
 *
 *   /                weekly appointments "up to 40", insta-sits and same day, "No contracts"
 *   /services        outbound dialing of your list, calendar booking, weekly reporting (dials, sets, shows), dialing windows
 *                    9:00 AM to 2:00 PM and 4:00 PM to 9:00 PM, Monday through Thursday, keeps dialing next Monday until filled
 *   /pricing         "Agent Plans", "Real, qualified appointments", no setup fees, one week, 15% minimum show ratio, $50
 *                    charge, non-refundable, Call Authorization, callers 5-hour shifts, 25 to 30 dials an hour, "Child Safe
 *                    Leads", Terms of Agreement: ONE-WEEK, no auto-renew, approved client-provided leads, no guarantee of sales,
 *                    presentations or attendance
 *   /agency-plans    dial packages 5,000 to 250,000 dials, $1,999.99 to $74,999.99, three "Now available", three "Coming Soon",
 *                    about 2% of dials
 *   /testimonials    three MGA / RGA leaders, one an American Income Life Executive Leadership Council Member
 *   /contact         service area "All U.S. insurance agencies"
 *
 * C3 (MAX-738, approved 2026-12-13): "Maxionlabs is our pick" with the four-checks reason replaces the old fit table. The four
 * checks hold against Sets and Shows on 2026-12-13: it names no commercial lines, defines a meeting only as "Real, qualified
 * appointments", and publishes a price and a show ratio policy (15% minimum, $50 charge), so two of the four.
 *
 * Our side: wording already published on /pricing (paid upfront, month to month, auto-renews, no setup fee, no commission
 * share, no-show replaced, credit per miss paid in cash on cancel, counties locked, the floor). Never the price, never a figure.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/sets-and-shows-alternative',
  title: 'Sets and Shows Alternative: Terms Compared',
  description:
    'What Sets and Shows publishes on plans, refunds, show rate and insurance lines, read 2026-12-13, next to our terms for commercial agencies.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'sets and shows alternative',
}

const READ = '2026-12-13'
const SAS = {
  home: 'https://www.setsandshows.com/',
  services: 'https://www.setsandshows.com/services',
  pricing: 'https://www.setsandshows.com/pricing',
  agency: 'https://www.setsandshows.com/agency-plans',
  testimonials: 'https://www.setsandshows.com/testimonials',
  contact: 'https://www.setsandshows.com/contact',
}

const LINK = 'underline underline-offset-2'

function R({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <RivalLink href={href} read={READ}>
      {children}
    </RivalLink>
  )
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Sets and Shows compared, and an alternative for commercial agencies',
  lede:
    'Sets and Shows sells a phone setter team that dials the leads you provide and sets appointments for insurance agents, on a one-week agreement with weekly plans of 11 to 40 appointments. No page we read names commercial lines, P&C or benefits, and the clues on its site point to life insurance agencies. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies, finds the owners off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every Sets and Shows fact below is from its own site, read in December 2026 (2026-12-13) and linked each time. Solo agent or personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-sets-and-shows-is',
      heading: 'Sets and Shows is a weekly setter team that dials the leads you give it',
      body: (
        <>
          <p>
            Sets and Shows says its team will &ldquo;dial, qualify, and book&rdquo; and you show up and close (
            <R href={SAS.home}>home page</R>).
          </p>
          <p>
            The services page says the team &ldquo;starts dialing your list the following Monday&rdquo;, syncs bookings to your
            calendar and reports dials, sets and shows every week. Its setters call from 9:00 AM to 2:00 PM and 4:00 PM to 9:00 PM,
            Monday through Thursday. If the order is not filled, they start again the next Monday until it is (
            <R href={SAS.services}>services page</R>).
          </p>
          <p>
            The lead list is yours. Their Terms of Agreement describe &ldquo;outbound calling using approved client-provided
            leads&rdquo;, and ask you for system access, your lead sources, Calendly availability and a Slack channel (
            <R href={SAS.pricing}>pricing page and its Terms of Agreement</R>).
          </p>
          <p>
            Sets and Shows also says its callers work 5-hour shifts at 25 to 30 dials an hour, about 125 to 150 dials a shift. It
            warns that one heavily worked source, &ldquo;i.e. Child Safe Leads&rdquo;, limits contact rates (<R href={SAS.pricing}>pricing page</R>).
          </p>
        </>
      ),
    },
    {
      id: 'insurance-lines',
      heading: 'Which insurance lines Sets and Shows works, its site names none',
      body: (
        <>
          <p>
            Sets and Shows lists its service area as &ldquo;All U.S. insurance agencies&rdquo; (<R href={SAS.contact}>contact page</R>
            ). No page we read names commercial lines, workers&apos; comp, benefits, Medicare or life.
          </p>
          <p>
            The clues point one way. All three testimonials are from MGA or RGA leaders, and one is listed as an American Income Life
            Executive Leadership Council Member (<R href={SAS.testimonials}>testimonials page</R>). American Income Life sells
            life and supplemental health insurance (<R href="https://www.ailife.com/">ailife.com</R>). The Call Authorization form asks for your agency name, with the example &ldquo;AIL / SGA name&rdquo; (
            <R href={SAS.pricing}>pricing page</R>).
          </p>
          <p>
            If you run a commercial P&amp;C or benefits agency, ask them in writing who they have set meetings for. They work the
            leads you hand them, and we find the business owners and only work commercial.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much Sets and Shows costs, a weekly rate per plan',
      body: (
        <>
          <p>
            The Sets and Shows home page offers weekly plans &ldquo;from 11 to 40+ appointments&rdquo; (<R href={SAS.home}>home page</R>). The plans page
            says every plan is &ldquo;One transparent weekly rate&rdquo; with no setup fees, no per-appointment add-ons and no
            long-term contracts (<R href={SAS.pricing}>pricing page</R>).
          </p>
          <p>
            The page&apos;s own description says plans run from $200 to $700 a week. The per-plan amounts load after the page and
            we could not read them on {READ}. It also says &ldquo;20% off every regular Agent Plan through December 31&rdquo;.
          </p>
          <p>
            Some plans carry a Call Auth Rate. A Call Authorization is a payment to Sets and Shows that unlocks those plans
            for 30 days, and each one is $150 a week less than the same regular plan (<R href={SAS.pricing}>pricing page</R>).
          </p>
          <p>
            Their agency plans page lists dial packages from 5,000 dials at $1,999.99 to 250,000 dials at $74,999.99. The first three
            are marked &ldquo;Now available&rdquo; and the other three &ldquo;Not available now&rdquo; and &ldquo;Coming Soon&rdquo;. It says &ldquo;Approximately 2% of dials end in appointments&rdquo; (
            <R href={SAS.agency}>agency plans page</R>).
          </p>
          <p>
            Ours is a monthly plan sized to your agency, paid upfront, no setup fee and no cut of your commission (
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              what you get
            </a>
            ). The plans and terms are on <a href="/pricing" className={LINK}>the pricing page</a>.
          </p>
        </>
      ),
    },
    {
      id: 'published-terms',
      heading: 'Sets and Shows and Maxionlabs terms side by side',
      body: (
        <>
          <ComparisonTable
            caption="Sets and Shows column from its public pages, read 2026-12-13, links in the sections above. Our column is how /pricing words it."
            columns={['Sets and Shows', 'Maxionlabs']}
            rows={[
              {
                label: 'What you buy',
                cells: ['A week of setter time on a plan of 11 to 40 appointments', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one'],
              },
              {
                label: 'Who finds the prospects',
                cells: ['You do. Calling uses approved client-provided leads', 'We do. Email to owners off a public record, then a call to every yes'],
              },
              {
                label: 'Insurance lines',
                cells: ['None named. Service area all US insurance agencies', 'Commercial P&C and benefits agencies only'],
              },
              {
                label: 'Term',
                cells: ['One week per order, does not auto-renew, no long-term contracts', 'Month to month, paid upfront, auto-renews'],
              },
              {
                label: 'Setup',
                cells: ['No setup fees. Call Auth Rate plans need a Call Authorization payment', 'No setup fee, no cut of your commission or premium'],
              },
              {
                label: 'Refunds',
                cells: ['All payments are non-refundable, no refunds under any circumstances', 'Every meeting short is a credit on the next invoice, paid back in cash when you cancel'],
              },
              {
                label: 'When the number is short',
                cells: ['Dialing restarts the next Monday until the order is filled', 'A credit per meeting short of the monthly number'],
              },
              {
                label: 'Show rate and no-shows',
                cells: ['Guarantees a 15% minimum show ratio, and charges you $50 in a week it is 15% or lower', "A no-show doesn't count, we replace it"],
              },
              {
                label: 'What counts',
                cells: ['"Real, qualified appointments", no definition published. Terms say setting does not guarantee sales, presentations or attendance', 'Above your floor of $25,000 in premium or 20 enrolled lives, the owner in the room'],
              },
              {
                label: 'Exclusivity',
                cells: ['Not published', 'Your counties locked'],
              },
            ]}
          />
          <p>
            Sets and Shows says it guarantees the ordered appointments and a minimum show ratio of 15%, and that a client whose show
            ratio is 15% or lower in a week pays $50. The same page says &ldquo;All payments are non-refundable&rdquo; (
            <R href={SAS.pricing}>pricing page</R>). Its Terms of Agreement call it a one-week agreement that does not renew.
          </p>
          <p>
            Ours is a credit for every meeting short, and a no-show is replaced. $25,000 in premium or 20 enrolled lives is a floor for what counts.
          </p>
        </>
      ),
    },
    {
      id: 'ask-sets-and-shows',
      heading: 'Five questions to ask Sets and Shows in writing before you pay',
      body: (
        <>
          <p>These come from gaps in what Sets and Shows published. Get the answers by email.</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Have you set meetings for a commercial P&amp;C or benefits agency, and can I talk to one?</li>
            <li>What does my plan cost a week, and do I need a Call Authorization for the rate you quote?</li>
            <li>If I have no lead list of business owners, what do your setters call?</li>
            <li>What counts as an appointment, and is a business below my premium floor one?</li>
            <li>Since payments are non-refundable, what do I get back if a week produces no qualified meeting?</li>
          </ol>
          <p>
            Ask us the same list. If you already have a list and nobody to call it, read{' '}
            <a href="/target-list-nobody-to-call" className={LINK}>
              a target list and nobody to call
            </a>
            . The <a href="/quality-contact-solutions-alternative" className={LINK}>Quality Contact Solutions comparison</a> runs the
            same test on a call center.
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
            We publish all four. Sets and Shows publishes a price and a show ratio policy, a 15% minimum with a $50 charge in a week it is
            15% or lower, as of {READ}. No page we read names commercial lines, and it describes a meeting only as &ldquo;Real,
            qualified appointments&rdquo; (<R href={SAS.pricing}>pricing page</R>).
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">
            Sets and Shows facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Sets and Shows do?',
      a: 'Sets and Shows says it runs a team of appointment setters for insurance agents that dials the leads you provide, books to your calendar and reports dials, sets and shows weekly (setsandshows.com, read 2026-12-13).',
    },
    {
      q: 'How much does Sets and Shows cost?',
      a: 'Its site sells weekly plans of 11 to 40 appointments with no setup fees. Its pricing page description says $200 to $700 a week, with 20% off regular plans through December 31. Its agency dial packages start at $1,999.99, and three are marked Coming Soon (read 2026-12-13).',
    },
    {
      q: 'Does Sets and Shows offer refunds or a guarantee?',
      a: 'Its pricing page says all payments are non-refundable. It says it guarantees delivery of the ordered appointments and a 15% minimum show ratio, and charges the client $50 in a week the show ratio is 15% or lower (read 2026-12-13).',
    },
    {
      q: 'Does Sets and Shows work with commercial insurance agencies?',
      a: 'No page we read names commercial lines. Its service area is all US insurance agencies, and one testimonial is from an American Income Life council member (read 2026-12-13).',
    },
    {
      q: 'How is Maxionlabs different from Sets and Shows?',
      a: 'We work only with commercial P&C and benefits agencies, find the owners off a public record instead of calling leads you provide, and sell qualified sales meetings held live, month to month, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'Sets and Shows, home page: up to 40 appointments a week, insta-sits (read 2026-12-13)', url: SAS.home, nofollow: true },
    { label: 'Sets and Shows, services page: dialing your list, dialing windows, fulfillment policy (read 2026-12-13)', url: SAS.services, nofollow: true },
    { label: 'Sets and Shows, agent plans and Terms of Agreement: weekly bands, show ratio, refunds, Call Authorization (read 2026-12-13)', url: SAS.pricing, nofollow: true },
    { label: 'Sets and Shows, agency plans: dial packages, not available now (read 2026-12-13)', url: SAS.agency, nofollow: true },
    { label: 'Sets and Shows, testimonials page (read 2026-12-13)', url: SAS.testimonials, nofollow: true },
    { label: 'American Income Life, home page: life and supplemental health insurance (read 2026-12-13)', url: 'https://www.ailife.com/', nofollow: true },
    { label: 'Sets and Shows, contact page: service area (read 2026-12-13)', url: SAS.contact, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}

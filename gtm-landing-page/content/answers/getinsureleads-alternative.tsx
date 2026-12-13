import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for InsureLeads (getinsureleads.com), a lead vendor (AI-check cited rival 2026-11-28). Same shape as
 * /abstrakt-alternative and /cfe-marketing-alternative.
 *
 * Every InsureLeads fact was read live on 2026-12-13 (curl, this session) from the page linked next to it. Their own
 * words appear only inside quotes. Every link to getinsureleads.com is nofollow and carries the read date.
 *
 * What their pages say about the model (not "shared"): fresh web leads and live transfers are single-buyer, "the record is
 * delivered to one buyer and is never resold". Aged leads "are not exclusive unless they have genuinely never been resold".
 * Exclusivity of a territory is a separate paid product. We state it as they publish it.
 *
 *   getinsureleads.com/                  9 verticals, three formats, "No contracts", setter seats from $2,500/mo
 *   getinsureleads.com/pricing           $2,500 to launch ($1,000 build + $1,500 lead credit), per-vertical rate card,
 *                                        Commercial Truck row, preset appointments, territory exclusivity product
 *   getinsureleads.com/insurance-appointment-setting   dedicated setter seat $2,500/month, up to 300 new leads, no appointment
 *                                        number promised on a seat
 *   getinsureleads.com/lead-replacement-policy         72 hours, data validity not sales outcomes, setup fee non-refundable
 *
 * The worked numbers (13 leads, $70 left, five appointments) are their published prices and their own table, plus plain
 * arithmetic on them. Our side: offer-v3 as already published on /pricing. Never the price, never a derived total.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/getinsureleads-alternative',
  title: 'GetInsureLeads Pricing, Terms and an Alternative',
  description:
    'What InsureLeads (getinsureleads.com) publishes on price, exclusivity, returns and commercial lines, read 2026-12-13, and what to ask a lead vendor.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'getinsureleads alternative',
}

const READ = '2026-12-13'
const IL = {
  home: 'https://getinsureleads.com/',
  commercial: 'https://getinsureleads.com/commercial-insurance-leads',
  pricing: 'https://getinsureleads.com/pricing',
  setter: 'https://getinsureleads.com/insurance-appointment-setting',
  replace: 'https://getinsureleads.com/lead-replacement-policy',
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
  h1: 'InsureLeads (getinsureleads.com) pricing and terms, and an alternative for commercial agencies',
  lede:
    'InsureLeads sells insurance leads across personal lines and, on a small-business page, commercial P&C, plus live transfers, preset appointments and a dedicated setter seat. A fresh exclusive lead campaign starts at $2,500 to launch with no contract, and replacement covers invalid contact data, not sales results. Maxionlabs wrote this page, and our pick is Maxionlabs, which works only with commercial P&C and benefits agencies and sells qualified sales meetings held live, on plans sized to your agency. Every InsureLeads fact below is from their own pages, read 2026-12-13, linked each time. Solo agent or personal lines shop, we are not built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-insureleads-is',
      heading: 'InsureLeads sells leads to agents, across personal lines and a small-business P&C program',
      body: (
        <>
          <p>
            The homepage says &ldquo;Organic, exclusive leads&rdquo; across 9 verticals, as live transfers, exclusive web leads or aged
            leads, in all 50 states (<R href={IL.home}>homepage</R>). Most of the vertical list is personal lines, Medicare or annuity, and Commercial Truck is one of them.
          </p>
          <p>
            It also has a <R href={IL.commercial}>commercial insurance leads page</R>: &ldquo;Small-business owners shopping general liability,
            BOP, workers&apos; comp and commercial property, generated for your states and sold to you alone&rdquo;. It lists general
            liability, business owner&apos;s policy, workers&apos; compensation, commercial property and non-trucking commercial auto as lines you can
            order. The pricing page files &ldquo;commercial insurance leads&rdquo; under the Commercial Truck row (<R href={IL.pricing}>pricing page</R>).
            What is sold is a lead, someone who asked for a quote, so a person still has to call it.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does InsureLeads cost? The rate card is published, and a lead is not a meeting',
      body: (
        <>
          <p>
            A fresh exclusive campaign is $2,500 to launch, &ldquo;$1,000 campaign build + $1,500 in leads&rdquo;, no contract (
            <R href={IL.pricing}>pricing page</R>). Here is the commercial row, which the small-business page uses too.
          </p>
          <ComparisonTable
            caption="Commercial Truck row prices from the InsureLeads rate card, read 2026-12-13."
            columns={['Price']}
            rows={[
              { label: 'Exclusive web lead', cells: ['$110 each'] },
              { label: 'Live transfer', cells: ['$225 each, $3,000 to launch'] },
              { label: 'Aged lead', cells: ['$2 to $12 by age'] },
              { label: 'Preset appointment', cells: ['$325 confirmed, $425 kept, 5 appointments or $1,250 minimum'] },
            ]}
          />
          <p>
            A dedicated setter seat is &ldquo;$2,500/month&rdquo;, &ldquo;Up to 300 new leads&rdquo; (<R href={IL.setter}>appointment setting page</R>).
            Our plans are sized to your agency, month to month, on{' '}
            <a href="/pricing" className={LINK}>
              the pricing page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'what-launch-buys',
      heading: 'What the launch invoice buys on the commercial row',
      body: (
        <>
          <Idea>13 leads. Somebody still has to call 13 business owners.</Idea>
          <p>
            In their own table the $1,500 of lead credit buys 13 Commercial Truck leads at $110 and leaves $70 of account credit (
            <R href={IL.pricing}>pricing page</R>). My arithmetic on their prices says the smallest preset order, five appointments, is
            $1,625 confirmed or $2,125 kept.
          </p>
          <p>
            A seat does not close that gap. They write &ldquo;we do not promise a set number of appointments on a monthly seat&rdquo; (
            <R href={IL.setter}>appointment setting page</R>). A qualified sales meeting held live with a commercial owner is a different unit,
            which is why we sell that and not leads. I wrote up{' '}
            <a href="/commercial-insurance-leads" className={LINK}>
              whether commercial leads are worth it
            </a>{' '}
            and what{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              a qualified sales meeting
            </a>{' '}
            includes.
          </p>
        </>
      ),
    },
    {
      id: 'exclusive-and-terms',
      heading: 'Exclusive means one buyer per record, and the terms are no contract, with returns for bad data only',
      body: (
        <>
          <p>
            &ldquo;Exclusive means the lead record is delivered to one buyer and is never resold&rdquo;. Territory exclusivity is &ldquo;a separate
            product&rdquo;, $1,000 a month for commercial truck, on top of lead purchases. Aged leads &ldquo;are not exclusive unless they have
            genuinely never been resold&rdquo; (<R href={IL.pricing}>pricing page</R>).
          </p>
          <p>
            Returns are for invalid contact data, flagged within 72 hours or the window on your order confirmation. &ldquo;Replacement is for
            data validity, not sales outcomes.&rdquo; The campaign setup fee is non-refundable, and volume is &ldquo;never sold as a fixed guaranteed
            count&rdquo; (<R href={IL.replace}>replacement policy</R>).
          </p>
          <p>
            Ours is your counties locked to you, never resold, inside the plan. A credit comes off per meeting short of the number,
            unused credit is cash when you cancel, no-shows are replaced, and $25,000 in premium or 20 lives is a floor for what counts.
          </p>
        </>
      ),
    },
    {
      id: 'ask-insureleads',
      heading: 'Seven questions to ask InsureLeads in writing before you pay',
      body: (
        <>
          <p>
            They come from the gaps in the published terms, so they fit a lead vendor and not every vendor.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Is this record sold to anyone else, and how many times has an aged record been sold?</li>
            <li>Does exclusive cover my counties, or only the record? What does the territory add-on cost for my line?</li>
            <li>Which return window applies to me, 72 hours or the one on my order confirmation?</li>
            <li>The launch fee is non-refundable. What happens if the campaign delivers a small volume in my state?</li>
            <li>Which of my commercial lines do you sell as leads, general liability, BOP, workers&apos; comp or property, and what does a lead cost me per quote?</li>
            <li>On a setter seat, what number of meetings do I get, in writing, if none is promised?</li>
            <li>Is a confirmed appointment or a kept one what I pay for, and what is the premium floor?</li>
          </ol>
          <p>Send us the same list. Ours are answered on the pricing page and in the first call.</p>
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
            We publish all four. InsureLeads publishes prices and no-show terms for preset appointments (one free
            rebooking of a confirmed no-show, <R href={IL.pricing}>pricing page</R>), but it is not commercial insurance only, because
            it sells personal lines, Medicare and annuity leads alongside its commercial page, and it sells leads, not meetings
            held live.
          </p>
          <p>
            Book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">InsureLeads facts are from the pages linked above, read 2026-12-13. Corrections to maksym@maxionlabs.com.</p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does InsureLeads (getinsureleads.com) sell?',
      a: 'Insurance leads in 9 verticals as exclusive web leads, live transfers or aged leads, a small-business P&C lead program, plus preset appointments and a dedicated setter seat (getinsureleads.com, read 2026-12-13).',
    },
    {
      q: 'How much does InsureLeads cost?',
      a: 'A fresh exclusive campaign starts at $2,500 to launch, $1,000 build plus $1,500 of lead credit. Commercial Truck is $110 a web lead and $225 a live transfer. The same row prices the small-business P&C lines on its commercial page, general liability, BOP, workers’ comp and commercial property (read 2026-12-13).',
    },
    {
      q: 'Are InsureLeads leads exclusive?',
      a: 'Fresh web leads and live transfers go to one buyer. Aged leads are not exclusive unless never resold, and territory exclusivity is a separate paid product (read 2026-12-13).',
    },
    {
      q: 'What is the InsureLeads return policy?',
      a: 'Invalid contact data is credited or replaced if flagged within 72 hours or the window on the order confirmation. Sales outcomes are not covered and the setup fee is non-refundable (read 2026-12-13).',
    },
    {
      q: 'How is Maxionlabs different from InsureLeads?',
      a: 'We sell qualified sales meetings held live to commercial P&C and benefits agencies, on a plan sized to your agency, with a credit per meeting short. We do not sell leads.',
    },
  ],
  sources: [
    { label: 'InsureLeads, homepage: verticals, formats, terms (read 2026-12-13)', url: IL.home, nofollow: true },
    { label: 'InsureLeads, pricing: $2,500 launch, Commercial Truck row, exclusivity definition, appointments (read 2026-12-13)', url: IL.pricing, nofollow: true },
    { label: 'InsureLeads, commercial insurance leads: small-business P&C lines, $110 / $150 / $225, last updated November 5, 2026 (read 2026-12-13)', url: IL.commercial, nofollow: true },
    { label: 'InsureLeads, insurance appointment setting: setter seat $2,500 a month, up to 300 new leads (read 2026-12-13)', url: IL.setter, nofollow: true },
    { label: 'InsureLeads, lead replacement policy: 72 hours, data validity only, setup fee non-refundable (read 2026-12-13)', url: IL.replace, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}

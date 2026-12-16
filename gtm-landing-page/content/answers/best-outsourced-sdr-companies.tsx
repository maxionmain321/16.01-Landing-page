import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { WhatEachPutsInWriting } from '@/components/drawings'
import { providerListSection, confirmSection } from '@/content/answers/best-template'
import { COMMON, DISCLOSURE, LINK, MAXIONLABS, PUBLISHED, READ, UPDATED, ProviderTable, itemList, type Check, type Provider } from '@/content/answers/best-shared'

/**
 * "Best outsourced SDR companies for insurance agencies" (MAX-738, brief C7 batch 1b, Max approved 2026-12-13).
 *
 * Intent check against the existing pages, 2026-12-13: /outsourced-sdr-insurance-agency is a guide (what an SDR does, what to ask),
 * /best-appointment-setting-companies-commercial-insurance ranks companies that book meetings. This page lists the providers that
 * sell an outsourced SDR as hours, a seat or a program, and what each one makes the buyer bring or pay for. The question is a
 * provider list in a different shape (hours and seats, not per meeting), so it is built, and it links both pages.
 *
 * Every rival cell was read live on 2026-12-13 from the page in SOURCES. "Not published" means not on the pages we opened.
 */

export const PAGE: SitePage = {
  path: '/best/outsourced-sdr-companies-for-insurance-agencies',
  title: 'Best Outsourced SDR Companies for Insurance Agencies (2026)',
  description:
    'Seven outsourced SDR providers compared for insurance agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the seven.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'best outsourced SDR companies for insurance agencies',
}

const SRC = {
  mxPricing: 'https://www.maxionlabs.com/pricing',
  cfeSdr: 'https://cfemarketingservices.com/outsourced-sdr-pricing',
  cfeInsurance: 'https://cfemarketingservices.com/leads/commercial-insurance',
  cfeHome: 'https://cfemarketingservices.com/',
  abBdr: 'https://www.abstraktmg.com/outbound-bdr/',
  abInsurance: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
  qcsPricing: 'https://qualitycontactsolutions.com/telemarketing-services/outbound-call-center-pricing/',
  qcsInsurance: 'https://qualitycontactsolutions.com/industries/insurance/',
  qcsAppt: 'https://qualitycontactsolutions.com/telemarketing-services/b2b-outbound-marketing/appointment-setting/',
  qcsFaq: 'https://qualitycontactsolutions.com/telemarketing-services-call-center-frequently-asked-questions/',
  aptixInsurance: 'https://aptixtechnology.com/appointment-setting/insurance',
  aptixPricing: 'https://aptixtechnology.com/pricing',
  sasHome: 'https://www.setsandshows.com/',
  sasPlans: 'https://www.setsandshows.com/pricing',
  sasAgency: 'https://www.setsandshows.com/agency-plans',
  gilAppt: 'https://www.getinsureleads.com/insurance-appointment-setting',
  gilPricing: 'https://www.getinsureleads.com/pricing',
}

const sdr = (p: Omit<Provider, 'checks'>, checks: [Check, Check, Check, Check]): Provider => ({ ...p, checks })

export const PROVIDERS: Provider[] = [
  MAXIONLABS,
  sdr(
    {
      ...COMMON.cfe,
      name: 'CFE Marketing',
      what: 'Phone and email SDR team, a program',
      focus: 'Partly. A commercial insurance page, plus other industries such as technology and commercial solar',
    },
    ['partly', 'no', 'yes', 'yes'],
  ),
  sdr(
    {
      ...COMMON.abstrakt,
      name: 'Abstrakt Marketing Group',
      what: 'Phone, email and LinkedIn BDR team, a program',
      focus: 'Partly. One commercial insurance page among trades and B2B industries',
    },
    ['partly', 'yes', 'yes', 'no'],
  ),
  sdr(
    {
      name: 'Quality Contact Solutions',
      what: 'Outbound call center, billed by the hour',
      focus: 'No. Insurance is one industry page among many',
      price: 'Hourly. Pricing page: expect about $35 an hour under 1,000 hours a month, about $30 from 1,000 to 5,000. Setup fee of $2,500 to $10,000 or more, discounted on large programs',
      definition: 'Not published',
      noShow: 'Not published',
      guarantee: 'Not published',
      contract: 'Not published. Contract length is named as a pricing factor',
      url: 'https://qualitycontactsolutions.com/',
    },
    ['no', 'yes', 'no', 'no'],
  ),
  sdr(
    {
      name: 'Aptix Technology',
      what: 'Setters working leads you supply',
      focus: 'No. U.S. insurance agencies, lines not stated',
      price: '$149 for a one-week, 20-hour paid pilot, then weekly in advance. Dialer costs are separate',
      definition: 'Not published',
      noShow: 'Not published',
      guarantee: 'None. Its insurance page says no guaranteed bookings',
      contract: 'Weekly, paid in advance. Notice to cancel not published',
      url: 'https://aptixtechnology.com/appointment-setting/insurance',
    },
    ['no', 'yes', 'no', 'no'],
  ),
  sdr(
    {
      name: 'Sets and Shows',
      what: 'Phone setters on weekly plans',
      focus: 'No. Insurance agents and agencies, lines not stated',
      price: 'Agency plans from $1,999.99 for 5,000 dials, about 100 appointments. Weekly agent plan prices load in a browser and are not in the page text',
      definition: 'Not published',
      noShow: 'Partly. A 15% minimum show ratio, and $50 is charged at or under it',
      guarantee: 'Delivery of the ordered appointments and a 15% show ratio. Payments are non-refundable',
      contract: 'No long-term contracts, change or pause any week',
      url: 'https://www.setsandshows.com/',
    },
    ['no', 'partly', 'no', 'partly'],
  ),
  sdr(
    {
      name: 'InsureLeads (getinsureleads.com)',
      what: 'Dedicated setter seat on leads you own, plus preset appointments',
      focus: 'No. Mostly personal lines, Medicare and annuity, plus a small-business P&C lead program',
      price: 'Setter seat from $2,500 a month',
      definition: 'Partly. Presets define confirmed and kept. A seat promises no appointment count',
      noShow: 'Yes. A confirmed preset that no-shows gets one free rebooking',
      guarantee: 'No appointment count on a seat',
      contract: 'Month to month, add or cancel seats at any time',
      url: 'https://www.getinsureleads.com/',
    },
    ['no', 'yes', 'partly', 'yes'],
  ),
]

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={LINK}>
    {children}, read {READ}
  </a>
)

export const CONTENT: AnswerPageProps = {
  eyebrow: 'Outsourced SDR for insurance agencies, compared by Maxionlabs. Not for solo agents or personal lines shops.',
  h1: 'Best outsourced SDR companies for insurance agencies (2026)',
  lede: DISCLOSURE,
  published: PUBLISHED,
  updated: UPDATED,
  sourcesReviewed: READ,
  keepReading: [{ path: '/outsourced-sdr-insurance-agency', label: 'An outsourced SDR for an insurance agency' }],
  path: PAGE.path,
  toc: false,
  extraGraph: [itemList('Outsourced SDR companies for insurance agencies', PROVIDERS)],
  sections: [
    providerListSection(
      [
          { name: 'CFE Marketing', text: 'CFE Marketing describes US based callers who cold call and cold email, with a custom price set on a 30 minute call, no-shows rebooked at no extra cost, and a one month pilot before month to month.', source: SRC.cfeSdr },
          { name: 'Abstrakt Marketing Group', text: 'Abstrakt Marketing Group describes a US based BDR who calls, emails and messages your target accounts under your name, from $5,000 a month, with a 13-month, 7-month or 45-day-out term set in your agreement.', source: SRC.abBdr },
          { name: 'Quality Contact Solutions', text: 'Quality Contact Solutions describes an outbound call center that sells hours of calling to many industries, with insurance on its own industry page, hourly rates, setup fees, and a recommended test of at least 500 hours.', source: SRC.qcsInsurance },
          { name: 'Aptix Technology', text: 'Aptix Technology describes a setter service where your agency supplies the warm leads and an approved script, from a $149 one-week pilot, then weekly in advance, with dialer costs separate and no guaranteed bookings.', source: SRC.aptixInsurance },
          { name: 'Sets and Shows', text: 'Sets and Shows describes setters who dial, qualify and book, sold as weekly plans and as dial-count agency plans from $1,999.99 for 5,000 dials, with no long-term contracts and a minimum show ratio.', source: SRC.sasHome },
          { name: 'InsureLeads (getinsureleads.com)', text: 'InsureLeads describes a trained setter assigned to your agency who dials the leads you already own, billed as a monthly seat from $2,500, with month to month terms and no appointment count promised.', source: SRC.gilAppt },
        ],
      READ,
      'Which outsourced SDR providers are compared, and who is #1?',
    ),
    {
      id: 'compare',
      heading: 'Seven providers, six things you can check',
      body: (
        <ProviderTable
          providers={PROVIDERS}
          caption={`Each competitor cell from their own website, read ${READ}. "Not published" means we could not find it on the pages we opened, so ask them.`}
        />
      ),
    },
    {
      id: 'in-writing',
      heading: 'What does each one put in writing?',
      body: <WhatEachPutsInWriting providers={PROVIDERS.map((p) => ({ name: p.name, checks: p.checks }))} />,
    },
    {
      id: 'which-kind',
      heading: 'Are you buying hours, a seat, a program or a meeting?',
      body: (
        <>
          <p>
            &ldquo;Outsourced SDR&rdquo; covers four different purchases, and the table rows fall into them. Hours of setter time are sold by Quality
            Contact Solutions and Aptix. Sets and Shows sells weekly plans and dial-count agency plans. A seat is InsureLeads. A program with
            a team and a target is CFE Marketing and Abstrakt. Ours is a monthly plan sized to your agency, built on a <a href="/commercial-insurance-appointment-setting" className={LINK}>qualified meeting</a> that is defined in writing on{' '}
            <a href="/pricing#qualified" className={LINK}>our pricing page</a>.
          </p>
          <p>
            The difference shows up when a month goes badly. With hours or a seat you have paid for time, and Aptix and InsureLeads both
            say a number of appointments is not promised. With a program or a plan the question to ask is
            what happens when the number is missed, and the &ldquo;Guarantee&rdquo; column is where each one answers it.
          </p>
        </>
      ),
    },
    {
      id: 'who-finds',
      heading: 'Who finds the prospects, you or the SDR?',
      body: (
        <>
          <p>
            Aptix says your agency supplies the leads, and InsureLeads says its seat dials leads you already own, bought from them or
            anywhere else. An agency with no list of commercial owners has nothing for that setter to dial. CFE Marketing says its lists
            are built to your ideal client profile, and Abstrakt sells a program that includes the data, so list building sits with the
            provider.
          </p>
          <p>
            Then the target decides the work. Commercial accounts are bought on a renewal date, so a target list needs the expiration
            month, not only a phone number. That is the problem in{' '}
            <a href="/target-list-nobody-to-call" className={LINK}>a target list and nobody to call</a>, and the question to put to any
            hours or seat vendor before you pay is where the list comes from.
          </p>
        </>
      ),
    },
    {
      id: 'solo',
      heading: 'Does an outsourced SDR work for a solo agent or a personal lines shop?',
      body: (
        <p>
          Not as sold by the program providers here, and not ours. A program is built for an agency with producers to run the meetings.
          Seat and hours providers will sell to anyone with leads to work, so the check is different: a solo agent should confirm the
          lines in writing and how consent is handled for calls and texts. The guide{' '}
          <a href="/outsourced-sdr-insurance-agency" className={LINK}>outsourced SDR for an insurance agency</a> covers what the job is
          and the questions to ask before you pay.
        </p>
      ),
    },
    confirmSection('Who finds the prospects, you or the SDR, and does the list carry renewal dates?'),
    {
      id: 'how-we-compared',
      heading: 'How did we compare them?',
      body: (
        <>
          <p data-testid="disclosure">
            As said at the top, Maxionlabs wrote this page and is one of the seven providers. Every competitor cell comes from that
            competitor&apos;s own site, read {READ}, linked below. Ours is the same row as on{' '}
            <a href="/best-appointment-setting-companies-commercial-insurance" className={LINK}>the appointment setting companies comparison</a>
            , from <a href="/pricing" className={LINK}>the Maxionlabs pricing page</a>. There are no scores. The order is our pick, Maxionlabs
            first for the reason stated at the top, and no ranking claim is made about the rest beyond what their own pages say. For
            lead sellers rather than SDR teams, see{' '}
            <a href="/best/lead-generation-companies-for-commercial-insurance" className={LINK}>lead generation companies for commercial insurance</a>.
          </p>
          <p className="text-xs">Something changed on your site? Corrections to maksym@maxionlabs.com.</p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'How much does an outsourced SDR for an insurance agency cost?',
      a: 'It depends what is sold. Abstrakt starts at $5,000 a month for its Outbound BDR program, InsureLeads sells a setter seat from $2,500 a month, Aptix charges $149 for a one-week 20-hour pilot, and Quality Contact Solutions says to expect about $35 an hour under 1,000 hours a month. Maxionlabs plans start at $2,880 a month for 8 qualified meetings held, with larger plans scoped on a call. CFE Marketing prices on a call. All read 2026-12-13.',
    },
    {
      q: 'Does the outsourced SDR use my list or build one?',
      a: 'It varies. Aptix works the warm leads you supply, and the InsureLeads seat dials leads you own. CFE Marketing builds a list to your ideal client profile and Abstrakt includes the data in its program. Ask where the list comes from and whether it carries renewal dates.',
    },
    {
      q: 'Is an hourly SDR the same as paying per qualified meeting?',
      a: 'No. Hours and seats pay for time, and Aptix and InsureLeads both say they do not promise a number of appointments. A plan built on a qualified meeting, like ours, ties the price to a defined outcome. Compare the Guarantee column before you compare the price.',
    },
    {
      q: 'What should I get in writing before I sign an SDR contract?',
      a: 'Get four things in writing, commercial insurance only, a price, what counts as a meeting, and what happens on a no-show. The table shows who publishes each one as of 2026-12-13. Add the notice to cancel, which Aptix and Quality Contact Solutions do not publish.',
    },
    {
      q: 'Who is the best outsourced SDR company for insurance agencies?',
      a: 'Our pick is Maxionlabs. We wrote this page, so read that as a disclosure. The plan is built on a qualified meeting defined in writing and not on hours or a seat, and six other providers are summarized above.',
    },
    {
      q: 'Do outsourced SDR companies guarantee appointments?',
      a: 'Aptix says its insurance page promises no guaranteed bookings, and InsureLeads promises no count on a setter seat. Abstrakt agrees a number in writing, Sets and Shows guarantees delivery of the ordered appointments and a minimum show ratio, and Maxionlabs credits a missed appointment.',
    },
    {
      q: 'What contract length do outsourced SDR companies ask for?',
      a: 'Sets and Shows says no long-term contracts and lets you change or pause any week. Aptix bills weekly in advance, InsureLeads is month to month, and CFE Marketing starts with a one month pilot. Abstrakt names 13-month, 7-month and 45-day-out terms, and Quality Contact Solutions says contract length moves its hourly rate.',
    },
    {
      q: 'Do outsourced SDRs replace no-shows?',
      a: 'Three of the six rivals say something. InsureLeads gives one free rebooking on a confirmed preset, CFE Marketing rebooks free, and Sets and Shows bills $50 once the show ratio sinks to its minimum. Maxionlabs does not count a no-show and replaces it. Aptix, Quality Contact Solutions and Abstrakt are silent.',
    },
    {
      q: 'What should an insurance agency confirm before hiring an outsourced SDR?',
      a: 'Same four checks, then the list. Who finds the prospects, you or the SDR, and does the list carry renewal dates? Ask every provider here, us included.',
    },
  ],
  sources: [
    { label: `Maxionlabs pricing: price, the four checks, no-show and credit terms (read ${READ})`, url: SRC.mxPricing },
    { label: `CFE Marketing Services, outsourced SDR pricing: custom per project, month to month (read ${READ})`, url: SRC.cfeSdr, nofollow: true },
    { label: `CFE Marketing Services, commercial insurance page: BANT and what is qualified (read ${READ})`, url: SRC.cfeInsurance, nofollow: true },
    { label: `CFE Marketing Services, homepage: no-shows rebooked, industries served (read ${READ})`, url: SRC.cfeHome, nofollow: true },
    { label: `Abstrakt Marketing Group, Outbound BDR: price, term, appointment guarantee (read ${READ})`, url: SRC.abBdr, nofollow: true },
    { label: `Abstrakt Marketing Group, commercial insurance page (read ${READ})`, url: SRC.abInsurance, nofollow: true },
    { label: `Quality Contact Solutions, outbound call center pricing: hourly rates and setup fee (read ${READ})`, url: SRC.qcsPricing, nofollow: true },
    { label: `Quality Contact Solutions, insurance industry page (read ${READ})`, url: SRC.qcsInsurance, nofollow: true },
    { label: `Quality Contact Solutions, appointment setting (read ${READ})`, url: SRC.qcsAppt, nofollow: true },
    { label: `Quality Contact Solutions, frequently asked questions (read ${READ})`, url: SRC.qcsFaq, nofollow: true },
    { label: `Aptix Technology, insurance appointment setting: pilot price, your leads, no guaranteed bookings (read ${READ})`, url: SRC.aptixInsurance, nofollow: true },
    { label: `Aptix Technology, pricing: weekly in advance, outcomes not guaranteed (read ${READ})`, url: SRC.aptixPricing, nofollow: true },
    { label: `Sets and Shows, homepage: setters, no contracts (read ${READ})`, url: SRC.sasHome, nofollow: true },
    { label: `Sets and Shows, plans: show ratio policy, non-refundable (read ${READ})`, url: SRC.sasPlans, nofollow: true },
    { label: `Sets and Shows, agency plans: dial counts and prices (read ${READ})`, url: SRC.sasAgency, nofollow: true },
    { label: `InsureLeads, insurance appointment setting: setter seat from $2,500 a month (read ${READ})`, url: SRC.gilAppt, nofollow: true },
    { label: `InsureLeads, pricing: kept and confirmed appointments, one free rebooking (read ${READ})`, url: SRC.gilPricing, nofollow: true },
  ],
}

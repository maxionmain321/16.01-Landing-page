import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { COMMON, DISCLOSURE, LINK, MAXIONLABS, PUBLISHED, READ, UPDATED, ProviderTable, itemList, type Check, type Provider } from '@/content/answers/best-shared'

/**
 * "Best lead generation companies for commercial insurance" (MAX-738, brief C7 batch 1b, Max approved 2026-12-13).
 *
 * Intent check against the existing pages, 2026-12-13: /commercial-insurance-leads is a guide to whether bought leads are worth it
 * and compares six METHODS side by side. It names no provider list. This page is the provider list for the query "lead generation
 * companies for commercial insurance", where the buyer is choosing between sellers of quote requests, per-lead data and booked
 * meetings. /best-appointment-setting-companies-commercial-insurance ranks only meeting sellers. Different list, so it is built.
 *
 * Every rival cell was read live on 2026-12-13 from the page in SOURCES. EverQuote was left off: its agent page sells consumer
 * shoppers, and no commercial line is on the page we read.
 */

export const PAGE: SitePage = {
  path: '/best/lead-generation-companies-for-commercial-insurance',
  title: 'Best Lead Generation Companies for Commercial Insurance (2026)',
  description:
    'Seven lead generation providers compared for commercial insurance agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the seven.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'best lead generation companies for commercial insurance',
}

const SRC = {
  mxPricing: 'https://www.maxionlabs.com/pricing',
  tivlyLeads: 'https://tivly.com/commercial-insurance-leads',
  tivlyHome: 'https://tivly.com/',
  gilCommercial: 'https://www.getinsureleads.com/commercial-insurance-leads',
  gilPricing: 'https://www.getinsureleads.com/pricing',
  gilReplace: 'https://www.getinsureleads.com/lead-replacement-policy',
  abInsurance: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
  abBdr: 'https://www.abstraktmg.com/outbound-bdr/',
  cfeInsurance: 'https://cfemarketingservices.com/leads/commercial-insurance',
  cfeSdr: 'https://cfemarketingservices.com/outsourced-sdr-pricing',
  cfeHome: 'https://cfemarketingservices.com/',
  lsxHome: 'https://www.leadsurex.com/',
  lsxAgencies: 'https://www.leadsurex.com/for-agencies',
  lsxAgents: 'https://www.leadsurex.com/for-agents',
  lsxTerms: 'https://www.leadsurex.com/terms',
  loHome: 'https://leadorchard.com/',
  loTerms: 'https://leadorchard.com/terms-of-service',
}

const gen = (p: Omit<Provider, 'checks'>, checks: [Check, Check, Check, Check]): Provider => ({ ...p, checks })

export const PROVIDERS: Provider[] = [
  MAXIONLABS,
  gen(
    {
      name: 'Tivly',
      what: 'Exclusive real-time commercial leads from quote requests',
      focus: 'Yes on the pages read. Business insurance, 20+ lines of coverage',
      price: 'Not published. Shared per campaign by a partnership contact',
      definition: 'No. Sells leads, not meetings',
      noShow: 'Not published',
      guarantee: 'A lead that does not match your filters is reviewed and removed from the billable queue',
      contract: 'Not published',
      url: 'https://tivly.com/commercial-insurance-leads',
    },
    ['yes', 'no', 'no', 'no'],
  ),
  gen(
    {
      name: 'InsureLeads (getinsureleads.com)',
      what: 'Exclusive commercial web leads and live transfers',
      focus: 'No. Mostly personal lines, Medicare and annuity, plus a small-business P&C lead program',
      price: '$110 exclusive web lead, $150 contact-verified, $225 live transfer. Fresh orders from $2,500',
      definition: 'No. Commercial is sold as leads and live transfers',
      noShow: 'Not published',
      guarantee: 'Leads with invalid contact data replaced within the return window',
      contract: 'No long-term contract',
      url: 'https://www.getinsureleads.com/commercial-insurance-leads',
    },
    ['no', 'yes', 'no', 'no'],
  ),
  gen(
    {
      ...COMMON.abstrakt,
      name: 'Abstrakt Marketing Group',
      what: 'Phone, email and LinkedIn BDR team. Says "We don’t sell leads"',
      focus: 'Partly. One commercial insurance page among trades and B2B industries',
    },
    ['partly', 'yes', 'yes', 'no'],
  ),
  gen(
    {
      ...COMMON.cfe,
      name: 'CFE Marketing',
      what: 'Phone and email SDR team that books meetings',
      focus: 'Partly. A commercial insurance page, plus other industries such as technology and commercial solar',
    },
    ['partly', 'no', 'yes', 'yes'],
  ),
  gen(
    {
      ...COMMON.leadsurex,
      name: 'LeadSureX',
      what: 'Phone setting team, or single appointments',
      focus: 'Yes. Commercial lines only',
    },
    ['yes', 'no', 'yes', 'yes'],
  ),
  gen(
    {
      ...COMMON.leadorchard,
      name: 'Lead Orchard',
      what: 'Phone appointment setting',
      focus: 'Yes. Commercial P&C appointments, classes chosen by SIC code',
    },
    ['yes', 'no', 'partly', 'partly'],
  ),
]

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={LINK}>
    {children}, read {READ}
  </a>
)

export const CONTENT: AnswerPageProps = {
  eyebrow: 'Lead generation for commercial insurance agencies, compared by Maxionlabs. Not for solo agents or personal lines shops.',
  h1: 'Best lead generation companies for commercial insurance (2026)',
  lede: DISCLOSURE,
  published: PUBLISHED,
  updated: UPDATED,
  path: PAGE.path,
  toc: false,
  extraGraph: [itemList('Lead generation companies for commercial insurance', PROVIDERS)],
  sections: [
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
      id: 'what-each-sells',
      heading: 'What does each provider call a lead?',
      body: (
        <ul className="list-disc pl-5 flex flex-col gap-3">
          <li>
            <strong>Tivly</strong> says each lead is a business owner who asked for a quote on tivly.com, sent in real time by warm transfer,
            API or CRM, and not shared (<A href={SRC.tivlyLeads}>commercial insurance leads page</A>).
          </li>
          <li>
            <strong>InsureLeads</strong> describes small-business owners shopping general liability, BOP, workers&apos; comp and commercial
            property, generated for your states and sold to one agency (<A href={SRC.gilCommercial}>commercial insurance leads page</A>).
          </li>
          <li>
            <strong>Abstrakt</strong> writes &ldquo;We don&apos;t sell leads. We deliver qualified buyers.&rdquo; and sells a team that books
            meetings (<A href={SRC.abInsurance}>commercial insurance page</A>).
          </li>
          <li>
            <strong>CFE Marketing</strong> says lead sellers deliver contact details your team still has to call, and sells
            meetings checked on budget, authority, need and timeline (<A href={SRC.cfeInsurance}>commercial insurance page</A>).
          </li>
          <li>
            <strong>LeadSureX</strong> describes callers who book appointments with decision makers at businesses nearing a workers&apos;
            comp or commercial lines renewal (<A href={SRC.lsxAgencies}>for agencies page</A>).
          </li>
          <li>
            <strong>Lead Orchard</strong> describes exclusive appointments set by phone with business owners, in the business classes and
            territory you choose (<A href={SRC.loHome}>homepage</A>).
          </li>
        </ul>
      ),
    },
    {
      id: 'what-is-a-lead',
      heading: 'What does lead generation mean when you write commercial accounts?',
      body: (
        <>
          <p>
            Three different things are sold under the one name. A quote request is a business owner who went looking for coverage today,
            which is what Tivly and the InsureLeads web lead are. A live transfer is that same owner on the phone. A meeting is an owner
            who did not go looking and agreed to talk, which is what the other four providers and ours sell.
          </p>
          <p>
            Ours is the third kind. Maxionlabs sells qualified meetings held live with your producers, not leads. If you want to work
            names yourself, the first two kinds are what you are comparing and our row is not a like for like. If you want the owner in a
            meeting, compare the Published price, Guarantee and Written meeting definition columns for the four meeting sellers and us.
          </p>
        </>
      ),
    },
    {
      id: 'renewal',
      heading: 'Does a commercial lead need a renewal date?',
      body: (
        <>
          <p>
            It helps more than any other field. Commercial policies renew once a year, so the date decides when an owner will
            listen. A quote request arrives when the owner is already looking, while a cold owner can be reached ahead of the date. Providers differ on whether the
            date is in the record. Lead Orchard says it includes carrier and renewal date, LeadSureX says it verifies the renewal window,
            and CFE Marketing says it qualifies on renewal timing. Tivly and InsureLeads sell the request, so ask whether it carries the
            current carrier and date.
          </p>
          <p>
            Our own guide on this is{' '}
            <a href="/commercial-insurance-leads" className={LINK}>are commercial insurance leads worth it</a>, and the longer answer on
            reaching owners before the date is{' '}
            <a href="/win-commercial-accounts-before-renewal" className={LINK}>win commercial accounts before renewal</a>.
          </p>
        </>
      ),
    },
    {
      id: 'who-works-it',
      heading: 'Who works the lead after you buy it?',
      body: (
        <p>
          With a quote request or a transfer, your producer does, within minutes, because the owner is shopping other agents at the same
          moment. Tivly says its leads are exclusive and InsureLeads says its leads are never resold, which settles the competing agents
          and not the speed. With a meeting, the calling is done before you hear about it. For the same buyer question on the meeting
          side, see{' '}
          <a href="/best/outsourced-sdr-companies-for-insurance-agencies" className={LINK}>outsourced SDR companies for insurance agencies</a>
          {' '}and the{' '}
          <a href="/best-appointment-setting-companies-commercial-insurance" className={LINK}>appointment setting companies comparison</a>.
          For agencies that write personal lines too, see{' '}
          <a href="/best/lead-generation-companies-for-independent-insurance-agencies" className={LINK}>lead generation companies for independent agencies</a>.
        </p>
      ),
    },
    {
      id: 'how-we-compared',
      heading: 'How did we compare them?',
      body: (
        <>
          <p data-testid="disclosure">
            As said at the top, Maxionlabs wrote this page and is one of the seven providers. Every competitor cell comes from that
            competitor&apos;s own site, read {READ}, linked below. Ours is the same row as on the appointment setting comparison, from{' '}
            <a href="/pricing" className={LINK}>the Maxionlabs pricing page</a>. There are no scores. The order is our pick, Maxionlabs first
            for the reason stated at the top, and no ranking claim is made about the rest beyond what their own pages say. For a lead
            seller the &ldquo;written meeting definition&rdquo; check reads as no, because a lead seller does not sell meetings.
          </p>
          <p className="text-xs">Something changed on your site? Corrections to maksym@maxionlabs.com.</p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'How much do commercial insurance leads cost?',
      a: 'InsureLeads publishes $110 for an exclusive web lead, $150 contact-verified and $225 per live transfer, with fresh orders from $2,500, as of 2026-12-13. Tivly gives pricing by campaign through a partnership contact. Meetings are priced differently: Maxionlabs is $4,725 a month for 15 qualified appointments as standard, with smaller and custom plans, and Abstrakt starts at $5,000 a month.',
    },
    {
      q: 'Are commercial insurance leads exclusive or shared?',
      a: 'Tivly says exclusive, and does not offer shared leads. InsureLeads says each lead goes to one agency and is never resold. Ask any other seller how many agents receive the same request and write the answer into the order.',
    },
    {
      q: 'What is the difference between a commercial lead and a qualified meeting?',
      a: 'A lead is a name or a quote request your team still has to call. A qualified meeting is an owner already on your calendar, checked against a written definition. CFE Marketing, Abstrakt, LeadSureX, Lead Orchard and Maxionlabs sell the meeting side.',
    },
    {
      q: 'What if a commercial lead is wrong or does not match?',
      a: 'InsureLeads replaces leads with invalid contact data when you submit them inside the return window on your order, and says replacement covers data validity, not sales outcomes. Tivly reviews a lead that does not match your filters and removes it from the billable queue.',
    },
  ],
  sources: [
    { label: `Maxionlabs pricing: price, the four checks, no-show and credit terms (read ${READ})`, url: SRC.mxPricing },
    { label: `Tivly, commercial insurance leads: exclusive, lines, filters, pricing by campaign (read ${READ})`, url: SRC.tivlyLeads, nofollow: true },
    { label: `Tivly, homepage: business insurance only (read ${READ})`, url: SRC.tivlyHome, nofollow: true },
    { label: `InsureLeads, commercial insurance leads: prices, setup, no long-term contract (read ${READ})`, url: SRC.gilCommercial, nofollow: true },
    { label: `InsureLeads, pricing: rate card and $2,500 minimum (read ${READ})`, url: SRC.gilPricing, nofollow: true },
    { label: `InsureLeads, lead replacement policy: invalid contact data (read ${READ})`, url: SRC.gilReplace, nofollow: true },
    { label: `Abstrakt Marketing Group, commercial insurance page: "We don't sell leads" (read ${READ})`, url: SRC.abInsurance, nofollow: true },
    { label: `Abstrakt Marketing Group, Outbound BDR: price, term, guarantee (read ${READ})`, url: SRC.abBdr, nofollow: true },
    { label: `CFE Marketing Services, commercial insurance page: lead sellers versus meetings (read ${READ})`, url: SRC.cfeInsurance, nofollow: true },
    { label: `CFE Marketing Services, outsourced SDR pricing: custom, month to month (read ${READ})`, url: SRC.cfeSdr, nofollow: true },
    { label: `CFE Marketing Services, homepage: no-shows rebooked (read ${READ})`, url: SRC.cfeHome, nofollow: true },
    { label: `LeadSureX, homepage: commercial lines only (read ${READ})`, url: SRC.lsxHome, nofollow: true },
    { label: `LeadSureX, for agencies: show-rate offer (read ${READ})`, url: SRC.lsxAgencies, nofollow: true },
    { label: `LeadSureX, for agents: per-appointment pricing (read ${READ})`, url: SRC.lsxAgents, nofollow: true },
    { label: `LeadSureX, terms: no guarantee of appointment counts (read ${READ})`, url: SRC.lsxTerms, nofollow: true },
    { label: `Lead Orchard, homepage: classes by SIC code, replacement guarantee, no long term contract (read ${READ})`, url: SRC.loHome, nofollow: true },
    { label: `Lead Orchard, terms of service: pricing in a separate client agreement (read ${READ})`, url: SRC.loTerms, nofollow: true },
  ],
}

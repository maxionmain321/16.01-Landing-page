import { buildBest } from '@/content/answers/best-shared-1a'

/**
 * /best/lead-generation-companies-for-independent-insurance-agencies (MAX-738, SEO Desk brief C7 row 2, Max approved
 * 2026-12-13). The distinct substance: this buyer is choosing between three products that all get called "lead
 * generation" (sold leads, shared consumer leads, an appointment setting team), so the audience section is about the
 * product type, and the table is read from the vendors that sell each one. Maxionlabs sells the third.
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'lead-generation-companies-for-independent-insurance-agencies',
  h1: 'Best lead generation companies for independent insurance agencies (2026)',
  title: 'Best Lead Generation Companies for Independent Insurance Agencies',
  description:
    'Six lead generation providers compared for independent insurance agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the six.',
  targetQuery: 'best lead generation companies for independent insurance agencies',
  keywords: ['best lead generation company for independent insurance agencies', 'insurance agency lead generation companies', 'lead generation for independent agents'],
  eyebrow: 'Lead generation compared for independent commercial insurance agencies. Not for solo agents or personal lines shops.',
  listName: 'Lead generation companies for independent insurance agencies',
  fit: (
    <>
      Maxionlabs sells a held meeting with a business owner, not a lead, so it fits an independent agency that has producers with
      room on the calendar and no one to find the owners. If your producers want a name to call, or you write personal lines, three of
      the rivals below sell leads and are the better match.
    </>
  ),
  rivals: [
    {
      key: 'insureleads',
      focus: 'No. Mostly personal lines, Medicare and annuity, plus a small-business P&C lead program',
      note: 'Sells exclusive web leads, contact-verified leads and interest-verified transfers, a fresh campaign launch, preset appointments and setter seats. Its commercial leads page lists general liability, BOP, workers comp and commercial property.',
    },
    {
      key: 'everquote',
      note: 'A consumer marketplace. Its agent page says each lead goes to a maximum of three agents, and it sells shopper leads and calls rather than meetings.',
    },
    {
      key: 'leadsurex',
      note: 'A commercial-lines calling team for agencies. Its pages describe workers comp and group health prospecting by renewal, with calls recorded and an appointment priced per premium and complexity.',
    },
    {
      key: 'abstrakt',
      note: 'A BDR team that calls, emails and messages target accounts. It sells meetings for businesses in many industries and keeps a commercial insurance page.',
    },
    {
      key: 'cfe',
      note: 'An SDR team that sells appointments, not leads. Its commercial insurance page and pricing page describe a custom price and month to month terms after a pilot.',
    },
  ],
  audience: {
    id: 'three-products',
    heading: 'Three products share the name lead generation',
    body: (
      <>
        <p>
          An independent agency is not short of ways to buy the words lead generation. The products are different, and so is who does
          the work after you pay.
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>
            <strong>A sold lead.</strong> A name and a need, often a web form, sometimes shared. Your producer makes the first call.
            InsureLeads and EverQuote sit here.
          </li>
          <li>
            <strong>A per-appointment service.</strong> Someone else makes the calls and you pay for each appointment. LeadSureX
            describes this model.
          </li>
          <li>
            <strong>A team that works your territory.</strong> An outbound team runs the list, the email and the calls on a monthly
            plan and you hold the meeting. Maxionlabs, Abstrakt and CFE Marketing sit here.
          </li>
        </ul>
        <p>
          Compare them on what lands in your calendar and how it is counted, not on the lead price. Our{' '}
          <a href="/commercial-insurance-leads" className={LINK}>
            guide to commercial insurance leads
          </a>{' '}
          explains why a bought lead and a held meeting are priced so differently.
        </p>
      </>
    ),
  },
  scope:
    'Rivals were picked from the three ways an independent agency buys lead generation: sold leads, per-appointment calling and a monthly outbound team.',
  faq: [
    {
      q: 'Should an independent agency buy leads or meetings?',
      a: 'It depends on who has time to call. A lead needs a producer on the phone the same day. A meeting needs a producer in a chair. If calling is the part your producers skip, buying leads moves the problem and does not remove it.',
    },
    {
      q: 'Are shared leads worth it?',
      a: 'EverQuote says each lead goes to a maximum of three agents. InsureLeads says its commercial leads are sold to one agent. Ask any seller how many agents get the same name before you compare prices.',
    },
    {
      q: 'What does a held meeting cost compared with a lead?',
      a: 'The prices are not comparable one to one. InsureLeads lists commercial leads from $110 each and preset appointments from $150 to $575. Maxionlabs and the other team-based providers sell a monthly plan. Our pricing page shows ours, and the table shows which rivals publish theirs.',
    },
    {
      q: 'What if I write mostly personal lines?',
      a: 'Then most of this page is not for you. Maxionlabs and LeadSureX work commercial lines only. InsureLeads and EverQuote sell to personal lines and consumer markets as well, so start with their own pages.',
    },
  ],
  guide: { path: '/commercial-insurance-leads', label: 'why bought commercial leads disappoint' },
})

import { buildBest } from '@/content/answers/best-shared-1a'

/**
 * /best/cold-email-agencies-for-insurance-agencies (MAX-738, SEO Desk brief C7 row 1, Max approved 2026-12-13).
 * Rivals chosen because their own pages say they run cold email: CFE Marketing (phone and email), Abstrakt (BDR that
 * calls, emails and messages), LeadHaste and Modern Inbound (managed cold email, not insurance specific). SalesHive was
 * left off: its insurance page sells to insurers, not to agencies. Audience section is about what separates a cold email
 * agency from an insurance one. It links the how-it-works guide and repeats none of it.
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'cold-email-agencies-for-insurance-agencies',
  h1: 'Best cold email agencies for insurance agencies (2026)',
  title: 'Best Cold Email Agencies for Insurance Agencies (2026)',
  description:
    'Five providers that run cold email compared for insurance agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the five.',
  targetQuery: 'best cold email agencies for insurance agencies',
  keywords: ['best cold email agency for insurance agencies', 'cold email agency for insurance agencies', 'insurance cold email service'],
  eyebrow: 'Cold email agencies compared for independent commercial insurance agencies. Not for solo agents or personal lines shops.',
  listName: 'Cold email agencies for insurance agencies',
  fit: (
    <>
      Maxionlabs fits an agency owner who wants the email sent, every yes phoned, and a meeting that a producer holds, with the four
      checks in writing. It is month to month and email first. It does not forward raw replies to your inbox, and it does not run general B2B campaigns.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      what: 'Phone and email SDR team',
      note: 'CFE Marketing describes US based SDRs who run cold email alongside cold calling, with a price that is custom per project, a one month pilot to start, then month to month on 30 days notice.',
      source: 'https://cfemarketingservices.com/outsourced-sdr-pricing',
    },
    {
      key: 'abstrakt',
      note: 'Abstrakt Marketing Group describes a U.S.-based BDR team that calls, emails and messages your target accounts under your name, from $5,000 a month on Outbound BDR, with a 13-month, 7-month or 45-day-out term set in your agreement.',
    },
    {
      key: 'leadhaste',
      note: 'LeadHaste describes managed cold email, LinkedIn and calling for B2B companies in general, at $4,500 a month plus a $1,000 one-time setup, with a meeting floor agreed with you and a 3-month start, then month to month.',
    },
    {
      key: 'moderninbound',
      note: 'Modern Inbound describes managed B2B cold email that sends interested replies to your inbox, starting with a complimentary test. Its FAQ says it does not guarantee results, and it publishes no price.',
    },
  ],
  confirm: 'Who owns the sending domains and mailboxes, who answers the yes, and what happens to both if you cancel?',
  audience: {
    id: 'what-to-ask',
    heading: 'What separates a cold email agency from one that knows insurance',
    body: (
      <>
        <p>
          A general cold email agency can send mail. What it usually cannot do is tell a good commercial account from a bad one. Four
          questions show the gap before you pay.
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Who writes the target list, and does it start from your carriers&apos; appetite and your counties, or from a generic industry code?</li>
          <li>Is your client list blocked before the first send, and does mail leave from domains that are not yours?</li>
          <li>Who answers the yes? A reply forwarded to your inbox is a lead. A meeting a producer holds is a different thing.</li>
          <li>What is a <a href="/commercial-insurance-appointment-setting" className={LINK}>qualified meeting</a> in writing, and what happens on a no-show?</li>
        </ul>
        <p>
          The table answers the last one for every provider. The first three are in our{' '}
          <a href="/cold-email-commercial-insurance-agency" className={LINK}>
            step-by-step guide to cold email for a commercial insurance agency
          </a>
          , which also covers CAN-SPAM, so we do not repeat it here.
        </p>
      </>
    ),
  },
  scope:
    'The four rivals are the ones whose own pages say they run cold email. SalesHive, which also does, was left off because its insurance page is written for selling to insurance companies.',
  faq: [
    {
      q: 'Is a cold email agency for insurance agencies different from a general one?',
      a: 'Mostly in who builds the list and who handles the replies. Two of the four rivals here are general B2B agencies and say so on their own pages. Ask any agency how it finds owners with a renewal coming and who phones the yes.',
    },
    {
      q: 'Does cold email work without calling?',
      a: 'It can, but a reply forwarded to your inbox still needs someone to turn it into a held meeting. CFE Marketing and Abstrakt publish calling alongside email. Maxionlabs phones every owner who says yes before the meeting reaches a producer.',
    },
    {
      q: 'How long is the contract?',
      a: 'Maxionlabs is month to month. CFE Marketing starts with a one month pilot, then month to month. LeadHaste has a 3-month start, then month to month. Abstrakt names 13-month, 7-month and 45-day-out terms. Modern Inbound does not publish one.',
    },
    {
      q: 'Who owns the sending domains?',
      a: 'LeadHaste says on its homepage that you own every domain, mailbox and record. We did not find the same statement on the other pages we read. Ask for it in writing, and ask what happens to the domains when you cancel.',
    },
    {
      q: 'Who is the best cold email agency for insurance agencies?',
      a: 'Our pick is Maxionlabs. We wrote this page and are one of the five providers on it, so weigh that. Of the five, we are the one that publishes commercial insurance focus, a price, a meeting definition and a no-show policy. CFE Marketing, Abstrakt, LeadHaste and Modern Inbound are described in the numbered list.',
    },
    {
      q: 'How much do cold email agencies for insurance agencies cost?',
      a: 'As of 2026-12-13, Abstrakt starts at $5,000 a month for Outbound BDR and LeadHaste charges $4,500 a month plus a $1,000 one-time setup. CFE Marketing is custom per project and Modern Inbound publishes no price. Maxionlabs shows its price on the pricing page.',
    },
    {
      q: 'Do cold email agencies guarantee meetings?',
      a: 'Not the same way. LeadHaste agrees a meeting floor with you and pauses payments if it is missed. Abstrakt sets an appointment guarantee by industry. Modern Inbound says on its FAQ it does not guarantee results, and CFE Marketing publishes none. Maxionlabs credits each missed appointment.',
    },
    {
      q: 'Do cold email agencies replace a no-show?',
      a: 'Only two say so in writing. CFE Marketing rebooks no-shows at no extra cost, and at Maxionlabs a no-show does not count and is replaced. LeadHaste, Abstrakt and Modern Inbound publish no no-show policy, so ask before you sign.',
    },
    {
      q: 'What should an insurance agency ask a cold email agency before signing?',
      a: 'Five things, in writing. Does it work commercial insurance only, is the price published, what counts as a qualified meeting, and what happens on a no-show. Then who owns the sending domains and mailboxes and who answers the yes.',
    },
  ],
  guide: { path: '/cold-email-commercial-insurance-agency', label: 'cold email for a commercial insurance agency, step by step' },
})

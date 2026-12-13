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
      checks in writing. It is month to month and email first. If you only want replies forwarded to your inbox, or you want a general
      B2B agency, two of the four rivals below sell exactly that.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      what: 'Phone and email SDR team',
      note: 'Sells cold email next to cold calling, from US-based SDRs. Its pricing page says the price is custom, and its programs start with a one month pilot, then run month to month.',
    },
    {
      key: 'abstrakt',
      note: 'Describes a U.S.-based BDR that calls, emails and messages your target accounts under your name. Starts at a monthly price and sets the term in your agreement.',
    },
    {
      key: 'leadhaste',
      note: 'A cold email and outbound agency for B2B companies in general. Publishes one monthly price with a one-time setup fee and a meeting floor that pauses payments when missed.',
    },
    {
      key: 'moderninbound',
      note: 'Runs managed B2B cold email and hands you interested replies. Offers a complimentary test first and says on its FAQ that it does not guarantee results.',
    },
  ],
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
          <li>What is a qualified meeting in writing, and what happens on a no-show?</li>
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
  ],
  guide: { path: '/cold-email-commercial-insurance-agency', label: 'cold email for a commercial insurance agency, step by step' },
})

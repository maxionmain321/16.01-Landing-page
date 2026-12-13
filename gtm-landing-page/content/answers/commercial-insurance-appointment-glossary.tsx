import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Glossary for "commercial insurance appointment" terms (SEO backlog item 11, 2026-11-30).
 * No Google autocomplete or volume was measured, so it sits in PAGES_WITHOUT_EVIDENCE as "glossary, backlog item 11, 2026-11-30".
 *
 * Facts, each with its tier:
 *  - Every definition is our own rule from 00_foundation/offer-v3.md (qualified = counties and carrier appetite, above the
 *    premium or group-size floor, a need now or inside 3 months; the unit is a meeting HELD with the owner or decider, a
 *    no-show does not count and is replaced; exclusive = never resold; territory lock included in the price): RECORDED.
 *  - $25,000 premium or 20 enrolled lives as the example floor: already on /pricing and /why-insurance-agency-stopped-growing.
 *  - "About half of new producers never validate": the heading on /hire-producer-or-book-meetings, sourced there.
 *  - X-date, live transfer, shared and exclusive: the definitions on /commercial-insurance-leads, sourced there.
 *  - Never our price (Max 2026-11-21): the glossary links /pricing instead.
 *  - Structure is a plain dl/dt/dd. The repo has no DefinedTermSet pattern, so none is added.
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): size floor, headcount a bad proxy, decision maker in the meeting, why the prospect is talking, in person within driving distance with its counter example. Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/commercial-insurance-appointment-glossary',
  title: 'Commercial insurance appointment glossary',
  description:
    'Fourteen terms an agency owner meets when buying meetings, defined the way we use them, from qualified appointment to producer validation.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'commercial insurance appointment glossary',
}

const LINK = 'underline underline-offset-2'

type Term = { id: string; term: React.ReactNode; definition: string; href: string; label: string }

function Terms({ items }: { items: Term[] }) {
  return (
    <dl className="flex flex-col gap-6">
      {items.map((t) => (
        <div key={t.id} data-testid="glossary-term">
          <dt id={t.id} className={`${SERIF} text-xl ${INK} scroll-mt-20`}>
            {t.term}
          </dt>
          <dd className={`mt-2 ${INK} leading-relaxed`}>
            {t.definition}{' '}
            <span data-testid="glossary-deeper" className={MUTED}>
              More on this:{' '}
              <a href={t.href} className={LINK}>
                {t.label}
              </a>
              .
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

const MEETING_TERMS: Term[] = [
  {
    id: 'qualified-appointment',
    term: 'Qualified appointment',
    definition:
      'A qualified appointment is a meeting that clears four conditions you write down before anything sends: above your floor, a need now or inside 3 months, your counties and carriers, and the owner or signer in the room. Miss one and it does not count. On this site I say qualified sales meeting, and it means the same thing.',
    href: '/pricing#qualified',
    label: 'the four conditions in writing',
  },
  {
    id: 'premium-floor',
    term: 'Premium floor',
    definition:
      'Your premium floor is the smallest account you will spend a producer hour on. Say $25,000 in premium, or 20 enrolled lives for a benefits shop. The floor is yours, not ours, and a meeting under it does not count.',
    href: '/why-insurance-agency-stopped-growing#the-check',
    label: 'the calendar-and-book check',
  },
  {
    id: 'appetite',
    term: 'Appetite',
    definition:
      'Appetite is the kinds of business your carriers will actually write, in the counties you work. A prospect your markets will not touch is worth nothing, whatever the premium. It is one of the four conditions on a qualified sales meeting.',
    href: '/commercial-insurance-appointment-setting#what-counts',
    label: 'what counts as a meeting',
  },
  {
    id: 'decision-maker',
    term: 'Decision maker',
    definition:
      'The decision maker is the owner, or whoever signs the policy. A meeting with someone who has to go ask somebody else is not qualified. Owners on my calls tell me they close a lot better once the decision maker is in the room.',
    href: '/pricing#producer',
    label: 'what better meetings do to your close rate',
  },
  {
    id: 'held-vs-booked',
    term: 'Held vs “booked” meeting',
    definition:
      '“Booked” means a time is on the calendar. Held means the meeting happened, with the owner or the signer in the room. We count held, because a calendar slot is not a conversation.',
    href: '/pricing#qualified',
    label: 'set is not held, held is not qualified',
  },
  {
    id: 'show-rate',
    term: 'Show rate',
    definition:
      'Show rate is the share of set meetings that actually happen. A low show rate leaves producers waiting while the calendar looks full. We count held meetings only, so a no-show never counts toward the number.',
    href: '/commercial-insurance-appointment-setting#what-counts',
    label: 'what counts and what does not',
  },
  {
    id: 'no-show-replacement',
    term: 'No-show replacement',
    definition:
      'No-show replacement means that when a set meeting does not happen, it does not count and we set another in its place. Ask any vendor in writing whether a no-show is replaced, credited or only rescheduled. Those are three different deals.',
    href: '/best-appointment-setting-companies-commercial-insurance#in-writing',
    label: 'what each vendor puts in writing',
  },
]

const TIMING_TERMS: Term[] = [
  {
    id: 'x-date',
    term: 'X-date',
    definition:
      'An X-date is the date an account’s policy expires. Producers have bought lists of them for years, and most owners already pull one. We do not buy X-date lists, we take the date from the owner on the call, so it is confirmed and not guessed.',
    href: '/commercial-insurance-leads#aged-and-lists',
    label: 'aged leads and X-date lists',
  },
  {
    id: 'renewal-window',
    term: 'Renewal window',
    definition:
      'The renewal window is the stretch before a policy renews when the owner is open to talking to a new broker. Inside it you are usually one of several bids on a desk. Our test is a need now or inside 3 months, from the renewal date the owner gives us.',
    href: '/commercial-insurance-appointment-setting#four-jobs',
    label: 'why the renewal date matters',
  },
]

const BUYING_TERMS: Term[] = [
  {
    id: 'exclusive-vs-shared',
    term: 'Exclusive vs shared lead',
    definition:
      'A shared lead goes to several agents at once, so you race to the phone. An exclusive lead is sold to you alone by that vendor, at a higher price. A meeting we set for you is exclusive in a different way, it is never resold to anyone else.',
    href: '/commercial-insurance-leads#shared-and-exclusive',
    label: 'shared and exclusive web leads',
  },
  {
    id: 'live-transfer',
    term: 'Live transfer',
    definition:
      'A live transfer is when a call centre dials a list, gets a business owner to say sure, and puts the call through to you while they are still on the line. You get a conversation, not a qualified sales meeting. Whether the account clears your floor is on you.',
    href: '/commercial-insurance-leads#transfers-and-appointments',
    label: 'live transfers and per-appointment vendors',
  },
  {
    id: 'territory-lock',
    term: 'Territory lock',
    definition:
      'A territory lock means we work with one agency in your counties, and nobody else there while you are a client. It is included in the plan, not an add-on. It is also why a meeting set for you never lands on a neighbour’s calendar.',
    href: '/pricing#cost',
    label: 'what the plan includes',
  },
  {
    id: 'cost-per-qualified-meeting',
    term: 'Cost per qualified meeting',
    definition:
      'Cost per qualified meeting is what you pay divided by the qualified meetings held, not the meetings set. Judge any vendor on it, us included. For bought leads the same test is cost per bound account.',
    href: '/cost-per-qualified-meeting-calculator',
    label: 'work out your own break-even with the calculator',
  },
  {
    id: 'producer-validation',
    term: 'Producer validation',
    definition:
      'Producer validation is the point where a new producer has written enough to pay for themselves. About half never get there, and you carry the draw for years to find out. It is why more qualified meetings for the producers you have is a different bet from hiring another.',
    href: '/new-commercial-producer-validation',
    label: 'how long validation takes, with a monthly scorecard',
  },
]

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Commercial insurance appointment glossary: the terms you meet when you buy meetings',
  lede:
    "This page is for the owner of a commercial agency who is buying qualified sales meetings and wants to know what each word in the proposal means. Each term below is defined the way we use it, in two or three sentences, with a link to the page that goes deeper. Vendors use the same words to mean different things, so check every one against the contract. Solo agent or personal lines shop, this isn't written for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-counts',
      heading: 'What counts as a meeting',
      body: (
        <>
          <p>
            Most fights between an owner and a vendor are about these seven words. Get them in writing before anything
            sends, the way I lay out on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              commercial insurance appointment setting page
            </a>
            .
          </p>
          <Terms items={MEETING_TERMS} />
          <CallDataBox findings={['size-floor', 'headcount-proxy', 'decision-maker', 'why-talking', 'in-person']} />
        </>
      ),
    },
    {
      id: 'timing',
      heading: 'When the owner is ready to talk',
      body: (
        <>
          <p>Timing is what separates a meeting that goes somewhere from one that fills a calendar slot.</p>
          <Terms items={TIMING_TERMS} />
        </>
      ),
    },
    {
      id: 'buying',
      heading: 'What you are buying, and what it costs',
      body: (
        <>
          <p>
            Leads, transfers and meetings are three different things, and so is the cost you judge them on. The{' '}
            <a href="/commercial-insurance-leads" className={LINK}>
              commercial insurance leads guide
            </a>{' '}
            has the lead side, and our price is on the{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>
            , not here. The hiring side is on{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              what a producer costs against more meetings
            </a>
            .
          </p>
          <Terms items={BUYING_TERMS} />
        </>
      ),
    },
    {
      id: 'next',
      heading: 'Next step',
      body: (
        <p>
          A 20-minute call with me, no sales rep. Bring the proposal you are looking at and I will tell you which of these
          words it leaves out.{' '}
          <a href="/#book-call" className={LINK}>
            Book a call
          </a>
          .
        </p>
      ),
    },
  ],
  faq: [
    {
      q: 'What is a qualified appointment in commercial insurance?',
      a: 'A meeting that clears four conditions: above your premium floor, a need now or inside 3 months, your counties and carrier appetite, and the owner or signer in the room. The conditions go in your agreement before anything sends.',
    },
    {
      q: 'What is the difference between a held and a \u201cbooked\u201d meeting?',
      a: '\u201cBooked\u201d is a time on the calendar. Held means it happened, with the decision maker in the room. A no-show was set and never held, so it does not count and is replaced.',
    },
    {
      q: 'Is a live transfer the same as a qualified sales meeting?',
      a: 'No. A live transfer is a call an owner agreed to take. Nobody has checked the account against your floor, your counties or your carriers, which is what makes a meeting qualified.',
    },
    {
      q: 'Does this glossary work for a solo agent or a personal lines shop?',
      a: 'No. The terms are written for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'Maxionlabs, pricing page: the four conditions, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: what counts as a meeting and how we do it',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, commercial insurance leads: shared, exclusive, aged and live transfer leads, sourced',
      url: 'https://www.maxionlabs.com/commercial-insurance-leads',
    },
    {
      label: 'Maxionlabs, producer compensation and validation odds, sourced',
      url: 'https://www.maxionlabs.com/hire-producer-or-book-meetings',
    },
  ],
}

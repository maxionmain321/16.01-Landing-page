import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CallDataBox } from '@/components/answer/CallDataBox'

/**
 * Answer page for "how do I get a first meeting with a business owner when the incumbent agent will find out"
 * (AI-check zero-citation question, 2026-11-30: ChatGPT-search cited 7 different domains, none us).
 * No Google autocomplete or volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - No external number is used. The 120-day start and quote-later windows are OUR OWN ESTIMATE (it matches the table on
 *    /workers-comp-appointment-setting), no study behind it, and the page says so.
 *  - The say / do not say table and the timing table are OUR VIEW, labelled as such. They are not scripts.
 *  - Non-solicitation: no legal advice. The page only says to ask a lawyer in your state.
 *  - Offer facts (12 then 15 qualified sales meetings, four tests, domains we own, client list blocked first) match
 *    /workers-comp-appointment-setting, /outsourced-sdr-insurance-agency and 00_foundation/offer-v3.md. No price.
 *  - Q4 section (MAX-903, 2026-12-13): five calls (3 benefits brokers 2026-10-02/05/07, 2 commercial P&C owners 2026-12-03), counts from
 *    the SEO Desk proposal 2026-12-08 (nugget N6, Fireflies, read-only). No external claim, no rival fact. The 120-day timing is Max's view.
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE (read 2026-11-30), so none is quoted.
 *  - Call data box (MAX-738, 2026-12-13, Max lifted the page locks): replaces the five-call Q4 paragraph (SEO Desk nugget N6 count) with the recount: Q4 too busy, January 1, 2 to 3 months before renewal with its counter example, incumbent relationship. Counts, examples and the methodology line come
 *    from content/research/call-findings.tsx, recounted from the 25 qualifying packets; call ids only there and on MAX-738.
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-13'

export const PAGE: SitePage = {
  path: '/prospecting-when-incumbent-agent-finds-out',
  title: 'Prospecting when the incumbent agent finds out: what to say',
  description:
    'How to get a meeting with a business owner when their incumbent agent may hear about it: what to say, what not to say, and when to reach out before renewal.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'prospecting when incumbent agent finds out',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'How to get a meeting with a business owner when the incumbent agent will find out',
  lede:
    "Start the conversation about 120 days before renewal and quote later, inside the 60 days or so a quote holds (our estimate, no study behind it). Ask for a look at their numbers, not the account, never name or run down the incumbent, and let the owner decide who hears about it. Not for solo agents or personal lines shops.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'who-is-afraid',
      heading: 'Who is really afraid of the incumbent finding out',
      body: (
        <>
          <Idea>Most of the time it&apos;s the owner who&apos;s nervous, not you.</Idea>
          <p>
            An owner who has had the same agent for years doesn&apos;t want to hurt them. That&apos;s the real reason a cold
            message gets ignored. So the job of the first touch is to make talking to you feel small and safe, not to win
            anything.
          </p>
          <p>
            In my experience owners expect other agents to call around renewal, and they get to decide who they tell. Nothing
            you send needs to touch the incumbent at all. Write it so the owner could forward it to their own agent and
            nobody would be embarrassed.
          </p>
        </>
      ),
    },
    {
      id: 'say-and-not-say',
      heading: 'What to say and what not to say on the first touch',
      body: (
        <>
          <Idea>Be the agent they&apos;d be fine with their agent seeing.</Idea>
          <ComparisonTable
            caption="Our view, from how owners answer a stranger. These are rules for what goes in the message, not a script, and not legal advice."
            columns={['What to say', 'What not to say']}
            rows={[
              {
                label: 'Who you are',
                cells: [
                  'Your name, your agency and what you write, in one plain line.',
                  'A vague "quick intro" that hides you are an agent. Owners spot it and delete it.',
                ],
              },
              {
                label: 'The ask',
                cells: [
                  'A look at their numbers: payroll, class codes and the renewal date.',
                  'A request for the account, or for a quote before they know who you are.',
                ],
              },
              {
                label: 'The incumbent',
                cells: [
                  'Nothing. If the owner brings them up, say they sound like they have it covered and you would only compare.',
                  'Their name, a dig at their service, or "I hear you are unhappy".',
                ],
              },
              {
                label: 'The renewal date',
                cells: ['Ask when it comes up. Treat any date on a list as a guess until the owner says it.', 'Claiming you know it when it came off a list.'],
              },
              {
                label: 'What you promise',
                cells: ['A second opinion on what they have, nothing more.', 'A lower price before you have seen the policy.'],
              },
              {
                label: 'Who hears about it',
                cells: [
                  'It is their call who they tell, and nothing moves until they say so.',
                  'A promise that the incumbent will never find out. You can’t keep it.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'timing',
      heading: 'When to reach out, by days before renewal',
      body: (
        <>
          <Idea>Start talking about 120 days out, and quote later.</Idea>
          <ComparisonTable
            caption="Our view, no study behind it. Set your own windows from your last 20 wins."
            columns={['What the owner is likely doing', 'What it means for the incumbent']}
            rows={[
              {
                label: '120 to 90 days before renewal',
                cells: [
                  'Not comparing yet, but this is when a first conversation fits.',
                  'Start the talking. Ask what they want from the renewal. The quote comes later, since quotes hold for about 60 days.',
                ],
              },
              {
                label: '90 to 60 days before renewal',
                cells: ['The renewal is on its way and the owner is open to hearing something.', 'Ask for payroll and the renewal date, then shop the quote across your carriers.'],
              },
              {
                label: '60 to 30 days before renewal',
                cells: [
                  'Has the renewal in hand, or is annoyed by it. The best window to quote.',
                  'The owner already expects other agents. The incumbent hears from the owner, or not at all.',
                ],
              },
              {
                label: 'Under 30 days before renewal',
                cells: ['Mostly decided. A late conversation means telling the incumbent in a hurry.', 'Only follow up a reply that already asked to talk.'],
              },
            ]}
          />
          <p className={MUTED}>
            The later windows, with payroll and audit timing, are on the{' '}
            <a href="/workers-comp-appointment-setting" className={LINK}>
              workers comp page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'q4-freeze',
      heading: 'Why owners say "talk in January", and why December is when the 120-day work starts',
      body: (
        <>
          <p>
            Starting outreach in December is fine, even when everyone around you says Q4 is dead. Our calls below were all
            recorded October to December, so read the January answers as a Q4 answer, not a rule for the whole year.
          </p>
          <CallDataBox findings={['q4-busy', 'jan-1', 'months-before', 'incumbent']} />
          <p>
            I book insurance calls in December, and I treat &quot;Q4 is dead&quot; as an objection to beat. I start about 120
            days before the renewal, because that&apos;s how long the work takes when it&apos;s done properly: one real
            conversation about what the owner wants, one quote shopped across your carriers, then a second look to see if
            they&apos;re happy. So you talk at 120 days and quote later. April 1 renewals hit 120 days in early December, so if
            you wait for January to start on those, the first conversation is already late.
          </p>
        </>
      ),
    },
    {
      id: 'if-it-leaks',
      heading: 'If the incumbent hears anyway',
      body: (
        <>
          <p>
            Stay polite and don&apos;t escalate. Don&apos;t ask the owner to keep it quiet and don&apos;t trade stories about the
            other agent. An owner who sees you handle it calmly is more likely to call you back at the next renewal than one
            who watched a fight.
          </p>
          <p>
            If the incumbent, or your own old employer, points at a contract and says you can&apos;t talk to this account, don&apos;t
            argue it by email. That&apos;s a question for a lawyer in your state, before you send anything else to that owner.
          </p>
        </>
      ),
    },
    {
      id: 'without-your-name',
      heading: 'Getting the conversation without being the one who writes it',
      body: (
        <>
          <p>
            Most owners who ask this have two jobs, selling and servicing, and no time for a patient first message. We run the
            outreach from domains we own, never one with your agency name, and your client list is blocked before anything
            sends. The owner says yes to a conversation about their renewal, and a phone call confirms it before it lands on
            your producer&apos;s calendar. Ours are qualified sales meetings held live, 12 in month one and 15 a month after.
          </p>
          <p className={MUTED}>
            The four tests for a qualified meeting are on the{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              appointment setting page
            </a>
            , and who does the calling is on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            . If your real limit is producers and not meetings, read{' '}
            <a href="/hire-producer-or-book-meetings" className={LINK}>
              producer or more meetings
            </a>{' '}
            first, and if new business just went flat,{' '}
            <a href="/why-insurance-agency-stopped-growing" className={LINK}>
              why an agency stops growing
            </a>
            .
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
            A 20-minute call with me, no sales rep. Bring your counties, your floor and the classes you want, and I&apos;ll show
            you how I&apos;d word the first touch for your market. The{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>{' '}
            has the plans.{' '}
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
      q: 'How do I get a meeting with a business owner when the incumbent agent will find out?',
      a: 'Start talking about 120 days before renewal and quote later, inside the 60 days or so a quote holds (our estimate). Ask for a look at their numbers and not for the account, and never name or run down the incumbent. The owner decides who hears about it.',
    },
    {
      q: 'Can I contact a business owner who already has an agent?',
      a: 'Owners can talk to any agent they like. Whether a non-solicitation agreement or something else limits you is a question for a lawyer in your state.',
    },
    {
      q: 'When is the best time to contact an owner who has an incumbent?',
      a: 'Our estimate is to start the conversation about 120 days before renewal and quote later. The quote comes later, once the owner has the renewal in hand and is comparing, because a quote holds for about 60 days. Under 30 days, only follow up a reply that already asked to talk.',
    },
    {
      q: 'What should I never say in the first message?',
      a: 'The incumbent’s name, anything about their service, a lower price before you have seen the policy, or a promise that the incumbent will never find out.',
    },
  ],
  sources: [
    {
      label: 'Maxionlabs, workers comp appointment setting: the renewal windows and payroll timing',
      url: 'https://www.maxionlabs.com/workers-comp-appointment-setting',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, outsourced SDR for an insurance agency: who calls, from where, under whose name',
      url: 'https://www.maxionlabs.com/outsourced-sdr-insurance-agency',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
  ],
}

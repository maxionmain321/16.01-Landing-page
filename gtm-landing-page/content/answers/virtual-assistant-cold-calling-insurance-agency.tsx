import type { SitePage } from '@/lib/site-pages'
import { INK, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "I hired a VA to call for us and it did not work, what should an independent insurance agency do
 * differently" (AI-check zero-citation question, 2026-11-30: 7 different domains cited, none us).
 * No Google autocomplete or volume measured, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each with its tier:
 *  - The "why the VA failed" table is OUR OWN READ of how owners describe it on calls (RECORDED, anonymised, no counts
 *    quoted: small counts stay off sales surfaces, Max 2026-11-27). No study behind it. The page says so.
 *  - Offer facts (12 then 15 qualified sales meetings, four tests, domains we own, a person phones every yes) match
 *    /outsourced-sdr-insurance-agency, /workers-comp-appointment-setting and 00_foundation/offer-v3.md. No price.
 *  - No external number and no claim about any VA company or vendor.
 *  - Proof: none. No insurance row in funnel-tracker.md is QUOTABLE (Cosmo and Heritage are PENDING MAX).
 */

export const PUBLISHED = '2026-11-30'
export const UPDATED = '2026-12-15'

export const PAGE: SitePage = {
  path: '/virtual-assistant-cold-calling-insurance-agency',
  title: 'Virtual assistant cold calling for an insurance agency: why it failed',
  description:
    'You hired a VA to call for your agency and it did not work. Six reasons it fails, what fixes each one, and what an independent agency should do differently.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'virtual assistant cold calling insurance agency',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'I hired a VA to call for my insurance agency and it did not work. What should an independent agency do differently?',
  lede:
    "A VA usually doesn't fail at cold calling because VAs are bad at it. It fails because nobody gave them a renewal date, nobody checked the yes against your premium floor, and they got paid for dials. Call by renewal date and payroll, have someone check every yes before a producer sees it, and pay for qualified sales meetings held, ours are 12 in month one and 15 a month after. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'why-it-failed',
      heading: 'Why the VA failed, and what fixes each cause',
      body: (
        <>
          <Idea>Find the step that broke, not the person.</Idea>
          <p>
            Owners tell me the same story on calls. The VA dialed all month, the report looked busy, and nobody sat down with a
            producer. Six things break it, and most of them have nothing to do with how hard the VA worked.
          </p>
          <ComparisonTable
            caption="My estimate, from how owners describe it on calls, no study behind it. Check each row against your own call log."
            columns={['What it looked like', 'What fixes it']}
            rows={[
              {
                label: 'Paid for dials, not meetings',
                cells: [
                  'A long call log, a few "send me something", no producer in a room.',
                  'Pay for qualified sales meetings held. A no-show does not count and gets replaced.',
                ],
              },
              {
                label: 'No renewal date',
                cells: [
                  'Every owner said "we are all set". Nobody knew whose renewal was close.',
                  'Start from the renewal date and payroll. Ask the owner for the date out loud, and treat a date on a list as a guess.',
                ],
              },
              {
                label: 'Wrong person said yes',
                cells: [
                  'The office manager agreed to a meeting, the owner never came.',
                  'Qualified means the decider is in the room, the owner or whoever signs the audit.',
                ],
              },
              {
                label: 'Nobody checked the yes',
                cells: [
                  'A small account filled a producer slot the same as a big one.',
                  'Know your premium floor in dollars. Someone checks every yes against it before it reaches a producer.',
                ],
              },
              {
                label: 'A script, no coverage answers',
                cells: [
                  'The first question about carriers or class codes ended the call.',
                  'The caller only sets the meeting. Class codes and carrier appetite go to a producer, in the room.',
                ],
              },
              {
                label: 'One channel, one try',
                cells: [
                  'One call, no follow-up, one person on one channel.',
                  'Email first, then a call to the ones who answer, with follow-ups across weeks. It takes more than one touch.',
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'autopsy',
      heading: 'Do a 30-minute autopsy before you hire again',
      body: (
        <>
          <Idea>Count five numbers off the old run.</Idea>
          <p>
            Pull the dials, the owners the VA actually spoke to, the meetings set, the meetings that were held, and how many of
            those were above your premium floor with the decider there. Where the count drops hardest is where it broke. If dials
            were fine and held meetings were near zero, it was the setup. If you cannot get the numbers at all, that is the answer
            too, because nobody was measuring the right thing.
          </p>
          <p>
            Don&apos;t blame the person until you have the five numbers. A good VA on a list with no renewal dates and no floor
            check will fail every time.
          </p>
        </>
      ),
    },
    {
      id: 'differently',
      heading: 'What to do differently, in order',
      body: (
        <>
          <Idea>Fix the list and the check before you fix the caller.</Idea>
          <ul className="list-disc pl-5 space-y-2">
            <li>Write your premium floor and your four tests down first. Mine are in the appointment setting guide.</li>
            <li>Get a list of businesses in your counties and classes, with a reason to call. A renewal inside 3 months is the best reason.</li>
            <li>Send from domains that are not your agency&apos;s, so one bad week never reaches your own inbox.</li>
            <li>Put someone between the yes and your producer. They phone it, check it against the four tests, and replace a miss.</li>
            <li>Measure held meetings that pass the tests. Not dials, not replies.</li>
          </ul>
          <p>
            That is the setup we run. Who does the calling, and under whose name, is on the{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>
            , and the renewal timing is on the{' '}
            <a href="/workers-comp-appointment-setting" className={LINK}>
              workers comp page
            </a>
            . If you would rather hire a calling company than another VA, we compare{' '}
            <a href="/best/cold-calling-companies-for-insurance-agencies" className={LINK}>
              cold calling companies for insurance agencies
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'va-again',
      heading: 'When another VA is fine, and when it is not',
      body: (
        <>
          <p>
            Try a VA again if you already have a clean list with renewal dates, a written floor, and a producer free to take the
            meetings. Then the VA is only the phone, and the phone was never the hard part.
          </p>
          <p>
            Skip it if you don&apos;t have those, or if <a href="/hire-producer-or-book-meetings" className={LINK}>your producers are full</a>. More meetings only help when someone is free to
            sit in them. I laid out that math on{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              the appointment setting page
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
            A 20-minute call with me, no sales rep. Bring your last VA&apos;s numbers, your counties and your floor, and I&apos;ll
            tell you straight whether it was the setup or the person. The{' '}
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
      q: 'Why did the VA I hired to cold call for my agency not work?',
      a: 'Most often the setup broke, not the person. No renewal date to call on, nobody checking the yes against your premium floor, and pay tied to dials instead of held meetings. Count dials, owners reached, meetings set, held and over your floor to see where it dropped.',
    },
    {
      q: 'Should an independent insurance agency hire another VA?',
      a: 'Only if you already have a clean list with renewal dates, a written premium floor, and a producer free to take the meetings. Without those, a second VA repeats the first one.',
    },
    {
      q: 'What should I pay for when someone calls for my agency?',
      a: 'Qualified sales meetings held with the decider, above your floor, with a need now or a renewal inside 3 months. A no-show should not count and should be replaced.',
    },
    {
      q: 'Does this work for a solo agent or a personal lines shop?',
      a: 'No. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, outsourced SDR for an insurance agency: who calls, from where, under whose name',
      url: 'https://www.maxionlabs.com/outsourced-sdr-insurance-agency',
    },
    {
      label: 'Maxionlabs, workers comp appointment setting: renewal timing and sending without burning your name',
      url: 'https://www.maxionlabs.com/workers-comp-appointment-setting',
    },
    {
      label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms',
      url: 'https://www.maxionlabs.com/pricing',
    },
  ],
}

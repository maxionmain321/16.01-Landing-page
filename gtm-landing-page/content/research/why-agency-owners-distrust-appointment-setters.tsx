/**
 * Example -> packet map (MAX-738, Max 2026-12-13: rough anonymised specifics allowed). PRIVATE: call ids live here and
 * on MAX-738 only, never in rendered text. Each example below traces to exactly one of the 25 qualifying packets in
 * OPS _system/data/call-quality/insurance/packets/, and that packet is in the recount list for the example's finding.
 * Role, line and a rounded size band only; no names, cities, states, carriers or vendors; paraphrased, never quoted.
 * None repeats an example from /research/what-agency-owners-tried-before.
 *   pitched-1 -> 031
 *   doubted-1 -> 019
 *   setters-1 -> 046
 *   shared-1 -> 012
 *   how-meeting-1 -> 013
 *   who-reaches-out-1 -> 028
 *   peer-proof-1 -> 029
 *   proof-first-1 -> 051
 *   no-lock-in-1 -> 034
 */
import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { CALLS, METHODOLOGY, FINDINGS as TRIED, PATH as TRIED_PATH } from '@/content/research/what-agency-owners-tried-before'

/**
 * "Why agency owners distrust appointment setters" (MAX-738, 2026-12-13). The trust and objection half of the 25-call study;
 * /research/what-agency-owners-tried-before is the what-they-paid-for half. This page does not retell those stories.
 *
 * Recount 2026-12-13 from the prospect's own lines in the 25 qualifying packets (001 002 009 010 012 013 019 020 021 022 023
 * 028 029 030 031 034 035 036 040 043 046 047 049 051 052). Recount lists (call ids, never rendered):
 *   pitched 5: 019 028 029 031 035 (029 asked how we differ from everybody else pitching him)
 *   doubted 4: 019 022 051 052 (said out loud they did not believe it, or that the proof could be made up)
 *   setters 5: 012 029 036 046 047 (meetings set but not real: no-show, phone instead of sit-down, prospect not expecting it)
 *   shared 3: 012 023 034 (047 left out: he said his leads were not supposed to be shared and he saw no sign they were)
 *   how-meeting 11: 002 009 012 013 028 029 035 036 040 049 051
 *   who-reaches-out 4: 009 028 034 049 (real person, AI, offshore call center, or posing as the agency)
 *   peer-proof 5: 012 028 029 036 049
 *   proof-first 12: 009 012 013 019 022 023 028 036 043 049 051 052 (029 asked how payment works, not counted)
 *   no-lock-in 7: 010 022 028 029 034 036 043
 * The seven ids the tried-before page also prints recount to the same number, so their counts are read from that page's
 * FINDINGS (one source, test/research-distrust-setters.test.tsx). Only doubted and who-reaches-out are new here.
 *
 * Same rules as the tried-before page: denominator 25, "N of 25", no percentages, no verbatim quotes, no person, agency,
 * carrier, city or state, no Maxionlabs price or term. A research page: RESEARCH_PAGES, not ANSWER_PAGES.
 */

export const PUBLISHED = '2026-12-13'
export const UPDATED = '2026-12-13'
export const PATH = '/research/why-agency-owners-distrust-appointment-setters'
export { CALLS, METHODOLOGY }

export const PAGE: SitePage = {
  path: PATH,
  title: 'Why agency owners distrust appointment setters: 25 calls',
  description:
    'What made insurance agency owners and senior producers wary of appointment setters on 25 recorded sales calls, counted call by call, and what they asked for.',
  kind: 'research',
  changeFrequency: 'monthly',
  updated: UPDATED,
}

const shared = (id: (typeof TRIED)[number]['id']) => TRIED.find((f) => f.id === id)!.calls

/** Re-measured 2026-12-13. Shared ids take the tried-before count (the recount matched it); call ids are on MAX-738 only. */
export const FINDINGS = [
  { id: 'pitched', calls: shared('pitched') },
  { id: 'doubted', calls: 4 },
  { id: 'setters', calls: shared('setters') },
  { id: 'shared', calls: shared('shared') },
  { id: 'how-meeting', calls: shared('how-meeting') },
  { id: 'who-reaches-out', calls: 4 },
  { id: 'peer-proof', calls: shared('peer-proof') },
  { id: 'proof-first', calls: shared('proof-first') },
  { id: 'no-lock-in', calls: shared('no-lock-in') },
] as const

type FindingId = (typeof FINDINGS)[number]['id']
const n = (id: FindingId) => FINDINGS.find((f) => f.id === id)!.calls
const of = (id: FindingId) => `${n(id)} of ${CALLS}`
const F = (id: FindingId) => ({ 'data-finding': id, 'data-calls': n(id) })

/** One described example per finding. Examples illustrate a finding that already meets the 3-call rule; they add no count. */
export const EXAMPLES: { id: string; finding: FindingId; text: string }[] = [
  { id: 'pitched-1', finding: 'pitched', text: 'A commercial agency founder said he gets messages from services like this all the time and had never taken one. He took this call just to see what was actually going on.' },
  { id: 'doubted-1', finding: 'doubted', text: 'A commercial agency advisor said most lead systems make money for the people selling them, and he has yet to see one make money for anybody else.' },
  { id: 'setters-1', finding: 'setters', text: 'A business development VP at a commercial agency said the appointments cold callers set for them years ago closed far less often. People took the meeting just to see if they could save a few hundred dollars.' },
  { id: 'shared-1', finding: 'shared', text: 'A benefits partner said the leads they bought years ago were mostly bogus. Wrong numbers, no-shows, or a group that had already heard from several other brokers.' },
  { id: 'how-meeting-1', finding: 'how-meeting', text: 'A commercial P&C managing partner wanted to know who actually makes the calls, whether real people phone to set the meeting, and how anyone confirms the owner shows up.' },
  { id: 'who-reaches-out-1', finding: 'who-reaches-out', text: 'A commercial agency president asked straight out whether it is software, AI or human beings, and how someone from outside his region gets his prospects to agree to meet.' },
  { id: 'peer-proof-1', finding: 'peer-proof', text: 'A group benefits owner wanted to talk to two or three current clients who had success with the method before going any further.' },
  { id: 'proof-first-1', finding: 'proof-first', text: 'A regional president at a large multi-state agency said he does not usually believe in this stuff. He would not pay the full month up front and wanted a couple of meetings first.' },
  { id: 'no-lock-in-1', finding: 'no-lock-in', text: 'A commercial principal who writes mostly workers comp asked how long he would have to commit, or whether he could just go month to month.' },
]

const Ex = ({ finding }: { finding: FindingId }) => (
  <ul className="mt-2 flex flex-col gap-1 border-l-2 border-accent/30 pl-3 text-sm opacity-80" data-examples={finding}>
    {EXAMPLES.filter((e) => e.finding === finding).map((e) => (
      <li key={e.id} data-example={e.id}>
        {e.text}
      </li>
    ))}
  </ul>
)

const LINK = 'text-accent hover:underline underline-offset-4'
const BASE = 'https://www.maxionlabs.com'

export function buildContent(): AnswerPageProps {
  const lede = `${of('pitched')} agency owners and senior producers on my recorded sales calls said they get pitched lead and meeting services all the time, and ${of('doubted')} said out loud they didn't believe it would work. ${of('proof-first')} wanted proof before paying the full amount. Most of that distrust is earned. Here's where it comes from, and what they asked before they'd trust anyone.`

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'where-from',
      heading: 'Where do these numbers come from?',
      body: (
        <>
          <p>
            Same 25 recorded sales calls as{' '}
            <a href={TRIED_PATH} className={LINK}>
              what agency owners tried before
            </a>
            , owners and senior producers at independent agencies, commercial lines and employee benefits, October to December 2026. That page is what
            they paid for and how it went. This one is the trust part. Why they show up to a call already braced, and what it takes before they'd pay anyone.
          </p>
          <p>Nobody is named, no agency, no city. Everyone on these calls replied to a cold email first, so it's agencies looking for new business.</p>
        </>
      ),
    },
    {
      id: 'why-distrust',
      heading: "Why don't agency owners trust appointment setters?",
      body: (
        <>
          <p {...F('pitched')}>
            Mostly because they hear the pitch all the time. {of('pitched')} said lead and meeting companies reach out constantly, or asked straight up why this one is any different. So a new setter starts at zero, honestly below zero.
          </p>
          <Ex finding="pitched" />
          <p {...F('doubted')}>
            {of('doubted')} went further and said they just didn't believe it. That the numbers sounded too good, or that any proof I showed could be made up. I don't take that personally. They'd heard the same promise before.
          </p>
          <Ex finding="doubted" />
        </>
      ),
    },
    {
      id: 'what-burned-them',
      heading: 'What burned them before?',
      body: (
        <>
          <p>Two things came up again and again, and both are about the meeting not being what it looked like.</p>
          <ul className="list-disc pl-5 flex flex-col gap-3">
            <li {...F('setters')}>
              <strong>Meetings that didn&apos;t hold up ({of('setters')}).</strong> The setter got a date on the calendar, but the prospect didn&apos;t show, wasn&apos;t expecting the call, or only took it to shop a price.
              <Ex finding="setters" />
            </li>
            <li {...F('shared')}>
              <strong>Leads that went to everyone ({of('shared')}).</strong> By the time they called, the prospect had heard from other agents already, or they suspected it.
              <Ex finding="shared" />
            </li>
          </ul>
          <p>
            The full stories, what they paid for and how it went, are on the{' '}
            <a href={TRIED_PATH} className={LINK}>
              tried before page
            </a>
            . The point here is what it leaves behind. Every bad meeting makes the next setter&apos;s job harder.
          </p>
        </>
      ),
    },
    {
      id: 'what-they-ask',
      heading: 'What do owners ask before they trust a setter?',
      body: (
        <>
          <p>The questions are sharp and pretty consistent. In the order they usually come up:</p>
          <ul className="list-disc pl-5 flex flex-col gap-3">
            <li {...F('how-meeting')}>
              <strong>How do you actually get the meeting? ({of('how-meeting')})</strong> Who reaches out, by what channel, and why a busy owner would say yes.
              <Ex finding="how-meeting" />
            </li>
            <li {...F('who-reaches-out')}>
              <strong>Who is talking to my prospects? ({of('who-reaches-out')})</strong> A real person, AI, an offshore call center, someone pretending to work for the agency. They care because it&apos;s their name on the line.
              <Ex finding="who-reaches-out" />
            </li>
            <li {...F('peer-proof')}>
              <strong>Can I talk to an agency like mine? ({of('peer-proof')})</strong> Not a logo, not a case study from another industry. Someone in insurance they could actually call.
              <Ex finding="peer-proof" />
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'before-paying',
      heading: 'What do they want before they pay?',
      body: (
        <>
          <p {...F('proof-first')}>
            Proof first. {of('proof-first')} asked for some version of it before the full amount. A trial, a smaller first batch, a refund that actually pays out, or a couple of meetings to look at first.
          </p>
          <Ex finding="proof-first" />
          <p {...F('no-lock-in')}>
            And a way out. {of('no-lock-in')} asked how long they&apos;d be locked in, or whether they could go month to month.
          </p>
          <Ex finding="no-lock-in" />
        </>
      ),
    },
    {
      id: 'what-proof-counts',
      heading: 'What proof is worth asking a setter for?',
      body: (
        <>
          <p>My pick, if I were on your side of the call. Each one answers a question from above:</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>The exact message that goes out about you, the email or the call opener. If they won&apos;t show it, that&apos;s the answer.</li>
            <li>The name of the person or tool doing the reaching out, and whether it says your agency&apos;s name or theirs.</li>
            <li>One insurance agency you can phone yourself. A real conversation beats any screenshot.</li>
            <li>
              What counts as a held meeting, in writing, before you pay. If you need the words for it, the{' '}
              <a href="/commercial-insurance-appointment-glossary" className={LINK}>
                appointment glossary
              </a>{' '}
              has them.
            </li>
          </ol>
          <p>
            The six questions about price, exclusivity and refunds are on the{' '}
            <a href={TRIED_PATH} className={LINK}>
              tried before page
            </a>
            . Every number from this study, with the rest of what we publish, is on the{' '}
            <a href="/statistics" className={LINK}>
              prospecting statistics page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'methodology',
      heading: 'Methodology and limits',
      body: (
        <>
          <p data-testid="methodology-line">{METHODOLOGY}</p>
          <p>
            A count is the number of separate calls that raised the thing, not how strongly they said it. One call can sit in more than one finding. Findings raised on fewer than 3 calls are left off. Call recordings and names stay private, so the counts cannot be rechecked from this page.
          </p>
        </>
      ),
    },
  ]

  const faq = [
    {
      q: 'Why do insurance agency owners distrust appointment setters?',
      a: `Because they get pitched constantly and many were burned. On 25 recorded sales calls, ${n('pitched')} said lead and meeting companies pitch them all the time, ${n('doubted')} said outright they didn't believe it would work, and ${n('setters')} described setter meetings that didn't hold up.`,
    },
    {
      q: 'What do agency owners ask an appointment setter before signing?',
      a: `How the meeting actually gets made came up on ${of('how-meeting')} calls. After that, who is talking to their prospects, and whether they can speak to an agency like theirs.`,
    },
    {
      q: 'Do agency owners want a trial before paying for appointment setting?',
      a: `Close to half do. ${of('proof-first')} asked for proof before the full amount, a trial, a smaller first batch or a refund, and ${of('no-lock-in')} asked whether they would be locked into a contract.`,
    },
  ]

  const sources: AnswerPageProps['sources'] = [
    { label: 'Maxionlabs research: what insurance agency owners tried before (same 25 calls)', url: `${BASE}${TRIED_PATH}` },
    { label: 'Maxionlabs: the commercial insurance appointment glossary (what counts as a meeting)', url: `${BASE}/commercial-insurance-appointment-glossary` },
    { label: 'Maxionlabs: commercial insurance agency prospecting statistics', url: `${BASE}/statistics` },
  ]

  return {
    eyebrow: 'Research',
    h1: `Why agency owners distrust appointment setters: ${of('proof-first')} wanted proof before paying`,
    lede,
    sections,
    faq,
    sources,
    published: PUBLISHED,
    updated: UPDATED,
    authorRole: 'founder',
    path: PATH,
    toc: true,
  }
}

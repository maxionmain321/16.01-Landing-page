/**
 * Example -> packet map (MAX-738, Max 2026-12-13: rough anonymised specifics allowed). PRIVATE: call ids live here and
 * on MAX-738 only, never in rendered text. Each example below traces to exactly one of the 25 qualifying packets in
 * OPS _system/data/call-quality/insurance/packets/, and that packet is in the recount list for the example's finding.
 * Role, line and a rounded size band only; no names, cities, states, carriers or vendors; paraphrased, never quoted.
 *   referrals-1 -> 020
 *   paid-before-1 -> 047
 *   setters-1 -> 029
 *   not-warm-1 -> 031
 *   ads-agencies-1 -> 040
 *   proof-first-1 -> 023
 *   no-lock-in-1 -> 043
 *   how-meeting-1 -> 049
 *   peer-proof-1 -> 036
 *   shared-1 -> 034
 *   pitched-1 -> 035
 */
import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * "What insurance agency owners tried before" (MAX-738, Fable 5.2 decision on Max's delegation, 2026-12-13).
 *
 * Original data: 25 recorded sales calls with owners and senior producers at US independent agencies, October to December
 * 2026. Every count below was re-measured from the call packets on 2026-12-13 (OPS _system/data/call-quality/insurance/
 * packets/, the 25 with the prospect's own words); the before/after table and the call ids are on MAX-738 and never on
 * this page. A finding is listed only at 3 or more calls; 2-call findings (lists and data portals, referred deals closing
 * better) were dropped on the recount.
 *
 * Fable's rules for the page: denominator 25, never 52; "N of 25", no percentages; no verbatim quotes; no person, agency,
 * carrier, city or state; no Maxionlabs price. Counts that live on another page (referrals, what counts as a meeting) are
 * cited in one linked sentence at most. Like the AI shelf study, it is a research page: no search target, so it sits in
 * RESEARCH_PAGES, which feeds the sitemap, the footer, llms.txt and the Markdown copy.
 */

export const PUBLISHED = '2026-12-13'
export const UPDATED = '2026-12-13'
export const PATH = '/research/what-agency-owners-tried-before'
export const CALLS = 25

export const PAGE: SitePage = {
  path: PATH,
  title: 'What insurance agency owners tried before: 25 sales calls',
  description:
    'We counted what 25 insurance agency owners and senior producers said on recorded sales calls about leads, appointment setters and agencies they paid before.',
  kind: 'research',
  changeFrequency: 'monthly',
  updated: UPDATED,
}

/** Fable's methodology line, verbatim (MAX-738, 2026-12-13). */
export const METHODOLOGY =
  '25 recorded sales calls with owners, partners and senior producers at US independent insurance agencies (commercial lines and employee benefits), October to December 2026, anonymised. Everyone on these calls had replied to our cold outreach, so this is agencies looking for new business, not every agency. A finding is listed only if 3 or more calls raised it. Some recordings cut off early, so counts are a floor.'

/** Re-measured 2026-12-13. Call ids are on MAX-738 only. how-meeting 11 -> 12 on 2026-12-14 (Fable 5.2, MAX-738): packet 034 asks whether appointments are set by calling or emailing. */
export const FINDINGS = [
  { id: 'referrals', calls: 14 },
  { id: 'paid-before', calls: 14 },
  { id: 'setters', calls: 5 },
  { id: 'not-warm', calls: 4 },
  { id: 'ads-agencies', calls: 3 },
  { id: 'proof-first', calls: 12 },
  { id: 'no-lock-in', calls: 7 },
  { id: 'how-meeting', calls: 12 },
  { id: 'peer-proof', calls: 5 },
  { id: 'shared', calls: 3 },
  { id: 'pitched', calls: 5 },
] as const

type FindingId = (typeof FINDINGS)[number]['id']
const n = (id: FindingId) => FINDINGS.find((f) => f.id === id)!.calls
const of = (id: FindingId) => `${n(id)} of ${CALLS}`
const F = (id: FindingId) => ({ 'data-finding': id, 'data-calls': n(id) })

/**
 * One described example per finding (Max 2026-12-13). Examples only illustrate a finding that already meets the
 * 3-call rule; they add no finding and no count. Packet ids: the map at the top of this file.
 */
export const EXAMPLES: { id: string; finding: FindingId; text: string }[] = [
  { id: 'referrals-1', finding: 'referrals', text: 'A group health owner gets every small group client by referral. The ads he pays for only feed his other lines.' },
  { id: 'paid-before-1', finding: 'paid-before', text: 'A small agency owner, the only one there writing commercial, used to spend thousands a month on leads.' },
  { id: 'setters-1', finding: 'setters', text: 'A group health owner paid a marketing company for about six months. It set phone calls with strangers instead of sit-downs. Cases opened, none closed.' },
  { id: 'not-warm-1', finding: 'not-warm', text: 'A commercial P&C owner, under 10 people, got warm transfers through his aggregator. Most were businesses renewing that same day.' },
  { id: 'ads-agencies-1', finding: 'ads-agencies', text: 'A commercial producer tried an agency that uses AI to post on social every day. It helped a bit, nowhere near enough.' },
  { id: 'proof-first-1', finding: 'proof-first', text: 'A group health owner, under 10 people, kept asking for a smaller trial, or a free one, even after the offer was cut in half.' },
  { id: 'no-lock-in-1', finding: 'no-lock-in', text: 'A group health producer would not pay for three months up front. He took one month, with nothing renewing after it.' },
  { id: 'how-meeting-1', finding: 'how-meeting', text: 'A benefits owner, about forty years in health insurance, asked where our list of employers comes from before he asked the price.' },
  { id: 'peer-proof-1', finding: 'peer-proof', text: 'A senior leader at a commercial P&C agency said his biggest worry was not being able to call one of our agency clients first.' },
  { id: 'shared-1', finding: 'shared', text: 'A commercial principal who writes mostly workers comp said he would never buy shared leads, because then it is just a race to call first.' },
  { id: 'pitched-1', finding: 'pitched', text: 'A benefits managing partner, three decades in, said he gets pitched this stuff constantly and has watched marketing get worse the whole time.' },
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
  const lede = `${of('paid-before')} agency owners and senior producers I recorded on sales calls had already paid or tried an outside source for new business, and it didn't deliver. ${of('proof-first')} now want proof before they pay the full amount. If you're about to pay someone for meetings, how those ${n('paid-before')} got burned is your checklist.`

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'where-from',
      heading: 'Where do these numbers come from?',
      body: (
        <>
          <p>
            These numbers come from my own sales calls. I talk to independent insurance agencies every week, and between October and December
            2026 I recorded 25 calls with owners and senior producers, commercial lines and employee benefits both. I read every transcript and
            counted which calls raised what. Nobody is named here, no agency, no city.
          </p>
          <p>
            Everyone on these calls replied to a cold email first. So this is not every agency, it's the ones actively looking for more new business. Which is probably you if you're reading this.
          </p>
        </>
      ),
    },
    {
      id: 'before',
      heading: 'What were they doing for new business before?',
      body: (
        <>
          <p {...F('referrals')}>
            Referrals, mostly. {of('referrals')} said referrals or word of mouth bring in most of their new business. When referrals slow down, so does the
            agency (more on that in <a href="/why-insurance-agency-stopped-growing" className={LINK}>why an insurance agency stops growing</a>).
          </p>
          <Ex finding="referrals" />
          <p>
            Nobody complained about referrals. The problem is you can't turn them up when you want more. So owners go looking for something they can turn up, and that's where the stories below start.
          </p>
        </>
      ),
    },
    {
      id: 'paid-before',
      heading: 'How did paying for leads or meetings go?',
      body: (
        <>
          <p {...F('paid-before')}>
            Not well. {of('paid-before')} described paying for, or trying, an outside source of new business and getting little or nothing back. A lead vendor, an appointment setter, ads, a marketing agency. Some had tried more than one.
          </p>
          <Ex finding="paid-before" />
          <p>Three ways it went wrong came up on 3 or more calls each. Some calls told more than one of these stories.</p>
          <ol className="list-decimal pl-5 flex flex-col gap-3">
            <li {...F('setters')}>
              <strong>Appointment setters whose meetings didn't hold up ({of('setters')}).</strong> The meeting got set, but it wasn't a real meeting. The
              prospect didn't show, or didn't know why the agent was calling, or got a phone call instead of the sit-down the owner paid for.
              <Ex finding="setters" />
            </li>
            <li {...F('not-warm')}>
              <strong>Leads sold as warm or exclusive that weren't ({of('not-warm')}).</strong> The pitch was that the prospect expects your call. Then nobody picked up, or the same lead went to a pile of other agents, or the account renewed that same day so there was no time to quote it properly. One owner felt he was just buying X-dates with a promise attached.
              <Ex finding="not-warm" />
            </li>
            <li {...F('ads-agencies')}>
              <strong>Ads and marketing agencies ({of('ads-agencies')}).</strong> Paid ads that never converted, an agency posting on social that helped a little but nowhere near what they wanted, LinkedIn outreach that brought in three leads for a lot of money.
              <Ex finding="ads-agencies" />
            </li>
          </ol>
          <p>
            The pattern across all three, as I hear it: the agent carried all the risk. The vendor got paid whether the meeting was real or not, and the agent found out months later.
          </p>
        </>
      ),
    },
    {
      id: 'proof-first',
      heading: 'Why do they want proof before paying now?',
      body: (
        <>
          <p {...F('proof-first')}>
            Because they already paid for nothing once. {of('proof-first')} asked for some version of proof before the full amount. A trial month, a smaller first batch, money back if it doesn't deliver, or paying only when results show up. A few just said send me a couple first and if they're good I'll pay for more.
          </p>
          <Ex finding="proof-first" />
          <p {...F('no-lock-in')}>
            {of('no-lock-in')} asked straight up whether they'd be locked into a long contract. They all wanted to be able to walk.
          </p>
          <Ex finding="no-lock-in" />
          <p>Honestly I get it. If you've paid for nothing before, the only thing that changes your mind is seeing it work on your own calendar.</p>
        </>
      ),
    },
    {
      id: 'what-they-ask',
      heading: 'What do they ask a vendor now?',
      body: (
        <>
          <p>Burned owners ask much sharper questions. These came up again and again.</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li {...F('how-meeting')}>
              <strong>How do you actually get the meeting? ({of('how-meeting')})</strong> Who reaches out, by what channel, who calls, and why a busy business owner would agree to talk.
              <Ex finding="how-meeting" />
            </li>
            <li {...F('peer-proof')}>
              <strong>Who else like me have you done this for? ({of('peer-proof')})</strong> They wanted to hear from an agency like theirs, not a case study from another industry.
              <Ex finding="peer-proof" />
            </li>
            <li {...F('pitched')}>
              <strong>Why are you different from everyone else pitching me? ({of('pitched')})</strong> They said lead and marketing companies pitch them constantly, so a new one starts from zero trust.
              <Ex finding="pitched" />
              Why that trust is gone in the first place has its own page,{' '}
              <a href="/research/why-agency-owners-distrust-appointment-setters" className={LINK}>
                why agency owners distrust appointment setters
              </a>
              .
            </li>
            <li {...F('shared')}>
              <strong>Who else gets this lead? ({of('shared')})</strong> For them a shared lead is a dealbreaker, or it's exactly how they got burned before.
              <Ex finding="shared" />
            </li>
          </ul>
          <p>
            The other big one is what counts as a meeting at all: a minimum account size, and who has to be in the room. That has its own page,{' '}
            <a href="/commercial-insurance-appointment-glossary" className={LINK}>the commercial insurance appointment glossary</a>.
          </p>
        </>
      ),
    },
    {
      id: 'checklist',
      heading: 'What should you ask before you pay anyone for meetings?',
      body: (
        <>
          <p>Built straight from how those {n('paid-before')} got burned:</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Is this prospect mine only, or is it going to other agents too?</li>
            <li>Does the prospect know who I am and why we're meeting? What exactly were they told?</li>
            <li>What's the minimum account size, and how do you check it before the meeting is set, not after?</li>
            <li>Who has to be on the call for it to count? The owner, the CFO, someone who can sign?</li>
            <li>If a meeting doesn't happen or doesn't qualify, what do I get back, in writing?</li>
            <li>Can I start small and see a few real ones on my calendar first?</li>
          </ol>
          <p>If a vendor gets vague on any of these, that's usually your answer.</p>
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
            A count is the number of separate calls that raised the thing, not how strongly they said it. One call can sit in more than one finding. Findings raised on fewer than 3 calls are left off, even when they were interesting. Call recordings and names stay private, so the counts cannot be rechecked from this page.
          </p>
        </>
      ),
    },
  ]

  const faq = [
    {
      q: 'Are insurance appointment setting services worth it?',
      a: `Depends on what you get. ${of('paid-before')} agency owners and senior producers on my recorded calls had paid or tried an outside source before and said it didn't deliver, mostly because the meetings weren't real, the leads weren't warm or exclusive, or the ads didn't convert. ${of('proof-first')} want to start small and see it work first.`,
    },
    {
      q: 'What should I ask a lead vendor before I sign?',
      a: 'Whether the prospect is yours only, what the prospect was told, the minimum account size, who has to attend, what you get back when a meeting falls through, and whether you can start small. Those six come straight from how the agencies on my calls got burned.',
    },
    {
      q: 'How many insurance agencies have been burned by lead vendors?',
      a: `On 25 recorded sales calls, ${n('paid-before')} said an outside source they paid or tried didn't deliver. These were agencies that replied to cold outreach, so read it as agencies looking for new business, not every agency.`,
    },
  ]

  const sources: AnswerPageProps['sources'] = [
    { label: 'Maxionlabs: the commercial insurance appointment glossary (what counts as a meeting)', url: `${BASE}/commercial-insurance-appointment-glossary` },
    { label: 'Maxionlabs: why an insurance agency stops growing', url: `${BASE}/why-insurance-agency-stopped-growing` },
    { label: 'Maxionlabs research: the insurance agency AI shelf', url: `${BASE}/research/insurance-agency-ai-shelf` },
  ]

  return {
    eyebrow: 'Research',
    h1: `What agency owners tried before: ${of('paid-before')} had already paid for help that didn't deliver`,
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

/**
 * Call findings for the answer-page data boxes (MAX-738, Max lifted the page locks 2026-12-13; Fable 5.2's map of which
 * finding lives on which page). ONE source for every count the boxes print: a page never types a number, it names a
 * finding id and the box renders "N of 25" (or "N of 9" for the benefits cut) from this file.
 *
 * Every count was re-measured on 2026-12-13 from the prospect's own lines in the 25 qualifying packets
 * (OPS _system/data/call-quality/insurance/packets/: 001 002 009 010 012 013 019 020 021 022 023 028 029 030 031 034 035
 * 036 040 043 046 047 049 051 052). The before/after table with call ids is on MAX-738, never on a page. A finding ships
 * only at 3 or more calls. The 9 benefits calls are 001 010 012 020 023 029 035 043 049.
 *
 * Example -> packet map. PRIVATE: call ids live here and on MAX-738 only, never in rendered text. Each example traces to
 * one qualifying packet that is in its finding's recount list (a counter example traces to the call that said the
 * opposite). Role, line and a rounded size only; no names, agencies, cities, states, carriers or vendors; paraphrased.
 *   q4-busy-1 -> 040
 *   jan-1-1 -> 028
 *   months-before-1 -> 046
 *   months-before-counter-1 -> 047
 *   incumbent-1 -> 020
 *   referrals-1 -> 001
 *   one-seller-1 -> 023
 *   names-no-door-1 -> 036
 *   outbound-stopped-1 -> 030
 *   size-floor-1 -> 036
 *   headcount-proxy-1 -> 012
 *   decision-maker-1 -> 049
 *   why-talking-1 -> 031
 *   in-person-1 -> 029
 *   in-person-counter-1 -> 020
 *   roi-out-loud-1 -> 022
 *   money-personal-1 -> 034
 *   new-producers-1 -> 036
 *   too-many-1 -> 012
 *   benefits-size-floor-1 -> 043
 *   benefits-incumbent-1 -> 012
 */
import { CALLS, METHODOLOGY, PATH as RESEARCH_PATH } from '@/content/research/what-agency-owners-tried-before'

export { CALLS, METHODOLOGY, RESEARCH_PATH }
export const BENEFITS_CALLS = 9

/** Fable 5.2: the benefits cut swaps the first sentence of the methodology line, the rest stays verbatim. */
export const BENEFITS_METHODOLOGY = METHODOLOGY.replace(
  /^25 recorded sales calls[^.]*\./,
  '9 recorded sales calls with owners, partners and senior producers at US independent agencies selling employee benefits and group health, October to December 2026, anonymised.',
)

type Finding = { calls: number; of: 25 | 9; text: string }

/**
 * Re-measured 2026-12-13 (call ids on MAX-738). Dropped or lowered on the recount, so never printed: Q4 too busy 8 -> 6,
 * one person sells 8 -> 6, names but no door 5 -> 4, size floor stays 15, why the prospect is talking 7 -> 5, run the
 * ROI out loud 8 -> 6, new producers need a pipeline 4 -> 3, more meetings than they can work 6 -> 5. Benefits: open
 * enrollment pushes the start to January is skipped (Q4 bias, Fable).
 */
export const CALL_FINDINGS = {
  // /win-commercial-accounts-before-renewal and the Q4 section of /prospecting-when-incumbent-agent-finds-out
  'q4-busy': { calls: 6, of: 25, text: ', all recorded in Q4, said year-end renewals left no room for new business before January.' },
  'jan-1': { calls: 4, of: 25, text: 'named January 1 as their biggest renewal date.' },
  'months-before': { calls: 5, of: 25, text: 'said the real work starts 2 to 3 months before renewal, not days before.' },
  incumbent: { calls: 5, of: 25, text: "said the owner's tie to their current agent is what stops a switch." },
  // /why-insurance-agency-stopped-growing
  referrals: { calls: 14, of: 25, text: 'said referrals or word of mouth bring in most new business.' },
  'one-seller': { calls: 6, of: 25, text: 'said one person does all the selling, in whatever time service leaves.' },
  'names-no-door': { calls: 4, of: 25, text: 'had the names, and said getting in the door was the hard part.' },
  'outbound-stopped': { calls: 4, of: 25, text: 'said their own cold calling or emailing had dried up.' },
  // /commercial-insurance-appointment-glossary, what counts as a meeting
  'size-floor': { calls: 15, of: 25, text: 'named a minimum account size, in premium, employees or enrolled lives.' },
  'headcount-proxy': { calls: 3, of: 25, text: "said headcount or the type of business alone doesn't tell you what an account is worth." },
  'decision-maker': { calls: 6, of: 25, text: "said the decision maker has to be in the meeting, or it doesn't count." },
  'why-talking': { calls: 5, of: 25, text: 'wanted to know why the business owner is taking the meeting, not just a date on the calendar.' },
  'in-person': { calls: 6, of: 25, text: 'wanted to meet the business owner in person, within driving distance.' },
  // /cost-per-qualified-meeting-calculator
  'roi-out-loud': { calls: 6, of: 25, text: 'ran the math out loud: accounts closed, times what each pays in commission.' },
  'money-personal': { calls: 7, of: 25, text: 'said the money was tight, unplanned or coming out of their own pocket.' },
  // /new-commercial-producer-validation
  'new-producers': { calls: 3, of: 25, text: 'brought up newer producers with no book yet, who need meetings fed to them.' },
  // /owner-top-producer-add-outbound
  'too-many': { calls: 5, of: 25, text: 'worried about getting more meetings than they could work.' },
  // /employee-benefits-prospecting-switch-brokers (benefits calls only)
  'benefits-size-floor': { calls: 5, of: 9, text: 'named a minimum group size or participation level.' },
  'benefits-incumbent': { calls: 3, of: 9, text: 'said the tie to the current broker is what keeps a group from moving.' },
} as const satisfies Record<string, Finding>

export type CallFindingId = keyof typeof CALL_FINDINGS

/** "N of 25" / "N of 9", rendered from the constant above. */
export const callCount = (id: CallFindingId) => `${CALL_FINDINGS[id].calls} of ${CALL_FINDINGS[id].of}`

/**
 * One described example per finding (Max 2026-12-13: rough anonymised specifics allowed). Examples illustrate a finding
 * that already meets the 3-call rule; they add no finding and no count. A `counter` example is the call that said the
 * opposite, kept on the page on Fable's instruction.
 */
export const CALL_EXAMPLES: { id: string; finding: CallFindingId; text: string; counter?: true }[] = [
  { id: 'q4-busy-1', finding: 'q4-busy', text: 'A commercial producer had about 60 renewals to close out by December, so new quoting waited for January.' },
  { id: 'jan-1-1', finding: 'jan-1', text: 'A commercial P&C president with five producers called January 1 their biggest renewal date.' },
  { id: 'months-before-1', finding: 'months-before', text: 'A business development VP wants about two months on a mid-size account, longer on a big one.' },
  { id: 'months-before-counter-1', finding: 'months-before', counter: true, text: 'One small agency owner said the opposite: many of his prospects ask for quotes inside 30 days.' },
  { id: 'incumbent-1', finding: 'incumbent', text: "A benefits owner can't win a group whose broker is the business owner's relative, even when it wants to switch." },
  { id: 'referrals-1', finding: 'referrals', text: 'A group health agent, about 30 years in, gets most of his business by word of mouth.' },
  { id: 'one-seller-1', finding: 'one-seller', text: "A group health agency owner said it's just him, and it always has been." },
  { id: 'names-no-door-1', finding: 'names-no-door', text: 'A senior leader at an agency that writes trucking has public data on every trucker. Getting in front of them is the hard part.' },
  { id: 'outbound-stopped-1', finding: 'outbound-stopped', text: 'A small commercial agency mails letters off a workers comp list. Nobody has made the calls in months.' },
  { id: 'size-floor-1', finding: 'size-floor', text: 'A senior leader at a commercial agency only counts accounts paying fifty thousand or more in premium.' },
  { id: 'headcount-proxy-1', finding: 'headcount-proxy', text: 'A benefits partner said two 50-employee groups can be worth wildly different money, depending on what they buy.' },
  { id: 'decision-maker-1', finding: 'decision-maker', text: 'A benefits agency president wanted it in the agreement that the decision maker is on the meeting.' },
  { id: 'why-talking-1', finding: 'why-talking', text: "A commercial agency founder won't quote just so a business can price-check its agent. He wants owners ready to move." },
  { id: 'in-person-1', finding: 'in-person', text: 'A group benefits owner wants to sit down at the client office, within about 45 minutes, not on video.' },
  { id: 'in-person-counter-1', finding: 'in-person', counter: true, text: 'One benefits owner said the opposite: most of his business is done by phone and video now.' },
  { id: 'roi-out-loud-1', finding: 'roi-out-loud', text: 'A commercial VP said one closed account is about seven thousand in commission, so it works if the return comes quickly.' },
  { id: 'money-personal-1', finding: 'money-personal', text: 'A commercial principal who mostly writes workers comp said he would be paying for it himself.' },
  { id: 'new-producers-1', finding: 'new-producers', text: 'A senior leader at a commercial agency said growth had stalled and their newer agents need a pipeline filled.' },
  { id: 'too-many-1', finding: 'too-many', text: 'A benefits partner has no time for 100 half-hour meetings a month. Around 15 good ones is the right size.' },
  { id: 'benefits-size-floor-1', finding: 'benefits-size-floor', text: 'A group health producer works companies with about 5 to 50 enrolled lives, depending on participation.' },
  { id: 'benefits-incumbent-1', finding: 'benefits-incumbent', text: 'A benefits partner said a group can like his ideas, then hand them to its current broker months later.' },
]

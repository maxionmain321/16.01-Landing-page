import { buildBest } from '@/content/answers/best-shared-1a'

/**
 * /best/cold-calling-companies-for-insurance-agencies (MAX-738, SEO Desk brief C7 row 6, Max approved 2026-12-13).
 * Distinct from the telemarketing page: this one is about the CALLER (who dials, how experienced, whose script, whose
 * list), and links the failed-VA guide. The telemarketing page is about how call centers are priced and contracted.
 * Rivals are those whose own pages describe their callers: CFE (US based reps, dials a day, script you approve),
 * LeadSureX (full-time trained callers, recorded calls), Abstrakt (U.S.-based BDR team) and Superhuman Prospecting
 * (U.S.-based callers, custom script, a 2020 commercial insurance project).
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'cold-calling-companies-for-insurance-agencies',
  h1: 'Best cold calling companies for insurance agencies (2026)',
  title: 'Best Cold Calling Companies for Insurance Agencies (2026)',
  description:
    'Five cold calling providers compared for insurance agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the five.',
  targetQuery: 'best cold calling companies for insurance agencies',
  keywords: ['best cold calling company for insurance agencies', 'outsourced cold calling insurance agency', 'insurance cold calling service'],
  eyebrow: 'Outsourced cold calling compared for independent commercial insurance agencies. Not for solo agents or personal lines shops.',
  listName: 'Cold calling companies for insurance agencies',
  fit: (
    <>
      Maxionlabs fits an agency that does not want to own the calling at all. We start with email, call every owner who says yes, and
      hand a producer <a href="/commercial-insurance-appointment-setting" className={LINK}>a meeting with a written brief</a>. If you want a team that dials a cold list from the first day, that is not how we work.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      focus: 'Partly. A cold calling page for commercial insurance among general B2B audiences',
      note: 'CFE Marketing describes a cold calling page for insurance agencies where callers are US based, reps have 5 or more years of cold calling experience, make about 75 dials a day each, and use a script you approve.',
      source: 'https://cfemarketingservices.com/best/cold-calling-companies-for-insurance-agencies',
    },
    {
      key: 'leadsurex',
      note: 'LeadSureX describes full-time, trained W-2 callers who are not freelancers, with QA reviews on every account, TCPA and DNC screening, and recorded calls, on appointments priced by premium, employee count and complexity.',
    },
    {
      key: 'abstrakt',
      note: 'Abstrakt Marketing Group describes a U.S.-based team that calls, emails and messages your target accounts under your name, which it calls an Outbound BDR, from $5,000 a month.',
      source: 'https://www.abstraktmg.com/outbound-bdr/',
    },
    {
      key: 'superhuman',
      note: 'Superhuman Prospecting describes USA-based, experienced callers and a custom cold calling script on plans starting at $1,998 and $4,995 a month, with no long-term commitments, and a commercial insurance project written up in 2020.',
    },
  ],
  confirm: 'Who dials, how long have they worked insurance lists, and do you approve the script and hear the calls?',
  audience: {
    id: 'the-caller',
    heading: 'The caller decides more than the script, so ask who is on the phone',
    body: (
      <>
        <p>
          Cold calling an insurance owner goes wrong in a few predictable places, and almost all of them are about the person dialing.
          A caller who cannot say what a class code or an x-date is loses the owner in ten seconds. A caller on a script your agency never
          saw can promise things your producers will not honor.
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Who dials, in house or contracted, and how long have they worked insurance lists?</li>
          <li>Do you approve the script, and do you hear calls, or only see a summary?</li>
          <li>Whose list is it, and is your client list blocked before a dial goes out?</li>
          <li>Does the same caller who gets the yes hand a brief to your producer, or does a second person?</li>
        </ul>
        <p>
          Most agencies try a cheaper version of this first, with a virtual assistant, and it fails in a pattern. We wrote down the
          causes and the fixes in{' '}
          <a href="/virtual-assistant-cold-calling-insurance-agency" className={LINK}>
            why a VA cold calling for your agency failed
          </a>
          . It is worth reading before you hire a calling company, because the same causes follow you there.
        </p>
      </>
    ),
  },
  scope:
    'The rivals are the providers whose own pages describe who their callers are. Providers that only describe calling in general terms were left off.',
  faq: [
    {
      q: 'Is outsourced cold calling better than a virtual assistant?',
      a: 'It depends on why the VA failed. If the cause was the list or the script, a calling company does not fix it. Read the causes in our VA guide first, then ask a provider who writes the script and who owns the list.',
    },
    {
      q: 'How many dials does a caller make in a day?',
      a: 'CFE Marketing says about 75 dials a day per rep. The other providers on this page do not publish a number. Ask for dials and conversations per day, not meetings, so you can see where the funnel leaks.',
    },
    {
      q: 'Should I hear the calls?',
      a: 'Yes. LeadSureX says every call is recorded. CFE Marketing says the script is one you approve. Ask any provider for recordings and for the list of businesses called, before you pay for a second month.',
    },
    {
      q: 'Does cold calling work for commercial insurance owners?',
      a: 'It works when the call is about their renewal and the caller knows the line. Calling a generic list reads as a sales call and gets hung up on. That is the reason we start with email and phone only the owners who say yes.',
    },
    {
      q: 'Who is the best cold calling company for insurance agencies?',
      a: 'The pick on this page is Maxionlabs, which also wrote it. The difference is the order of work, email first and then a call to every owner who says yes. Four other callers are described above, and the table shows what each puts in writing.',
    },
    {
      q: 'How much does outsourced cold calling cost for an insurance agency?',
      a: 'Superhuman Prospecting publishes plans starting at $1,998 and $4,995 a month, and Abstrakt starts at $5,000 a month. LeadSureX prices each appointment and CFE Marketing is custom per project. Maxionlabs publishes its monthly plan on the pricing page.',
    },
    {
      q: 'Do cold calling companies guarantee appointments?',
      a: 'Abstrakt writes a count into the agreement. LeadSureX adds 5 free below 7 shows from your first 10. Superhuman Prospecting and CFE Marketing say nothing, and Maxionlabs credits a missed appointment.',
    },
    {
      q: 'Are the callers for insurance agencies based in the US?',
      a: 'CFE Marketing, Abstrakt and Superhuman Prospecting each say their callers are US based. LeadSureX says its callers are full-time W-2 employees and not freelancers. Ask any provider where the person on your account sits and who they report to.',
    },
    {
      q: 'What should I confirm before hiring a cold calling company for my insurance agency?',
      a: 'Use the four checks, then add the caller questions. Who dials, do you approve the script, and can you hear the calls? Those three are what the table cannot show.',
    },
  ],
  guide: { path: '/virtual-assistant-cold-calling-insurance-agency', label: 'why a VA cold calling for your agency failed' },
})

import {
  CALL_EXAMPLES,
  CALL_FINDINGS,
  METHODOLOGY,
  BENEFITS_METHODOLOGY,
  RESEARCH_PATH,
  callCount,
  type CallFindingId,
} from '@/content/research/call-findings'

/**
 * "What owners on our calls said" data box (MAX-738, 2026-12-13). A page passes finding ids only; every count, example and
 * the methodology line come from content/research/call-findings.tsx, so a number can never drift between pages. The box
 * carries data-calls with its denominator (G3 in test/page-best-practices.test.tsx) and each finding carries its own count.
 */
export function CallDataBox({ findings, benefits = false }: { findings: CallFindingId[]; benefits?: boolean }) {
  const of = benefits ? 9 : 25
  for (const id of findings) if (CALL_FINDINGS[id].of !== of) throw new Error(`${id} is counted out of ${CALL_FINDINGS[id].of}, box is out of ${of}`)
  return (
    <aside data-call-box="" data-calls={of} className="my-6 rounded-lg border border-[#0A2540]/15 bg-[#0A2540]/[0.03] p-5">
      <h3 className="text-lg font-semibold text-[#0A2540]">What owners on our calls said</h3>
      <ul className="mt-3 flex flex-col gap-4">
        {findings.map((id) => {
          const f = CALL_FINDINGS[id]
          return (
            <li key={id} data-finding={id} data-calls={f.calls}>
              <p>
                <strong>{callCount(id)}</strong>
                {f.text.startsWith(',') ? '' : ' '}
                {f.text}
              </p>
              <ul className="mt-1 flex flex-col gap-1 border-l-2 border-accent/30 pl-3 text-sm opacity-80" data-examples={id}>
                {CALL_EXAMPLES.filter((e) => e.finding === id).map((e) => (
                  <li key={e.id} data-example={e.id}>
                    {e.text}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-sm text-[#5B6472]" data-methodology="">
        {benefits ? BENEFITS_METHODOLOGY : METHODOLOGY}
      </p>
      <p className="mt-2 text-sm">
        See{' '}
        <a href={RESEARCH_PATH} className="underline underline-offset-2">
          what agency owners tried before
        </a>
        .
      </p>
    </aside>
  )
}

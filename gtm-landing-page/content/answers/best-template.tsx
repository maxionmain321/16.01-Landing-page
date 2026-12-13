/**
 * The template part shared by every /best/ page and the best-companies page (MAX-738, Max 2026-12-13): copy the structure of
 * the pages AI answers cite for these queries (CFE Marketing's /best/ pages, read 2026-12-13), keep our own facts.
 *
 *  1. a numbered provider list, one H3 per provider, #1 Maxionlabs, one sentence each, BEFORE the detailed table;
 *  2. a "What to confirm before choosing a provider" section of exactly five bullets, no rival recommended;
 *  3. two visible dates (Updated, Sources reviewed), set through AnswerPage's `sourcesReviewed` prop;
 *  4. the Compare providers and Keep reading blocks, which AnswerPage renders for every page in compare-links.ts.
 *
 * No new Maxionlabs price, rate, term or client figure can enter here: the Maxionlabs sentence only restates the checks and
 * terms already on the best-companies page row.
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export type ListItem = {
  name: string
  /** One sentence, 25 to 40 words. A rival sentence opens with "<Rival> describes". */
  text: string
  /** The rival page the sentence was read from. */
  source?: string
}

/** The Maxionlabs entry: restates the row of /best-appointment-setting-companies-commercial-insurance, adds no figure. */
export const MAXIONLABS_ITEM: ListItem = {
  name: 'Maxionlabs',
  text: 'Maxionlabs sells qualified appointments to commercial P&C and benefits agencies only, publishes its price, puts a four check meeting definition in writing, replaces a no-show, credits a missed appointment, and runs month to month.',
}

/** The numbered list, before the table. The Maxionlabs entry is always #1 and is disclosed as our pick. */
export function providerListSection(items: ListItem[], read: string, heading = 'Which providers are compared, and who is #1?') {
  const all = [MAXIONLABS_ITEM, ...items]
  return {
    id: 'providers',
    heading,
    body: (
      <>
        <p>
          Maxionlabs wrote this page, so it is listed first as our pick. Each other entry is one sentence from that provider&apos;s own
          page, read {read}. The detailed table follows.
        </p>
        <ol className="flex flex-col gap-5" data-testid="provider-list">
          {all.map((p, i) => (
            <li key={p.name}>
              <h3 className="text-lg font-semibold">
                {i + 1}. {p.name}
                {i === 0 ? ' (our pick)' : ''}
              </h3>
              <p className="mt-1">
                {i === 0 ? (
                  <>
                    {p.text}{' '}
                    <a href="/pricing" className={LINK}>
                      Our pricing page
                    </a>
                    .
                  </>
                ) : (
                  <>
                    <span data-rival={p.name} data-read={read}>
                      {p.text}
                    </span>{' '}
                    {p.source && (
                      <>
                        <a href={p.source} target="_blank" rel="nofollow noopener noreferrer" className={LINK}>
                          Source, read {read}
                        </a>
                        .
                      </>
                    )}
                  </>
                )}
              </p>
            </li>
          ))}
        </ol>
      </>
    ),
  }
}

/** Our four checks as buyer questions. The fifth bullet is set per page, from a question already on that page. */
export const FOUR_CHECKS: string[] = [
  'Does the provider work commercial insurance only, or is insurance one page among many industries?',
  'Is a price published, and what exactly does it cover?',
  'What counts as a qualified meeting, in writing, before you sign?',
  'What happens on a no-show: is it replaced, rebooked, or billed anyway?',
]

/** Exactly five bullets. `extra` is the page's own fifth question. */
export function confirmSection(extra: string, heading = 'What to confirm before choosing a provider', lead?: string, after?: React.ReactNode, id = 'confirm') {
  return {
    id,
    heading,
    body: (
      <>
        <p>{lead ?? 'Ask every provider on this page the same five things, Maxionlabs included, and get the answers in writing.'}</p>
        <ul className="list-disc pl-5 flex flex-col gap-2" data-testid="confirm-list">
          {[...FOUR_CHECKS, extra].map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {after}
      </>
    ),
  }
}

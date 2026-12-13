import { ComparisonTable } from '@/components/answer/AnswerPage'
import { PROVIDERS as BEST_COMPANIES, COLUMNS, type Check, type Provider } from '@/content/answers/best-appointment-setting-companies'

/**
 * Shared pieces of the "best X for Y" pages under /best/ (MAX-738, Max approved batch 1b and 1c 2026-12-13, brief C7).
 *
 * Every rival cell was read live on 2026-12-13 (curl with a browser user agent, this session) from the page named in the
 * page's own sources list. A fact not on a page we opened is "Not published", never a guess. Lead Orchard blocks curl, so its
 * cells are the 2026-12-13 browser read already on /best-appointment-setting-companies-commercial-insurance.
 *
 * The Maxionlabs row is the first row of /best-appointment-setting-companies-commercial-insurance, imported, so its cells are
 * word for word the same and no new Maxionlabs price, rate, term or client result can appear here.
 */

export type { Check, Provider }
export { COLUMNS }

export const READ = '2026-12-13'
export const PUBLISHED = '2026-12-13'
export const UPDATED = '2026-12-13'

/** Maxionlabs, exactly as on the best-companies page. */
export const MAXIONLABS: Provider = BEST_COMPANIES[0]

/** The sentence under every H1: disclosure, our pick, and the one reason, true against the providers listed on that page. */
export const DISCLOSURE =
  'Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs. It is the only provider on this list that publishes all four: commercial insurance focus only, a price, a written meeting definition and a no-show policy.'

/** Rival facts that do not change with the audience. Focus and the one-line "what" are set per page. */
type Common = Pick<Provider, 'price' | 'definition' | 'noShow' | 'guarantee' | 'contract' | 'url'>

export const COMMON: Record<string, Common> = {
  abstrakt: {
    price: 'From $5,000 a month (Outbound BDR), $6,500 with Inbound SDR and Brand Boost',
    definition: 'Yes, on its commercial insurance page',
    noShow: 'Not published',
    guarantee: 'Appointment number agreed in writing. Missed by year end, they keep working free until they hit it',
    contract: 'A 13-month, 7-month or 45-day term, set in your agreement',
    url: 'https://www.abstraktmg.com/',
  },
  cfe: {
    price: 'Not published, custom per project',
    definition: 'Yes. BANT, plus premium size, lines, renewal timing and decision authority',
    noShow: 'Yes. No-shows rebooked at no extra cost',
    guarantee: 'None published',
    contract: 'One month pilot, then month to month, 30 days notice',
    url: 'https://cfemarketingservices.com/',
  },
  leadsurex: {
    price: 'Not published, priced per appointment on premium, headcount and complexity',
    definition: 'Yes. Decision maker or influencer confirmed, renewal window verified',
    noShow: 'Yes. Under 7 of the first 10 show, 5 more free',
    guarantee: 'The show-rate offer above. Its terms page guarantees no appointment count',
    contract: 'Not published, set in a written engagement',
    url: 'https://www.leadsurex.com/',
  },
  leadorchard: {
    price: 'Not published. Both plans, by business size, say Request Quote',
    definition: 'Partly. Appointments with business owners and decision makers, supervisor call to verify, carrier and renewal date included',
    noShow: 'Partly. The guarantee replaces an appointment the prospect cancels and does not name a no-show',
    guarantee: 'Replaces a wrong class, a wrong territory or a cancellation. No window or cap published',
    contract: 'Homepage says no long term contract and no minimum order size. Terms say pricing is in a separate client agreement, billed in advance',
    url: 'https://leadorchard.com/',
  },
}

/** Table rows: Maxionlabs first and numbered 1, every rival cell wrapped with the day it was read. */
export function comparisonRows(providers: Provider[]) {
  return providers.map((p, i) => {
    const wrap = (node: React.ReactNode) => (i === 0 ? node : <span data-rival={p.name} data-read={READ}>{node}</span>)
    return {
      label: `${i + 1}. ${p.name}${i === 0 ? ' (our pick)' : ''}`,
      cells: [
        <>
          {wrap(p.focus)}
          <span className="block mt-1 text-xs">{p.what}</span>
        </>,
        wrap(p.price),
        wrap(p.definition),
        wrap(p.noShow),
        wrap(p.guarantee),
        wrap(p.contract),
      ],
    }
  })
}

export function ProviderTable({ providers, caption }: { providers: Provider[]; caption: string }) {
  return <ComparisonTable wide caption={caption} columns={COLUMNS} rows={comparisonRows(providers)} />
}

export function itemList(name: string, providers: Provider[]) {
  return {
    '@type': 'ItemList',
    name,
    itemListOrder: 'https://schema.org/ItemListDescending',
    numberOfItems: providers.length,
    itemListElement: providers.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })),
  }
}

export const LINK = 'text-accent hover:underline underline-offset-4'

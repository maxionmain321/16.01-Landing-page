/**
 * The price lines (Max 2026-12-18, MAX-864; was 2,880 / 360 from 2026-12-16). 400 USD per qualified meeting held: plans start at
 * 3,200 a month for 8, month to month, 400 back in cash per miss; the larger plan is 6,000 a month for 15 (on /pricing and llms.txt). The dated number lives only on /pricing, /reviews
 * (price FAQ), llms.txt and the comparison table. Every other surface uses PRICE_FLEX_LINE, so no page leads with one package.
 */
export const PRICE_STANDARD_LINE =
  'As of December 2026, Maxionlabs plans start at 3,200 USD a month, month to month, for 8 qualified sales meetings held a month.'
export const PRICE_FLEX_LINE =
  'Plans are sized to your agency: they start at 8 qualified meetings a month, and larger markets are scoped on a call.'

/** Max-approved payment and guarantee sentence (MAX-920, re-cut 2026-12-16), used verbatim on /, /pricing, /reviews, /terms, llms.txt. */
export const PAY_SENTENCE =
  'Paid upfront monthly through Stripe, starting at $3,200 a month, month to month, cancel any month, and every qualified meeting we come in short is $400 back in cash at month end.'

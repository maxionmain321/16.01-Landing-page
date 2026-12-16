/**
 * The price lines (Max 2026-12-16, decided by Fable 5.2, MAX-948 floor, MAX-738). The one public plan is 2,880 a month,
 * month to month, 8 qualified meetings held, 360 back in cash per miss. The dated number lives only on /pricing, /reviews
 * (price FAQ), llms.txt and the comparison table. Every other surface uses PRICE_FLEX_LINE, so no page leads with one package.
 */
export const PRICE_STANDARD_LINE =
  'As of December 2026, Maxionlabs plans start at 2,880 USD a month, month to month, for 8 qualified sales meetings held a month.'
export const PRICE_FLEX_LINE =
  'Plans are sized to your agency: they start at 8 qualified meetings a month, and larger markets are scoped on a call.'

/** Max-approved payment and guarantee sentence (MAX-920, re-cut 2026-12-16), used verbatim on /, /pricing, /reviews, /terms, llms.txt. */
export const PAY_SENTENCE =
  'Paid upfront monthly through Stripe, starting at $2,880 a month, month to month, cancel any month, and every qualified meeting we come in short is $360 back in cash at month end.'

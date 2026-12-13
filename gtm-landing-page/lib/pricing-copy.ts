/**
 * The two price lines (Max, 2026-11-21, MAX-738). The dated number lives only on /pricing, /reviews (price FAQ),
 * llms.txt and the comparison table. Every other surface uses PRICE_FLEX_LINE, so no page leads with one package.
 */
export const PRICE_STANDARD_LINE =
  "As of November 2026, Maxionlabs' standard plan is 4,725 USD a month, month to month, for 15 qualified appointments."
export const PRICE_FLEX_LINE =
  'Plans are sized to your agency: the standard is 15 qualified appointments a month, with smaller starting plans and plans built around fewer, larger accounts.'

/** MAX-920: Max's approved payment and guarantee sentence (picked 2026-12-13), used verbatim on /, /pricing, /reviews, /terms, llms.txt. */
export const PAY_SENTENCE =
  'Paid upfront monthly through Stripe, $4,725 a month, month to month, cancel any month, and every meeting we come in short is credited, with any credit we owe you paid back in cash if you cancel.'

import type { SitePage } from '@/lib/site-pages'

/**
 * /privacy and /terms (MAX-738 SEO adviser ask; DRAFT for Max's approval, nothing ships without his yes).
 * Every claim has a source:
 *  - Analytics: components/analytics/PostHogInit.tsx, lib/analytics.ts (PostHog EU cloud, persistence 'memory', random
 *    first-party id in sessionStorage + localStorage key maxionlabs.vid.v1, autocapture, heatmaps, DNT respected).
 *  - Booking: components/home/BookCall.tsx, lib/insurance-attribution.ts (Cal.com embed, first-landing localStorage key
 *    maxionlabs.landing.v1, referrer, path and utm params passed as booking metadata).
 *  - Company: content/profiles.ts (Madrid, Spain; no street address on file), footer (Stripe, mailto).
 *  - Opt-outs: OPS 00_foundation/default-apis.md (EmailBison unsubscribe and blacklist), retirement-log.md 2026-11-10.
 *  - Hosting: netlify.toml and @netlify/plugin-nextjs (Netlify, not Vercel).
 *  - Payment and guarantee: deliberately NOT stated (MAX-920 pending). No prices anywhere on these pages.
 */
export const LEGAL_UPDATED = '2026-12-13'
export const LEGAL_UPDATED_LABEL = 'December 13, 2026'
export const CONTACT_EMAIL = 'maksym@maxionlabs.com'

export const PRIVACY_PAGE: SitePage = {
  path: '/privacy',
  title: 'Privacy policy | Maxionlabs',
  description: 'What Maxionlabs collects on this site and in B2B cold email, why, who it is shared with, and how to opt out or ask for your data.',
  kind: 'about',
  changeFrequency: 'monthly',
  updated: LEGAL_UPDATED,
}

export const TERMS_PAGE: SitePage = {
  path: '/terms',
  title: 'Terms of use | Maxionlabs',
  description: 'Terms for using maxionlabs.com, and where the terms of an engagement with Maxionlabs are set.',
  kind: 'about',
  changeFrequency: 'monthly',
  updated: LEGAL_UPDATED,
}

export type LegalSection = { id: string; heading: string; paragraphs: string[]; placeholder?: boolean }

export const PRIVACY_H1 = 'Privacy policy'
export const PRIVACY_LEDE =
  'Maxionlabs is run by Max Pidvalnyi from Madrid, Spain. This page says what we collect on this website, what we hold about the business owners we email, and how to opt out or ask us to delete your data.'

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'who',
    heading: 'Who is responsible',
    paragraphs: [
      `Maxionlabs, based in Madrid, Spain, is the controller of the data described here. Registered entity name and address: [Max to confirm, see the placeholders list]. Contact for anything on this page: ${CONTACT_EMAIL}.`,
    ],
    placeholder: true,
  },
  {
    id: 'site-visits',
    heading: 'Visiting this website',
    paragraphs: [
      'We use PostHog, hosted in its EU cloud, to count visits. It sets no cookies. When you load a page, your browser stores a random identifier of our own making in its session storage and local storage, so one visit reads as one visitor across pages. That identifier is not your name or email.',
      'PostHog records the pages you view, when you leave a page, clicks on links and buttons, and where on a page visitors click (heatmaps). It also records when you arrive from an AI assistant such as ChatGPT or Perplexity, and when you click a booking button. It respects your browser Do Not Track setting. It does not run on local or preview copies of the site.',
      'The site is hosted on Netlify, which processes your IP address and request details to serve the pages.',
    ],
  },
  {
    id: 'booking',
    heading: 'Booking a call',
    paragraphs: [
      'The booking form is a Cal.com embed. What you type into it (such as your name, email and how you heard about us) goes to Cal.com and to us, and we use it to run the call and follow up on it.',
      'To see which channel led to a booking, the first time you land on the site your browser stores the referring site, the page you landed on and any utm tags in the address (local storage key maxionlabs.landing.v1). When you book, those values and the random visitor identifier above are attached to the booking. You can clear them by clearing your browser storage for maxionlabs.com.',
      'If you email us, we keep the email and our replies.',
    ],
  },
  {
    id: 'cold-email',
    heading: 'Business owners we email',
    paragraphs: [
      'We send B2B cold email, for ourselves and for clients, to owners and decision makers at businesses. The data we use is business contact information: name, work email, role, company and company website. We source it from public business sources such as company websites, business directories and professional profiles, and from data and email verification providers.',
      'Our lawful basis is legitimate interest (Article 6(1)(f) GDPR): contacting a business about a service relevant to its trade. We keep the email relevant to the recipient, identify who we are, and make opting out easy.',
      'To opt out, reply to any of our emails with "unsubscribe" or "stop", click the unsubscribe link in the email, or write to ' + CONTACT_EMAIL + '. We then block that address in our sending platform (EmailBison) so it is not emailed again. If you ask us to delete your record, we delete it and keep only the address needed to make sure you are not contacted.',
    ],
  },
  {
    id: 'sharing',
    heading: 'Who we share data with',
    paragraphs: [
      'Providers that process data for us: PostHog (site analytics), Cal.com (booking), Netlify (hosting), Stripe (payments, for clients), EmailBison (sending email) and email verification and data providers. We do not sell personal data.',
      'Some of these providers are outside the European Economic Area. Where that applies, transfers rest on the transfer mechanism the provider offers, such as standard contractual clauses. [Max to confirm the list of providers before publishing.]',
    ],
    placeholder: true,
  },
  {
    id: 'retention',
    heading: 'How long we keep data',
    paragraphs: [
      'Retention periods: [Max to choose, see the placeholders list]. Until then: we keep a person in our sending records only as long as needed to run outreach and to honour an opt-out.',
    ],
    placeholder: true,
  },
  {
    id: 'rights',
    heading: 'Your rights',
    paragraphs: [
      `Under GDPR you can ask us for access to your data, correction, deletion, restriction, a portable copy, and you can object to our use of it, including for outreach. Write to ${CONTACT_EMAIL} and we will answer. You can also complain to the Spanish data protection authority, the Agencia Espanola de Proteccion de Datos (aepd.es).`,
    ],
  },
  {
    id: 'changes',
    heading: 'Changes',
    paragraphs: [`We update this page when our practice changes. The date at the top is the last update.`],
  },
]

export const TERMS_H1 = 'Terms of use'
export const TERMS_LEDE =
  'These terms cover your use of maxionlabs.com. Working with Maxionlabs is governed by the agreement you sign, not by this page.'

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'site',
    heading: 'Using this website',
    paragraphs: [
      'You may read this site and use its calculators for your own business purposes. Do not copy it in bulk, scrape it in a way that burdens the site, or try to break or bypass it.',
    ],
  },
  {
    id: 'content',
    heading: 'Content is general information',
    paragraphs: [
      'The pages, guides, figures and calculators here are general information, not legal, tax, insurance or financial advice. We work to keep them accurate and dated, but they can be out of date or wrong, and calculator results depend on the numbers you enter. Check anything that matters before you rely on it.',
      'Results shown on the site are results we have recorded for named or anonymised clients. They are not a promise of your results.',
    ],
  },
  {
    id: 'engagements',
    heading: 'Engagements',
    paragraphs: [
      'The terms of an engagement with Maxionlabs, including scope, what counts as a qualified meeting and how it is measured, are set in each client\'s signed agreement. Nothing on this website creates an engagement or a commitment until an agreement is signed.',
    ],
  },
  {
    id: 'payment',
    heading: 'Payment and guarantee: [MAX-920, Max to choose]',
    paragraphs: [
      'Payment and guarantee terms: [MAX-920, Max to choose the approved sentence]. Until then this page states none; they are set in each client\'s signed agreement.',
    ],
    placeholder: true,
  },
  {
    id: 'ip',
    heading: 'Ownership',
    paragraphs: ['The text, design and data on this site belong to Maxionlabs, except where a page credits a third party. You may quote short extracts with a link back to the page.'],
  },
  {
    id: 'links',
    heading: 'Links and third parties',
    paragraphs: [
      'This site links to third-party sites (review profiles, LinkedIn, X) and embeds the Cal.com booking form. We do not control them and are not responsible for their content or their handling of your data.',
    ],
  },
  {
    id: 'liability',
    heading: 'Liability for the site',
    paragraphs: [
      'The site is provided as is. To the extent the law allows, Maxionlabs is not liable for losses from using or relying on this website or its content. This does not limit liability that cannot be limited by law.',
    ],
  },
  {
    id: 'law',
    heading: 'Governing law',
    paragraphs: [
      'Governing law and courts: [Max to choose, see the placeholders list]. The registering entity is not yet stated on this site.',
    ],
    placeholder: true,
  },
  {
    id: 'contact',
    heading: 'Contact',
    paragraphs: [`Questions about these terms: ${CONTACT_EMAIL}.`],
  },
]

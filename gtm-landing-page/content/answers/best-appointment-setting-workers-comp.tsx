import { buildBest } from '@/content/answers/best-shared-1a'

/**
 * /best/appointment-setting-companies-for-workers-comp-agencies (MAX-738, SEO Desk brief C7 row 4, Max approved
 * 2026-12-13). Rivals are the providers whose own pages name workers comp: CFE Marketing (a workers comp page, updated
 * 2026-12-09 per its page), LeadSureX (workers comp and commercial lines renewals), InsureLeads (workers comp among its
 * commercial lead lines) and Abstrakt (workers comp audit and claims in its buyer list). Audience section: renewal
 * windows and payroll audits, written from /workers-comp-appointment-setting without repeating its paragraphs.
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'appointment-setting-companies-for-workers-comp-agencies',
  h1: 'Best appointment setting companies for workers comp agencies (2026)',
  title: 'Best Appointment Setting Companies for Workers Comp Agencies',
  description:
    'Five providers compared for workers comp agencies, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the five.',
  targetQuery: 'best appointment setting companies for workers comp agencies',
  keywords: ['best appointment setting for workers comp agencies', 'workers comp appointment setting', 'workers compensation insurance lead generation'],
  eyebrow: 'Appointment setting compared for workers comp agencies and commercial P&C brokers. Not for solo agents or personal lines shops.',
  listName: 'Appointment setting companies for workers comp agencies',
  fit: (
    <>
      Maxionlabs fits a commercial agency that writes workers comp and wants owner meetings with the date and payroll in the brief. It
      is a monthly plan, not a per-appointment price, so it suits an <a href="/hire-producer-or-book-meetings" className={LINK}>agency with producers to hold every meeting</a>. It does not sell workers comp appointments one at a time.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      focus: 'Partly. A page for workers comp agencies and a commercial insurance page, among other B2B audiences',
      note: 'CFE Marketing describes a page for workers comp agencies, updated December 9, 2026 per the page, covering cold calling and cold email with BANT qualification and a one month pilot.',
      source: 'https://cfemarketingservices.com/best/appointment-setting-companies-for-workers-compensation-insurance-agencies',
    },
    {
      key: 'leadsurex',
      focus: 'Yes. Commercial lines only, with workers comp renewals named on its homepage',
      note: 'LeadSureX describes appointments with decision makers at businesses nearing their workers comp and commercial lines renewals, priced on premium, employee count and complexity, with every call recorded.',
    },
    {
      key: 'insureleads',
      focus: 'No. A small-business P&C lead program that lists workers comp, among consumer and Medicare lines',
      note: 'InsureLeads describes commercial leads for small businesses shopping general liability, BOP, workers comp and commercial property, sold to one agent, plus preset appointments and setter seats from $2,500 a month.',
      source: 'https://www.getinsureleads.com/commercial-insurance-leads',
    },
    {
      key: 'abstrakt',
      note: 'Abstrakt Marketing Group describes a commercial insurance page that puts workers comp claims under the HR director and names a workers comp audit surprise as a reason a business questions its agent.',
      source: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
    },
  ],
  confirm: 'Does the meeting definition include the renewal window, and does the date come from a list or from the owner?',
  audience: {
    id: 'renewal-windows',
    heading: 'Workers comp is bought on a date, and sold on an audit',
    body: (
      <>
        <p>
          A workers comp buyer shops once a year, so the useful question for any provider is how it finds the date. A renewal on a list
          is a guess. A date an owner says on the phone is a fact. Ask each provider whether the <a href="/commercial-insurance-appointment-setting" className={LINK}>meeting definition</a> includes the
          renewal window and where the date comes from.
        </p>
        <p>
          Payroll is the second input. Premium follows payroll times class code, so an agency with an appetite for certain classes
          wants meetings for those classes only. A vendor that cannot filter by class sends you meetings you will not write.
        </p>
        <p>
          There is also a reputation risk that general agencies skip. Cold email that goes out from your own domain can pull your
          renewal notices into spam. Ask any provider to send from domains that are not yours. We cover the timing windows, the
          domain rule and the qualified checklist on the{' '}
          <a href="/workers-comp-appointment-setting" className={LINK}>
            workers comp appointment setting guide
          </a>
          .
        </p>
      </>
    ),
  },
  scope:
    'Only providers whose own pages name workers comp are listed. Each rival focus cell says how far that goes, because a mention is not the same as a specialty.',
  faq: [
    {
      q: 'When should workers comp outreach start?',
      a: 'Before the renewal quote lands, and most of the value is in the weeks just before. Our guide gives a window table and says plainly it is an estimate with no study behind it. Ask a provider what window it targets and how it knows the date.',
    },
    {
      q: 'Can a provider filter by class code?',
      a: 'Ask. We did not find a class code filter described on the pages we read. Some providers say they build lists to your counties and appetite, and that is worth getting in writing, class by class.',
    },
    {
      q: 'What happens if a workers comp meeting is a no-show?',
      a: 'Ask what is replaced and what is only rebooked. Maxionlabs does not count a no-show and replaces it, CFE Marketing rebooks for nothing extra, and LeadSureX adds 5 free below 7 shows from the first 10. Abstrakt has no published policy.',
    },
    {
      q: 'Is buying workers comp leads the same as buying meetings?',
      a: 'No. InsureLeads sells leads and appointments by line, and a lead is a name for your producer to call. A meeting is a conversation with the owner already held. See the table for which providers sell which.',
    },
    {
      q: 'Who is the best appointment setting company for workers comp agencies?',
      a: 'Maxionlabs is #1 as our pick, and we wrote the page. The offer is a monthly plan with four checks in writing, not a per-appointment price. CFE Marketing, LeadSureX, InsureLeads and Abstrakt are summarized above and compared in the table.',
    },
    {
      q: 'How much does appointment setting for a workers comp agency cost?',
      a: 'LeadSureX prices each appointment on premium, employee count and complexity, with no list price. Abstrakt starts at $5,000 a month and InsureLeads sells a setter seat from $2,500 a month. CFE Marketing is custom. Maxionlabs publishes its monthly plan on the pricing page.',
    },
    {
      q: 'Do workers comp appointment setters guarantee meetings?',
      a: 'Rarely. LeadSureX says its terms page guarantees no appointment count and offers 5 more free when fewer than 7 of your first 10 show. InsureLeads promises no count on a seat. Abstrakt agrees a number in writing, and Maxionlabs credits a missed appointment.',
    },
    {
      q: 'What should a workers comp agency confirm before hiring a provider?',
      a: 'Our four checks come first, commercial insurance only, price, meeting definition and no-show policy. A workers comp agency should then ask where the renewal date in the meeting definition comes from, a list or the owner.',
    },
    {
      q: 'Can appointment setting work for a workers comp agency with one producer?',
      a: 'Yes, if the agency has producers to hold every meeting. Our plan is monthly and not per appointment, and it is not for solo agents or personal lines shops. A one-producer agency should weigh that against the table.',
    },
  ],
  guide: { path: '/workers-comp-appointment-setting', label: 'workers comp appointment setting without burning your agency name' },
})

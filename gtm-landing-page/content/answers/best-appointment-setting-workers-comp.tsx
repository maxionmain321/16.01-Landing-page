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
      is a monthly plan, not a per-appointment price, so it suits an agency with producers to hold every meeting. If you want to buy
      workers comp appointments one at a time, LeadSureX describes that model below.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      focus: 'Partly. A page for workers comp agencies and a commercial insurance page, among other B2B audiences',
      note: 'Has a page for workers comp agencies, updated December 9, 2026 per the page. Describes cold calling and cold email with BANT qualification and a one month pilot.',
      source: 'https://cfemarketingservices.com/best/appointment-setting-companies-for-workers-compensation-insurance-agencies',
    },
    {
      key: 'leadsurex',
      focus: 'Yes. Commercial lines only, with workers comp renewals named on its homepage',
      note: 'Says it sets appointments with decision makers at businesses nearing their workers comp and commercial lines renewals. Appointments are priced on premium, employee count and complexity, and each call is recorded.',
    },
    {
      key: 'insureleads',
      focus: 'No. A small-business P&C lead program that lists workers comp, among consumer and Medicare lines',
      note: 'Sells commercial leads for small businesses shopping general liability, BOP, workers comp and commercial property, sold to one agent, plus preset appointments and setter seats.',
      source: 'https://www.getinsureleads.com/commercial-insurance-leads',
    },
    {
      key: 'abstrakt',
      note: 'Its commercial insurance page puts workers comp claims under the HR director and names a workers comp audit surprise as a reason a business questions its agent.',
      source: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
    },
  ],
  audience: {
    id: 'renewal-windows',
    heading: 'Workers comp is bought on a date, and sold on an audit',
    body: (
      <>
        <p>
          A workers comp buyer shops once a year, so the useful question for any provider is how it finds the date. A renewal on a list
          is a guess. A date an owner says on the phone is a fact. Ask each provider whether the meeting definition includes the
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
      a: 'At Maxionlabs a no-show does not count and is replaced. CFE Marketing rebooks no-shows at no extra cost. LeadSureX adds 5 free appointments if fewer than 7 of your first 10 show. Abstrakt does not publish a policy.',
    },
    {
      q: 'Is buying workers comp leads the same as buying meetings?',
      a: 'No. InsureLeads sells leads and appointments by line, and a lead is a name for your producer to call. A meeting is a conversation with the owner already held. See the table for which providers sell which.',
    },
  ],
  guide: { path: '/workers-comp-appointment-setting', label: 'workers comp appointment setting without burning your agency name' },
})

import { buildBest } from '@/content/answers/best-shared-1a'

/**
 * /best/appointment-setting-companies-for-employee-benefits-brokers (MAX-738, SEO Desk brief C7 row 3, Max approved
 * 2026-12-13). Honest limit: of the providers read on 2026-12-13 only CFE Marketing publishes a benefits-broker page.
 * LeadSureX names group health on its pages, Abstrakt names employee benefits once, and InsureLeads sells group health
 * leads as one price row. The focus cells say exactly that. The audience section is group size and renewal timing,
 * written from /employee-benefits-prospecting-switch-brokers.
 */

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'appointment-setting-companies-for-employee-benefits-brokers',
  h1: 'Best appointment setting companies for employee benefits brokers (2026)',
  title: 'Best Appointment Setting Companies for Employee Benefits Brokers',
  description:
    'Five providers compared for employee benefits brokers, each read from its own site on 2026-12-13. Written by Maxionlabs, one of the five.',
  targetQuery: 'best appointment setting companies for employee benefits brokers',
  keywords: ['best appointment setting for employee benefits brokers', 'employee benefits broker appointment setting', 'benefits broker lead generation'],
  eyebrow: 'Appointment setting compared for employee benefits brokers and agencies. Not for solo agents or personal lines shops.',
  listName: 'Appointment setting companies for employee benefits brokers',
  fit: (
    <>
      Maxionlabs fits a benefits broker with two or more producers who wants meetings with owners and HR leaders at groups above a
      lives floor, with renewal timing asked on the call. It serves commercial P&amp;C and benefits agencies only. Of the rivals, only CFE
      Marketing has a page written for benefits brokers, so for the others the group health claim is thinner than the table makes it look.
    </>
  ),
  rivals: [
    {
      key: 'cfe',
      focus: 'Yes, on a page for employee benefits brokers. Elsewhere on the site, a general B2B audience list',
      source: 'https://cfemarketingservices.com/best/appointment-setting-companies-for-employee-benefits-brokers',
      note: 'Has a page for employee benefits brokers. It names business owners, CFOs and HR leaders as the people it calls, with renewal timing asked during qualification and BANT as the test.',
    },
    {
      key: 'leadsurex',
      focus: 'Yes for commercial lines. Its pages name workers comp and group health',
      source: 'https://www.leadsurex.com/success',
      note: 'Names group health with workers comp on its agency page, and a success page describes outbound prospecting for group health and hospitality package accounts.',
    },
    {
      key: 'abstrakt',
      focus: 'Partly. Its commercial insurance page names employee benefits once, as something an HR director controls',
      note: 'Has a commercial insurance page that lists the HR director among the buyers it targets. It does not have a page for benefits brokers.',
    },
    {
      key: 'insureleads',
      focus: 'No. Group health insurance leads are one row on its price list, next to Medicare, life and auto',
      note: 'Sells leads by line, including group health on its health row, plus preset appointments and setter seats. It is not a benefits specialist.',
    },
  ],
  audience: {
    id: 'group-size',
    heading: 'What a benefits broker needs from outbound that a P&C agency does not',
    body: (
      <>
        <p>
          The unit of a benefits meeting is a group, so the first filter is size, not premium. A group of 12 and a group of 90 are
          different accounts for different producers, and a meeting with the wrong one costs a producer an hour.
        </p>
        <p>
          The second filter is the plan renewal date, and the person who knows it is the owner or the HR lead. A date on a list is a
          guess until someone says it out loud, which is why a provider that asks for the date on the call is worth more than one that
          buys it in a file. The public record is also thin for small groups. The{' '}
          <a href="/employee-benefits-prospecting-switch-brokers" className={LINK}>
            benefits prospecting guide
          </a>{' '}
          shows which signals you can see and which only a reply gives you.
        </p>
        <p>
          So the questions for any vendor are three. What group size does it call into, who on the group does it speak to, and does the
          meeting definition include the plan renewal. In the table, CFE Marketing says renewal timing is asked during qualification and
          LeadSureX says it verifies the renewal window.
        </p>
      </>
    ),
  },
  scope:
    'Only the providers whose own pages name group health or employee benefits are listed. A provider with no benefits mention on any page we read was left off.',
  faq: [
    {
      q: 'Which providers publish a page for employee benefits brokers?',
      a: 'Among the ones we read on 2026-12-13, CFE Marketing has a page for employee benefits brokers. LeadSureX names group health, Abstrakt mentions employee benefits once, and InsureLeads sells group health leads as a price row.',
    },
    {
      q: 'What group size should the meetings be for?',
      a: 'That is your floor, not the vendor. Set the minimum enrolled lives you will take a meeting for and put it in writing. A qualified meeting at Maxionlabs is above your floor, with a need inside 3 months and the decision maker in the room.',
    },
    {
      q: 'Is renewal timing something a vendor can know?',
      a: 'Only the group knows its plan renewal date. A vendor can estimate from filings, but a date is confirmed when an owner or HR lead says it. Ask whether the vendor confirms it on the call.',
    },
    {
      q: 'Do I need a separate vendor for benefits and for P&C?',
      a: 'Not if the provider writes the target list from your appetite for both. Check that the meeting definition names the group size floor for benefits and the premium floor for P&C, so one calendar does not mix them.',
    },
  ],
  guide: { path: '/employee-benefits-prospecting-switch-brokers', label: 'employee benefits prospecting for groups ready to switch brokers' },
})

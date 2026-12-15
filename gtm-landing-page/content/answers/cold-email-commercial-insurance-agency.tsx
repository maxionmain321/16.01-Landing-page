import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'

/**
 * Answer page for "how does cold email work for commercial insurance agencies" (AI-check zero-citation question
 * 2026-12-05: 0 of 7 answers cited us; verdeoutreach.com, static.aviva.io, ftc.gov and rdmarketing.co.uk cited in 3 or
 * fewer of 7 each). Google autocomplete for "cold email commercial insurance", "cold email for insurance agency" and
 * "cold email insurance agency" returned nothing on 2026-12-05, so it sits in PAGES_WITHOUT_EVIDENCE.
 *
 * Facts, each opened 2026-12-05:
 *  - CAN-SPAM: ftc.gov CAN-SPAM Act compliance guide for business (no B2B exception, the requirements, opt-out within 10
 *    business days and working 30 days after sending, postal address, both the promoted company and the sender liable,
 *    up to $53,088 per email).
 *  - Google: support.google.com/a/answer/81126 (SPF or DKIM for all senders, spam rate below 0.3% and below 0.10% to aim
 *    for, start low and increase slowly, no bursts, volume tracked per domain and IP, DMARC and one-click unsubscribe over
 *    5,000 a day to Gmail). Workspace sending limits page (2,000 messages a day per paid user).
 *  - Per-inbox volume (15 to 20 a day per Google inbox, 5 per Microsoft inbox) is OUR RULE, RECORDED in OPS
 *    knowledge_base/methodology/deliverability-playbook.md § C2, labelled on the page as ours.
 *  - Proof: the EU tender procurement software row of funnel-tracker.md, QUOTABLE, anonymised, quoted as worded. Not
 *    insurance, and the page says so. No rate derived (the two figures cover different windows).
 *  - No offer numbers and no price.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-19'

export const PAGE: SitePage = {
  path: '/cold-email-commercial-insurance-agency',
  title: 'Cold email for a commercial insurance agency: how it works',
  description:
    'How cold email works for a commercial insurance agency, step by step: the list, separate domains, warmup, volume, the email, the reply, and CAN-SPAM.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'cold email commercial insurance agency',
}

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

const LINK = 'underline underline-offset-2'

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'How does cold email work for a commercial insurance agency?',
  lede:
    "Cold email for a commercial insurance agency runs in 6 steps: a list of owners who fit your appetite with a renewal coming, separate sending domains so your own domain is never at risk, a few weeks of warmup, a low daily count per inbox, short emails with one question, and a person who turns each yes into a meeting a producer holds. The US law is CAN-SPAM, which covers business email too, and every opt-out must be honored within 10 business days. Solo agent or personal lines shop, this page isn't for you.",
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'steps',
      heading: 'The six steps at a glance',
      body: (
        <>
          <Idea>Most of the work happens before the first email goes out.</Idea>
          <ComparisonTable
            caption="How we run it for an agency. Sources for the Google and FTC rules are at the bottom of the page."
            columns={['What happens', 'What goes wrong if you skip it']}
            rows={[
              {
                label: '1. The list',
                cells: [
                  'Owners of businesses in your counties and classes, sized for your premium floor, with a renewal date or a reason to talk now.',
                  'Your producers sit with accounts too small to write or businesses you cannot place.',
                ],
              },
              {
                label: '2. Separate domains',
                cells: ['New domains and inboxes that look like yours but are not your main one.', 'One bad week hurts the domain your clients email every day.'],
              },
              {
                label: '3. Warmup',
                cells: ['New inboxes send a little and build up over weeks.', 'A brand new inbox sending in bulk lands in spam.'],
              },
              {
                label: '4. Low volume per inbox',
                cells: ['A small daily count per inbox. Send more by adding inboxes.', 'Spam complaints climb and the domain burns.'],
              },
              {
                label: '5. Short emails',
                cells: ['A few lines, one reason it is about them, one question.', 'Nobody replies to a brochure.'],
              },
              {
                label: '6. Reply to held meeting',
                cells: ['A person answers fast, checks the account, puts it on a producer calendar and confirms it.', 'A "sure, send me something" dies in the inbox.'],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'list',
      heading: 'Start with the list, owners who fit your appetite with a renewal coming',
      body: (
        <>
          <p>
            The list decides more than the copy does. Pick the classes your carriers write, the counties your producers cover,
            and a size that clears your premium floor. Then email the owner, the person who signs.
          </p>
          <p>
            Renewal timing is the best reason to email. Treat a renewal date on a list as a guess and ask the owner. Two or
            three months out is the sweet spot. Take out your own book and anything you are already quoting before anything
            sends. What happens when the incumbent agent hears is on{' '}
            <a href="/prospecting-when-incumbent-agent-finds-out" className={LINK}>
              the incumbent agent page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'domains',
      heading: "Send from separate domains, never your agency's own",
      body: (
        <>
          <p>
            Separate sending domains protect the one your clients, carriers and staff use every day. Google says Gmail tracks
            volume, feedback and limits per domain and IP address. So if a cold domain gets flagged, it is that domain that
            pays, and your main one keeps landing.
          </p>
          <p>
            Google requires SPF or DKIM on every sending domain. Above 5,000 messages a day to Gmail it also wants DMARC and a
            one-click unsubscribe.
          </p>
        </>
      ),
    },
    {
      id: 'warmup-volume',
      heading: 'Warm the inboxes, then keep the volume low',
      body: (
        <>
          <p>
            Warmup is a few weeks of light sending before any cold email goes out. Google says to start low, increase slowly,
            and send at a steady rate instead of in bursts.
          </p>
          <p>
            Volume per inbox is where most agencies get burned. Google lets a paid Workspace user send up to 2,000 messages a
            day, which is a limit for normal mail and nowhere near a safe cold number. Our own rule, from running inboxes for
            clients, is 15 to 20 cold emails a day per Google inbox after warmup and 5 a day per Microsoft inbox. To send more
            we add inboxes, we never raise the count per inbox. Google also says to keep spam complaints in Postmaster Tools
            below 0.3%, and aim for under 0.10%.
          </p>
        </>
      ),
    },
    {
      id: 'copy',
      heading: 'Write short emails that ask one question',
      body: (
        <>
          <p>
            A good cold email to a business owner is three or four lines. One line on why it is about them, like their renewal
            month, new trucks, or a carrier pulling out of their class. One line on what you would do. Then one question they
            can answer in a word.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>No savings percentage. You cannot know it before you quote, and owners have heard it from every agent.</li>
            <li>No carrier logos and no &quot;trusted advisor&quot; lines.</li>
            <li>Two or three follow-ups over a few weeks, and they stop the moment someone replies.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'replies',
      heading: 'What a reply looks like, and how it becomes a held meeting',
      body: (
        <>
          <p>
            Replies from owners are short. &quot;Who is this.&quot; &quot;We renew in March, try me in January.&quot;
            &quot;Sure, send me something.&quot; &quot;Remove me.&quot; The &quot;not now&quot; ones are gold if someone writes
            the date down and comes back on time.
          </p>
          <p>
            A reply only turns into a held meeting when a person works it the same day. They answer, ask for the renewal date,
            check the account against your premium floor, make sure the decider will be there, put it on a producer calendar
            and confirm it the day before. Remove-me requests go on a suppression list straight away. We count a meeting when
            the owner shows up and talks to your producer, and{' '}
            <a href="/commercial-insurance-appointment-setting" className={LINK}>
              the appointment setting page
            </a>{' '}
            has the four tests we check it against. Renewal timing for comp accounts is on{' '}
            <a href="/workers-comp-appointment-setting" className={LINK}>
              the workers comp page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'law',
      heading: 'What the CAN-SPAM law says',
      body: (
        <>
          <p>
            CAN-SPAM is the US law for commercial email, and the FTC says it makes no exception for business-to-business email.
            The FTC compliance guide lists these rules.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>No false or misleading header information, and no deceptive subject lines.</li>
            <li>Make it clear the message is an ad. The law gives you a lot of room in how you say it.</li>
            <li>Include your valid physical postal address. A registered PO box or private mailbox counts.</li>
            <li>Tell people how to opt out, keep that working for at least 30 days after you send, and honor it within 10 business days.</li>
            <li>Never charge a fee to opt out, and never sell or pass on the address of someone who opted out.</li>
            <li>Watch what anyone sending for you does. The company promoted in the email and the company sending it can both be held responsible.</li>
          </ul>
          <p>
            Each email that breaks the law can cost up to $53,088 in penalties, per the FTC. If you <a href="/outsourced-sdr-insurance-agency" className={LINK}>hire someone to send</a>, their
            mistake is your problem too. This is a summary of the FTC guide, not legal advice.
          </p>
        </>
      ),
    },
    {
      id: 'our-numbers',
      heading: 'Our own numbers, from a campaign outside insurance',
      body: (
        <>
          <p>
            Our best published cold email result comes from an EU tender procurement software company, and it is not an
            insurance campaign. We have no published insurance result yet. The record says 19 qualified meetings held in one
            month, and 65,622 emails to 33,569 people over a separate dashboard window, 1 June to 27 September 2026.
          </p>
          <p>
            What carries over to an agency is the scale. It took tens of thousands of emails across a lot of inboxes. The two
            counts cover different windows, so don&apos;t divide one by the other to get a rate.
          </p>
        </>
      ),
    },
    {
      id: 'does-not',
      heading: 'What cold email does not do',
      body: (
        <>
          <ul className="list-disc pl-5 space-y-2">
            <li>It does not quote or close. A producer still has to win the account in the room.</li>
            <li>It does not start fast. Warmup takes weeks before the first cold email goes out.</li>
            <li>It does not fix a missing floor. If you cannot say which accounts are too small, the calendar fills with them.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'next',
      heading: 'Next step',
      body: (
        <>
          <p>
            A 20-minute call with me, no sales rep. Bring your counties, your classes and your floor, and I&apos;ll tell you
            straight whether cold email fits your agency. The{' '}
            <a href="/pricing" className={LINK}>
              pricing page
            </a>{' '}
            has the plans.{' '}
            <a href="/#book-call" className={LINK}>
              Book a call
            </a>
            .
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'Is cold email legal for an insurance agency in the US?',
      a: 'Under CAN-SPAM, yes, if you follow its rules: honest headers and subject lines, the message marked as an ad, your postal address, a working opt-out honored within 10 business days. The FTC says the law has no exception for business-to-business email.',
    },
    {
      q: 'Should my agency send cold email from its main domain?',
      a: 'No. Send from separate domains and inboxes. Gmail tracks volume, feedback and limits per domain, so a flagged cold domain does not drag down the one your clients use.',
    },
    {
      q: 'How many cold emails can one inbox send a day?',
      a: 'Our rule is 15 to 20 a day per Google inbox after warmup and 5 a day per Microsoft inbox, and more inboxes to send more. Google lets a paid Workspace user send 2,000 messages a day, but that is a limit for normal mail.',
    },
    {
      q: 'Does cold email work for a solo agent or a personal lines shop?',
      a: 'This page is not for them. It is built for independent commercial P&C and benefits agencies with 2 or more producers and a premium floor worth a meeting.',
    },
  ],
  sources: [
    {
      label: 'FTC, CAN-SPAM Act: a compliance guide for business (opened 2026-12-05)',
      url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
    {
      label: 'Google, Email sender guidelines (opened 2026-12-05)',
      url: 'https://support.google.com/a/answer/81126',
    },
    {
      label: 'Google Workspace, Gmail sending limits (opened 2026-12-05)',
      url: 'https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace',
    },
    {
      label: 'Maxionlabs, commercial insurance appointment setting: the four tests for a qualified meeting',
      url: 'https://www.maxionlabs.com/commercial-insurance-appointment-setting',
    },
    {
      label: 'Maxionlabs, results: published campaign numbers',
      url: 'https://www.maxionlabs.com/case-studies',
    },
  ],
}

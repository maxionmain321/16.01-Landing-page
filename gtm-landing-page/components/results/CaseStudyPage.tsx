import { AnswerPage } from '@/components/answer/AnswerPage'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { SERIF, INK, MUTED, LINE } from '@/components/home/InsuranceHome'
import { CasePath, WorkAndCount } from '@/components/results/CaseDiagrams'
import { SITE_URL } from '@/content/about'
import { CASE_STUDIES, CASE_STUDIES_PATH } from '@/content/case-studies'
import type { CaseStudy } from '@/content/case-studies/types'

const A = 'text-accent hover:underline underline-offset-4'

/**
 * The fixed FAQ every case page carries after its own questions. The cost answer is the pricing page's offer, the one
 * place that owns the number. The naming answer is appended only on anonymized pages whose own FAQ does not cover it.
 */
export const COST_FAQ = {
  q: 'What would the same work cost a commercial insurance agency today?',
  a: 'Qualified sales meetings with business owners above your premium floor, month to month. Plans are sized to your agency: the standard is 15 qualified appointments a month, with smaller starting plans and plans built around fewer, larger accounts.',
}

export const NAMING_FAQ = {
  q: 'Why is the client not named?',
  a: 'Our agreement keeps the name private, so the page gives the business type. The numbers are from their own records.',
}

/** The fact table under the lede, plain HTML so a crawler reads every cell in the first response. */
function Glance({ study }: { study: CaseStudy }) {
  const rows = [
    ...study.glance,
    { label: 'Published', value: study.published },
    { label: 'Updated', value: study.updated },
    { label: 'Counted on', value: study.verified },
  ]
  return (
    <div className="-mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto">
      <table data-testid="case-glance" className={`w-full border-collapse text-sm ${INK}`}>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={`border-b ${LINE} align-top`}>
              <th scope="row" className={`text-left py-2.5 pr-4 font-semibold ${INK} whitespace-nowrap`}>
                {r.label}
              </th>
              <td className={`py-2.5 ${MUTED} leading-relaxed`}>{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** The result figures, big, each with its unit and the one-line definition of what counted, server-rendered. */
function ResultsGrid({ study }: { study: CaseStudy }) {
  return (
    <dl className="grid sm:grid-cols-2 gap-4 mt-2">
      {study.results.map((r) => (
        <div key={`${r.value} ${r.label}`} data-testid="case-result" className={`rounded-card border ${LINE} bg-white p-5 flex flex-col gap-1`}>
          <dt className={`${SERIF} text-[34px] md:text-[40px] font-medium ${INK} leading-none`}>{r.value}</dt>
          <dd className={`text-sm ${INK} leading-snug`}>{r.label}</dd>
          <dd data-testid="case-result-how" className={`text-xs ${MUTED} leading-relaxed mt-1`}>
            {r.how}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** The 11-character id of a YouTube watch URL, or null for any other source. */
function youtubeId(url?: string): string | null {
  const m = url?.match(/^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/)
  return m ? m[1] : null
}

function Testimonial({ t }: { t: NonNullable<CaseStudy['testimonial']> }) {
  const vid = t.source === 'video' ? youtubeId(t.url) : null
  return (
    <figure data-testid="case-testimonial" className={`rounded-card border ${LINE} bg-white p-6 flex flex-col gap-4`}>
      <blockquote className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug border-l-2 border-accent/60 pl-4`}>
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      {vid && (
        <iframe
          data-testid="case-video"
          src={`https://www.youtube-nocookie.com/embed/${vid}`}
          title={`${t.name}, ${t.role}: recorded interview`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className={`rounded-card border ${LINE} w-full aspect-video`}
        />
      )}
      <figcaption className={`text-sm ${MUTED}`}>
        <span className={`font-semibold ${INK}`}>{t.name}</span>, {t.role}. {t.said}.
        {t.url && (
          <>
            {' '}
            <a href={t.url} target="_blank" rel="noopener noreferrer" className={A}>
              {t.source === 'video' ? 'Watch the video' : 'See the source'}
            </a>
          </>
        )}
      </figcaption>
      {t.screenshot && (
        <img src={t.screenshot.src} alt={t.screenshot.alt} loading="lazy" className={`rounded-card border ${LINE} w-full`} />
      )}
    </figure>
  )
}

/**
 * One email from the campaign, as sent. The body is plain text with blank lines between paragraphs, so it renders in
 * a div that keeps the line breaks (not a p: the subject line and a "PS:" opener are quoted artifacts, not our prose).
 */
function SampleEmail({ e }: { e: NonNullable<CaseStudy['sampleEmail']> }) {
  return (
    <figure data-testid="case-sample-email" className={`rounded-card border ${LINE} bg-white overflow-hidden mt-2`}>
      <div className={`border-b ${LINE} px-5 py-3 text-sm ${INK} flex flex-wrap gap-x-2`}>
        <span className={MUTED}>Subject</span>
        <span className="font-semibold" data-testid="case-sample-email-subject">
          {e.subject}
        </span>
      </div>
      <div data-testid="case-sample-email-body" className={`px-5 py-4 text-[15px] ${INK} leading-relaxed whitespace-pre-line`}>
        {e.body}
      </div>
      <figcaption className={`border-t ${LINE} bg-[#F5F7FA] px-5 py-3 text-xs ${MUTED} leading-relaxed`}>{e.why}</figcaption>
    </figure>
  )
}

/** Captioned masked receipts from the real systems, after the results. */
function Evidence({ items }: { items: NonNullable<CaseStudy['evidence']> }) {
  return (
    <div className="grid gap-4 mt-4">
      {items.map((e) => (
        <figure key={e.src} data-testid="case-evidence" className={`rounded-card border ${LINE} bg-white p-4 flex flex-col gap-3`}>
          <img src={e.src} alt={e.alt} loading="lazy" className={`rounded-card border ${LINE} w-full`} />
          <figcaption className={`text-xs ${MUTED} leading-relaxed`}>{e.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** The fixed questions appended to the case's own FAQ. */
export function caseFaq(study: CaseStudy): CaseStudy['faq'] {
  const faq = [...study.faq]
  const namesItself = study.faq.some((f) => /not named|only named/i.test(f.q))
  if (study.client.naming === 'anonymized' && !namesItself) faq.push(NAMING_FAQ)
  faq.push(COST_FAQ)
  return faq
}

/**
 * Builds the AnswerPage props for one case, so every case shares the guides' frame: header, eyebrow, h1, lede, table of
 * contents, sections, FAQ, sources, CTA, footer, and Article plus FAQPage plus BreadcrumbList JSON-LD. The order is the
 * one the cited case studies share: the fact table and the takeaways, the client's words, then the story, the results
 * with what counted under each number, the receipts, the insurance takeaway, and the other cases.
 */
export function caseStudyProps(study: CaseStudy): AnswerPageProps {
  const path = `${CASE_STUDIES_PATH}/${study.slug}`
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug)
  const sections: AnswerPageProps['sections'] = [
    {
      id: 'at-a-glance',
      heading: 'At a glance',
      body: (
        <>
          <Glance study={study} />
          <ul data-testid="case-takeaways" className={`mt-2 flex flex-col gap-2 pl-5 list-disc ${INK}`}>
            {study.takeaways.map((t) => (
              <li key={t} className="leading-relaxed">
                {t}
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ]
  if (study.testimonial) {
    sections.push({
      id: 'in-their-words',
      heading: 'In their words',
      body: <Testimonial t={study.testimonial} />,
    })
  }
  sections.push(
    {
      id: 'situation',
      heading: 'The situation',
      body: (
        <>
          {study.situation.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </>
      ),
    },
    {
      id: 'what-we-did',
      heading: 'What we did',
      body: (
        <>
          {study.whatWeDid.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <WorkAndCount study={study} />
        </>
      ),
    },
  )
  if (study.sampleEmail) {
    sections.push({
      id: 'the-email',
      heading: 'The email',
      body: (
        <>
          <p>
            As sent. Merge fields in double braces{study.client.naming === 'anonymized' ? ', the client in square brackets' : ''}.
          </p>
          <SampleEmail e={study.sampleEmail} />
        </>
      ),
    })
  }
  sections.push(
    {
      id: 'results',
      heading: 'The results',
      body: (
        <>
          <CasePath study={study} />
          <ResultsGrid study={study} />
          {study.resultsNote && <p className={`text-sm ${MUTED}`}>{study.resultsNote}</p>}
          <p className={`text-xs ${MUTED}`}>{study.timeframe}. Counted on {study.verified}.</p>
          {study.evidence && study.evidence.length > 0 && <Evidence items={study.evidence} />}
        </>
      ),
    },
    {
      id: 'for-insurance-agencies',
      heading: 'What this means for a commercial insurance agency',
      body: (
        <>
          <p>{study.insuranceTakeaway}</p>
          <p>
            Maxionlabs is an outsourced outbound agency for commercial P&amp;C and benefits agencies. The unit is a{' '}
            <a href="/commercial-insurance-appointment-setting" className={A}>
              qualified sales meeting with a business owner
            </a>
            , on{' '}
            <a href="/pricing" className={A}>
              plans sized to your agency
            </a>
            .{' '}
            <a href={CASE_STUDIES_PATH} className={A}>
              All cases
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'other-cases',
      heading: 'The other cases',
      body: (
        <ul data-testid="other-cases" className={`flex flex-col gap-2 pl-5 list-disc ${INK}`}>
          {others.map((c) => (
            <li key={c.slug} className="leading-relaxed">
              {/* The headline figure and the industry, not the other page's h1: another row's forbidden words must not leak in. */}
              <a href={`${CASE_STUDIES_PATH}/${c.slug}`} className={A}>
                {c.results[0].value} {c.results[0].label}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  )

  const extraGraph: Record<string, unknown>[] = [
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}${path}#results`,
      name: `Results, ${study.client.label}`,
      itemListElement: study.results.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${r.value} ${r.label}`,
        description: r.how,
      })),
    },
  ]

  const vid = study.testimonial?.source === 'video' ? youtubeId(study.testimonial.url) : null
  if (vid && study.testimonial) {
    const t = study.testimonial
    extraGraph.push({
      '@type': 'VideoObject',
      '@id': `${SITE_URL}${path}#video`,
      name: `${t.name}, ${t.role}: recorded interview`,
      description: `${t.name} of ${study.client.label} on working with Maxionlabs, from the ${t.said.toLowerCase()}.`,
      thumbnailUrl: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${vid}`,
      contentUrl: t.url,
      ...(t.videoUploadDate ? { uploadDate: t.videoUploadDate } : {}),
    })
  }

  return {
    path,
    breadcrumbs: [{ name: 'Case studies', path: CASE_STUDIES_PATH }],
    eyebrow: `Case study, ${study.industry}`,
    h1: study.h1,
    lede: study.answer,
    published: study.published,
    updated: study.updated,
    sections,
    faq: caseFaq(study),
    faqHeading: 'Questions about this case',
    toc: false,
    sources: study.sources,
    extraGraph,
    article: {
      about: {
        '@type': 'Organization',
        name: study.client.naming === 'named' && study.client.name ? study.client.name : study.client.label,
        description: study.industry,
      },
    },
  }
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return <AnswerPage {...caseStudyProps(study)} />
}

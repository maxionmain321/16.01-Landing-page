import type { SitePage } from '@/lib/site-pages'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { MUTED } from '@/components/home/InsuranceHome'
import { computeShelf, SHELF_CITATIONS_CSV, SHELF_CSV, SHELF_RAW_JSON, type Shelf } from '@/lib/ai-shelf'

/**
 * "The insurance agency AI shelf" (MAX-897, brief A, approved by Max 2026-12-13). Original data: which companies an AI answer
 * tool names, and which sources it cites, when an insurance agency owner asks one of 26 buying questions.
 *
 * Every number is computed from the committed CSVs by lib/ai-shelf.ts (real runs only; test/research-ai-shelf.test.tsx recomputes
 * them with its own parser). Maxionlabs is one of the companies that can be named, so the Maxionlabs count is shown even at zero.
 * Rival statements are limited to "named in N of M runs" and "cited". No Maxionlabs price, rate or term appears on this page.
 *
 * This page is NOT in ANSWER_PAGES: those pages must carry a registered search target with volume (test/seo-gates), and a research
 * study has none. It is registered in RESEARCH_PAGES, which feeds the sitemap, llms.txt and the Markdown copy.
 */

export const PUBLISHED = '2026-12-13'
export const UPDATED = '2026-12-13'
export const BASE = 'https://www.maxionlabs.com'
export const PATH = '/research/insurance-agency-ai-shelf'
export const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/'

export const PAGE: SitePage = {
  path: PATH,
  title: 'The insurance agency AI shelf: which companies AI tools name',
  description:
    'We asked an AI answer tool 26 buying questions an insurance agency owner asks, 3 times each, and counted which companies it named and which sources it cited. Data: CC BY 4.0.',
  kind: 'research',
  changeFrequency: 'monthly',
  updated: UPDATED,
}

export const DISCLOSURE = 'Maxionlabs ran this study and is one of the companies AI tools may recommend.'
export const CITATION = `Maxionlabs (2026). The insurance agency AI shelf, December 2026 edition. ${BASE}${PATH}`
export const LICENSE_LINE = 'Data: CC BY 4.0, Maxionlabs'

const LINK = 'text-accent hover:underline underline-offset-4'
const csvUrl = (f: string) => `${BASE}${PATH}/${f}`
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const TOOL_LABEL: Record<string, string> = {
  'chatgpt-codex': 'ChatGPT web search through the Codex CLI (model gpt-6-luna)',
  perplexity: 'Perplexity, signed out',
}

export function buildContent(S: Shelf = computeShelf(), questionList: string[] = S.questions.map((q) => q.question)): AnswerPageProps {
  const chat = S.tools.find((t) => t.tool === 'chatgpt-codex')
  const px = S.tools.find((t) => t.tool === 'perplexity')
  const top = S.companies.slice(0, 10)
  const topDomains = S.domains.slice(0, 10)
  const mx = S.maxionlabs
  const nQ = S.questions.length
  const mxQuestions = S.questions.filter((q) => q.maxionlabsRuns > 0)
  const mxSentence =
    mx.runs === 0
      ? `Maxionlabs was named in 0 of ${S.answeredRuns} answered runs.`
      : `Maxionlabs was named in ${mx.runs} of ${S.answeredRuns} answered runs, on ${plural(mx.questions, 'question')} of ${nQ}.`
  const firstCompany = top[0]
  const lede =
    `${DISCLOSURE} We put ${nQ} buying questions to an AI answer tool, ${chat?.perQuestion ?? 0} runs each, and counted ${S.answeredRuns} answered runs. ` +
    `${firstCompany ? `${firstCompany.company} was named most often, in ${firstCompany.runs} of ${S.answeredRuns} runs. ` : ''}${mxSentence}`

  const qRows = S.questions.map((q) => {
    const shown = q.companies.slice(0, 5).map((c) => `${c.company} (${c.runs} of ${q.runs})`)
    const more = q.companies.length - shown.length
    return {
      label: `${q.id}. ${q.question}`,
      cells: [`${q.runs} of ${chat?.perQuestion ?? 0}`, shown.length ? shown.join('; ') + (more > 0 ? `; ${more} more in the CSV` : '') : 'No company named', q.maxionlabsRuns ? `${q.maxionlabsRuns} of ${q.runs}` : `0 of ${q.runs}`],
    }
  })

  const sections: AnswerPageProps['sections'] = [
    {
      id: 'short-answer',
      heading: 'What the data shows',
      body: (
        <>
          <p data-testid="shelf-short-answer">{lede}</p>
          <p>
            Counts are runs, not opinions. A company counts as named only when the saved answer names it as an option. The study is a snapshot of
            one tool on {S.firstRun === S.lastRun ? S.firstRun : `${S.firstRun} to ${S.lastRun}`}; answers change between runs and between days.
          </p>
        </>
      ),
    },
    {
      id: 'key-findings',
      heading: 'Key findings',
      body: (
        <>
          <ul className="list-disc pl-5 flex flex-col gap-2" data-testid="shelf-findings">
            <li data-testid="finding-runs">
              {chat ? `${chat.answered} of ${chat.logged}` : '0 of 0'} ChatGPT web search runs returned an answer. {px ? `${px.answered} of ${px.logged}` : '0 of 0'} Perplexity runs
              returned an answer{px && px.noAnswer > 0 ? ' (signed-out Perplexity could not be reached, see the methodology)' : ''}.
            </li>
            <li data-testid="finding-top">
              The ten companies named in the most runs: {top.map((c) => `${c.company} (${c.runs})`).join(', ')}. Each figure is the number of the {S.answeredRuns} answered runs that named the company.
            </li>
            <li data-testid="finding-domains">
              The ten domains cited in the most runs: {topDomains.map((d) => `${d.domain} (${d.runs})`).join(', ')}. {S.citedUrls} URLs were cited in total.
            </li>
            <li data-testid="finding-no-company">
              {S.noCompanyRuns} of {S.answeredRuns} answered runs named no company from the list. {mxSentence}
            </li>
          </ul>
          <ComparisonTable
            caption={`Companies named in the most runs, out of ${S.answeredRuns} answered runs (ChatGPT web search).`}
            columns={['Runs naming it', 'Questions it appeared in']}
            rows={top.map((c) => ({ label: c.company, cells: [`${c.runs} of ${S.answeredRuns}`, `${c.questions} of ${nQ}`] }))}
          />
        </>
      ),
    },
    {
      id: 'where-maxionlabs-appears',
      heading: 'Where Maxionlabs appears',
      body: (
        <>
          <p data-testid="shelf-maxionlabs">{mxSentence}</p>
          <p>
            {mx.runs === 0
              ? 'No answer named Maxionlabs, so there are no questions to list. We publish the zero as it came out.'
              : `The questions where it was named: ${mxQuestions.map((q) => `${q.id} (${q.maxionlabsRuns} of ${q.runs})`).join(', ')}.`}{' '}
            {DISCLOSURE}
          </p>
        </>
      ),
    },
    {
      id: 'most-cited-domains',
      heading: 'Most cited domains',
      body: (
        <ComparisonTable
          caption={`Domains cited in the most answered runs. ${S.citedUrls} cited URLs in ${S.answeredRuns} answered runs.`}
          columns={['Runs citing it', 'Citations']}
          rows={S.domains.slice(0, 15).map((d) => ({ label: d.domain, cells: [`${d.runs} of ${S.answeredRuns}`, String(d.citations)] }))}
        />
      ),
    },
    {
      id: 'per-question',
      heading: 'Results by question',
      body: (
        <>
          <p className={MUTED}>
            For each question: how many runs returned an answer, the companies named (up to five, most runs first), and how often Maxionlabs was named.
            The full list is in the CSV.
          </p>
          <ComparisonTable
            wide
            caption={`${nQ} questions, ChatGPT web search. Each figure is runs naming the company out of the runs that answered that question.`}
            columns={['Runs answered', 'Companies named', 'Maxionlabs named']}
            rows={qRows}
          />
        </>
      ),
    },
    {
      id: 'methodology',
      heading: 'Methodology and limits',
      body: (
        <>
          <p data-testid="shelf-method-tools">
            Tools. {S.tools.map((t) => `${TOOL_LABEL[t.tool] ?? t.tool}: ${t.logged} runs logged, ${t.answered} answered${t.noAnswer ? `, ${t.noAnswer} logged as no answer` : ''}`).join('. ')}.
            {px && px.noAnswerReasons.length > 0 ? ` Reason for the Perplexity no answer rows: ${px.noAnswerReasons[0].replace(/^no answer: /, '')}.` : ''} ChatGPT web search ran through the Codex CLI on a ChatGPT subscription, so it was not a logged out tool. We did not sign in to Perplexity, Gemini or any other tool, and nothing was
            substituted for a missing answer. ChatGPT in the browser, Gemini and Perplexity were not measured.
          </p>
          <p data-testid="shelf-method-runs">
            Runs. Each of the {nQ} questions was run {chat?.perQuestion ?? 0} times as a separate request with no memory between runs, from {S.firstRun === S.lastRun ? S.firstRun : `${S.firstRun} to ${S.lastRun}`} (UTC).
            No location or agency profile was added to the question. The prompt was the question as written below plus the words "Cite sources with full URLs." Failed runs are logged as no answer with the
            reason and were not retried.
          </p>
          <p>
            Counting companies. A fixed alias list matched company names in the answer text; unmatched capitalised names were reviewed by hand once and added to the list. A company counts once per run, however many times the
            answer repeats it, and only if the answer names it as an option. A company the answer mentions only to warn against it is still counted as named, because the extraction reads names, not sentiment. The alias
            list is in the collector script, and the saved answers are published so anyone can recount.
          </p>
          <p>
            Counting citations. Every URL that appears in the answer text is a citation. A domain counts once per run in the "runs citing it" column and once per URL in the "citations" column.
          </p>
          <p>
            Limits. One tool answered. Answers vary between runs and between days, so this is a snapshot and not a ranking. {chat?.perQuestion ?? 0} runs per question is a small sample.
            The alias list can miss a company it does not know. The questions were fixed before the first run and none was changed after.
          </p>
          <details>
            <summary className="cursor-pointer text-accent">The {nQ} questions, exactly as asked</summary>
            <ol className="mt-3 list-decimal pl-5 flex flex-col gap-1" data-testid="shelf-questions">
              {questionList.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </details>
        </>
      ),
    },
    {
      id: 'download',
      heading: 'Download the data',
      body: (
        <>
          <p>
            {LICENSE_LINE}. <a href={LICENSE_URL} className={LINK}>Creative Commons Attribution 4.0</a>: use it, share it, cite it.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li>
              <a data-testid="dl-companies" href={`${PATH}/${SHELF_CSV}`} className={LINK}>{SHELF_CSV}</a>: one row per run and company named, plus one row for a run that named none or had no answer.
            </li>
            <li>
              <a data-testid="dl-citations" href={`${PATH}/${SHELF_CITATIONS_CSV}`} className={LINK}>{SHELF_CITATIONS_CSV}</a>: one row per run and cited URL.
            </li>
            <li>
              <a data-testid="dl-raw" href={`${PATH}/${SHELF_RAW_JSON}`} className={LINK}>{SHELF_RAW_JSON}</a>: the raw answer of every run, with tool, question, run number, timestamp and cited URLs. Every CSV row names its raw answer in the raw_answer_file column.
            </li>
          </ul>
          <p>Suggested citation: {CITATION}</p>
          <p>
            Our other research counts what 25 agency owners and senior producers said on sales calls about the lead vendors and appointment setters they paid before:{' '}
            <a href="/research/what-agency-owners-tried-before" className={LINK}>what agency owners tried before</a>.
          </p>
        </>
      ),
    },
  ]

  const faq = [
    { q: 'Which companies do AI tools recommend to insurance agency owners?', a: `In this study, ${top.slice(0, 3).map((c) => `${c.company} (named in ${c.runs} of ${S.answeredRuns} runs)`).join(', ')} were named most often. The full counts are in the table above and the CSV.` },
    { q: 'Does AI recommend Maxionlabs?', a: `${mxSentence} ${DISCLOSURE}` },
    { q: 'Which sources do AI answers cite for insurance agency growth questions?', a: `${topDomains.slice(0, 3).map((d) => `${d.domain} (cited in ${d.runs} of ${S.answeredRuns} runs)`).join(', ')} were cited most often.` },
    { q: 'Can I reuse this data?', a: `Yes. ${LICENSE_LINE}. Credit Maxionlabs and link ${BASE}${PATH}.` },
  ]

  const sources: AnswerPageProps['sources'] = [
    { label: `${SHELF_CSV}: companies named, one row per run and company`, url: csvUrl(SHELF_CSV) },
    { label: `${SHELF_CITATIONS_CSV}: cited URLs, one row per run and URL`, url: csvUrl(SHELF_CITATIONS_CSV) },
    { label: `${SHELF_RAW_JSON}: the raw answer of every run`, url: csvUrl(SHELF_RAW_JSON) },
    { label: 'Creative Commons Attribution 4.0 International licence', url: LICENSE_URL, nofollow: true },
  ]

  const dataset = {
    '@type': 'Dataset',
    '@id': `${BASE}${PATH}#dataset`,
    name: 'The insurance agency AI shelf, December 2026 edition',
    description: `Which companies an AI answer tool named, and which URLs it cited, in ${S.answeredRuns} answered runs of ${nQ} insurance agency buying questions.`,
    url: `${BASE}${PATH}`,
    license: LICENSE_URL,
    creator: { '@type': 'Organization', '@id': `${BASE}/#org`, name: 'Maxionlabs', url: BASE },
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    temporalCoverage: S.firstRun === S.lastRun ? S.firstRun : `${S.firstRun}/${S.lastRun}`,
    isAccessibleForFree: true,
    keywords: ['insurance agency', 'AI answer tools', 'AI search', 'appointment setting', 'lead generation'],
    distribution: [SHELF_CSV, SHELF_CITATIONS_CSV, SHELF_RAW_JSON].map((f) => ({
      '@type': 'DataDownload',
      encodingFormat: f.endsWith('.csv') ? 'text/csv' : 'application/json',
      contentUrl: csvUrl(f),
      name: f,
    })),
  }

  return {
    eyebrow: 'Research',
    h1: 'The insurance agency AI shelf: which companies AI tools name when owners ask',
    lede,
    sections,
    faq,
    sources,
    published: PUBLISHED,
    updated: UPDATED,
    authorRole: 'founder',
    path: PATH,
    extraGraph: [dataset],
    article: { '@type': 'Report', license: LICENSE_URL, isBasedOn: { '@id': `${BASE}${PATH}#dataset` } },
    toc: true,
  }
}

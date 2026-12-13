import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * AI shelf study numbers (MAX-897). Every figure on /research/insurance-agency-ai-shelf is computed here from the two committed
 * CSVs in public/research/insurance-agency-ai-shelf/. Nothing is typed in by hand; test/research-ai-shelf.test.tsx recomputes
 * the same numbers with its own parser and checks the rendered page.
 */
export const SHELF_DIR = 'public/research/insurance-agency-ai-shelf'
export const SHELF_CSV = 'ai-shelf-2026-12.csv'
export const SHELF_CITATIONS_CSV = 'ai-shelf-2026-12-citations.csv'
export const SHELF_RAW_JSON = 'ai-shelf-2026-12-raw-answers.json'

export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') q = false
      else cell += c
    } else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(cell); cell = ''
      if (row.length > 1 || row[0] !== '') rows.push(row)
      row = []
    } else cell += c
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row) }
  const [head, ...body] = rows
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])))
}

export type ToolStats = {
  tool: string
  /** Runs logged (one raw answer file each). */
  logged: number
  answered: number
  noAnswer: number
  noAnswerReasons: string[]
  /** Most runs logged for any one question (3 when the collection is complete). */
  perQuestion: number
}

export type QuestionRow = {
  id: number
  question: string
  runs: number
  /** Companies named, most runs first (ties alphabetical). */
  companies: { company: string; runs: number }[]
  maxionlabsRuns: number
}

export type Shelf = {
  files: number
  tools: ToolStats[]
  answeredRuns: number
  questions: QuestionRow[]
  companies: { company: string; runs: number; questions: number }[]
  domains: { domain: string; runs: number; citations: number }[]
  maxionlabs: { runs: number; questions: number; answeredRuns: number }
  citedUrls: number
  firstRun: string
  lastRun: string
  noCompanyRuns: number
}

export function readShelfCsv(name: string, cwd = process.cwd()): Record<string, string>[] {
  return parseCsv(readFileSync(join(cwd, SHELF_DIR, name), 'utf8'))
}

const byRunsThenName = <T extends { runs: number }>(key: (x: T) => string) => (a: T, b: T) => b.runs - a.runs || key(a).localeCompare(key(b))

export function computeShelf(rows = readShelfCsv(SHELF_CSV), cites = readShelfCsv(SHELF_CITATIONS_CSV)): Shelf {
  const runKey = (r: Record<string, string>) => r.raw_answer_file
  const fileInfo = new Map<string, { tool: string; q: number; ok: boolean; reason: string; ts: string }>()
  for (const r of rows) {
    if (!fileInfo.has(runKey(r))) {
      fileInfo.set(runKey(r), { tool: r.tool, q: Number(r.question_id), ok: r.answer_status === 'ok', reason: r.answer_status, ts: r.run_timestamp_utc })
    }
  }
  const toolNames = [...new Set([...fileInfo.values()].map((f) => f.tool))].sort()
  const tools: ToolStats[] = toolNames.map((tool) => {
    const fs = [...fileInfo.values()].filter((f) => f.tool === tool)
    const bad = fs.filter((f) => !f.ok)
    return { tool, logged: fs.length, answered: fs.length - bad.length, noAnswer: bad.length, noAnswerReasons: [...new Set(bad.map((f) => f.reason))], perQuestion: Math.max(0, ...[...new Set(fs.map((f) => f.q))].map((q) => fs.filter((f) => f.q === q).length)) }
  })
  const okFiles = new Set([...fileInfo].filter(([, f]) => f.ok).map(([k]) => k))
  // company -> set of run files naming it
  const named = new Map<string, Set<string>>()
  const namedQ = new Map<string, Set<number>>()
  const qNamed = new Map<number, Map<string, Set<string>>>()
  for (const r of rows) {
    if (!r.company || !okFiles.has(runKey(r))) continue
    ;(named.get(r.company) ?? named.set(r.company, new Set()).get(r.company)!).add(runKey(r))
    ;(namedQ.get(r.company) ?? namedQ.set(r.company, new Set()).get(r.company)!).add(Number(r.question_id))
    const m = qNamed.get(Number(r.question_id)) ?? qNamed.set(Number(r.question_id), new Map()).get(Number(r.question_id))!
    ;(m.get(r.company) ?? m.set(r.company, new Set()).get(r.company)!).add(runKey(r))
  }
  const qText = new Map<number, string>()
  for (const r of rows) qText.set(Number(r.question_id), r.question_as_asked)
  const questions: QuestionRow[] = [...qText.keys()].sort((a, b) => a - b).map((id) => {
    const runs = [...fileInfo].filter(([k, f]) => f.q === id && okFiles.has(k)).length
    const m = qNamed.get(id) ?? new Map<string, Set<string>>()
    const companies = [...m].map(([company, s]) => ({ company, runs: s.size })).sort(byRunsThenName((x) => x.company))
    return { id, question: qText.get(id)!, runs, companies, maxionlabsRuns: m.get('Maxionlabs')?.size ?? 0 }
  })
  const companies = [...named].map(([company, s]) => ({ company, runs: s.size, questions: namedQ.get(company)!.size })).sort(byRunsThenName((x) => x.company))
  const dRuns = new Map<string, Set<string>>()
  const dCount = new Map<string, number>()
  for (const c of cites) {
    if (!c.domain || !okFiles.has(c.raw_answer_file)) continue
    ;(dRuns.get(c.domain) ?? dRuns.set(c.domain, new Set()).get(c.domain)!).add(c.raw_answer_file)
    dCount.set(c.domain, (dCount.get(c.domain) ?? 0) + 1)
  }
  const domains = [...dRuns].map(([domain, s]) => ({ domain, runs: s.size, citations: dCount.get(domain)! })).sort(byRunsThenName((x) => x.domain))
  const mx = named.get('Maxionlabs')
  const ts = [...fileInfo.values()].map((f) => f.ts).sort()
  const namedFiles = new Set([...named.values()].flatMap((s) => [...s]))
  return {
    files: fileInfo.size,
    tools,
    answeredRuns: okFiles.size,
    questions,
    companies,
    domains,
    maxionlabs: { runs: mx?.size ?? 0, questions: namedQ.get('Maxionlabs')?.size ?? 0, answeredRuns: okFiles.size },
    citedUrls: cites.filter((c) => okFiles.has(c.raw_answer_file)).length,
    firstRun: ts[0]?.slice(0, 10) ?? '',
    lastRun: ts[ts.length - 1]?.slice(0, 10) ?? '',
    noCompanyRuns: [...okFiles].filter((k) => !namedFiles.has(k)).length,
  }
}

import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnswerPage, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CALL_FINDINGS, CALL_EXAMPLES, CALLS, BENEFITS_CALLS, METHODOLOGY, BENEFITS_METHODOLOGY, RESEARCH_PATH, type CallFindingId } from '@/content/research/call-findings'
import * as renewal from '@/content/answers/win-commercial-accounts-before-renewal'
import * as incumbent from '@/content/answers/prospecting-when-incumbent-agent-finds-out'
import * as growing from '@/content/answers/why-insurance-agency-stopped-growing'
import * as glossary from '@/content/answers/commercial-insurance-appointment-glossary'
import * as calculator from '@/content/answers/cost-per-qualified-meeting-calculator'
import * as producer from '@/content/answers/new-commercial-producer-validation'
import * as owner from '@/content/answers/owner-top-producer-add-outbound'
import * as benefits from '@/content/answers/employee-benefits-prospecting-switch-brokers'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/**
 * "What owners on our calls said" boxes (MAX-738, 2026-12-13). Pins Fable's map of which finding lives on which page, the
 * 3-call floor, the single source of every count (content/research/call-findings.tsx), and the anonymity of every example.
 */
const QUALIFYING = '001 002 009 010 012 013 019 020 021 022 023 028 029 030 031 034 035 036 040 043 046 047 049 051 052'.split(' ')
const BENEFITS_PACKETS = '001 010 012 020 023 029 035 043 049'.split(' ')

type Mod = { CONTENT: AnswerPageProps; UPDATED: string }
const PAGES: { path: string; file: string; mod: Mod; findings: CallFindingId[]; of: number }[] = [
  { path: '/win-commercial-accounts-before-renewal', file: 'win-commercial-accounts-before-renewal', mod: renewal, findings: ['q4-busy', 'jan-1', 'months-before', 'incumbent'], of: 25 },
  { path: '/prospecting-when-incumbent-agent-finds-out', file: 'prospecting-when-incumbent-agent-finds-out', mod: incumbent, findings: ['q4-busy', 'jan-1', 'months-before', 'incumbent'], of: 25 },
  { path: '/why-insurance-agency-stopped-growing', file: 'why-insurance-agency-stopped-growing', mod: growing, findings: ['referrals', 'one-seller', 'names-no-door', 'outbound-stopped'], of: 25 },
  { path: '/commercial-insurance-appointment-glossary', file: 'commercial-insurance-appointment-glossary', mod: glossary, findings: ['size-floor', 'headcount-proxy', 'decision-maker', 'why-talking', 'in-person'], of: 25 },
  { path: '/cost-per-qualified-meeting-calculator', file: 'cost-per-qualified-meeting-calculator', mod: calculator, findings: ['roi-out-loud', 'money-personal'], of: 25 },
  { path: '/new-commercial-producer-validation', file: 'new-commercial-producer-validation', mod: producer, findings: ['new-producers'], of: 25 },
  { path: '/owner-top-producer-add-outbound', file: 'owner-top-producer-add-outbound', mod: owner, findings: ['too-many'], of: 25 },
  { path: '/employee-benefits-prospecting-switch-brokers', file: 'employee-benefits-prospecting-switch-brokers', mod: benefits, findings: ['benefits-size-floor', 'benefits-incumbent'], of: 9 },
]

const box = (m: Mod) => render(<AnswerPage {...m.CONTENT} path="/x" />).container.querySelector('article [data-call-box]')
const flat = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()
const SRC = readFileSync(join(process.cwd(), 'content/research/call-findings.tsx'), 'utf8')
const PACKET = new Map([...SRC.matchAll(/^\s*\*\s+([a-z0-9-]+-\d+) -> (\d{3})\s*$/gm)].map((m) => [m[1], m[2]]))

describe('call data boxes on the answer pages', () => {
  it('every finding is 3 or more calls, out of 25 (or 9 for the benefits cut), and the denominators are the recounted ones', () => {
    expect(CALLS).toBe(25)
    expect(BENEFITS_CALLS).toBe(9)
    for (const [id, f] of Object.entries(CALL_FINDINGS)) {
      expect([25, 9], id).toContain(f.of)
      expect(f.calls, id).toBeGreaterThanOrEqual(3)
      expect(f.calls, id).toBeLessThanOrEqual(f.of)
    }
    expect(BENEFITS_METHODOLOGY.startsWith('9 recorded sales calls')).toBe(true)
    expect(BENEFITS_METHODOLOGY.slice(BENEFITS_METHODOLOGY.indexOf('.') + 1)).toBe(METHODOLOGY.slice(METHODOLOGY.indexOf('.') + 1))
  })

  it('every finding id is used on exactly one page, except the Q4 set the renewal and incumbent pages share', () => {
    const used = PAGES.flatMap((p) => p.findings)
    for (const id of Object.keys(CALL_FINDINGS)) expect(used, id).toContain(id)
    expect(PAGES.filter((p) => p.findings.includes('referrals')).length).toBe(1)
  })

  it.each(PAGES)('$path carries the box with each finding as "N of $of" from the single source, an example under each, the methodology and the research link', ({ mod, findings, of }) => {
    const b = box(mod)!
    expect(b).not.toBeNull()
    expect(b.getAttribute('data-calls')).toBe(String(of))
    expect(flat(b.querySelector('h3')?.textContent)).toBe('What owners on our calls said')
    expect([...b.querySelectorAll('[data-finding]')].map((n) => n.getAttribute('data-finding'))).toEqual(findings)
    for (const id of findings) {
      const f = CALL_FINDINGS[id]
      const node = b.querySelector(`[data-finding="${id}"]`)!
      expect(node.getAttribute('data-calls'), id).toBe(String(f.calls))
      expect(flat(node.querySelector('p')?.textContent), id).toMatch(new RegExp(`^${f.calls} of ${of}\\b`))
      const ex = [...node.querySelectorAll(`[data-examples="${id}"] [data-example]`)]
      expect(ex.filter((e) => !CALL_EXAMPLES.find((x) => x.id === e.getAttribute('data-example'))?.counter).length, id).toBeGreaterThanOrEqual(1)
    }
    expect(flat(b.textContent)).toContain(of === 9 ? BENEFITS_METHODOLOGY : METHODOLOGY)
    expect([...b.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toContain(RESEARCH_PATH)
    // Only the counts from the source constant: no other "N of M" anywhere in the box.
    const counts = [...flat(b.textContent).matchAll(/(?<!\d)(\d+) of (\d+)\b/g)].map((m) => `${m[1]} of ${m[2]}`)
    expect(counts.sort()).toEqual(findings.map((id) => `${CALL_FINDINGS[id].calls} of ${of}`).sort())
  })

  it.each(PAGES)('$path types no count of its own and is dated 2026-12-13', ({ file, mod }) => {
    const src = readFileSync(join(process.cwd(), `content/answers/${file}.tsx`), 'utf8')
    expect(src).not.toMatch(/\b\d+ of (25|9)\b/)
    expect(src).not.toMatch(/data-calls="\d+"/)
    expect(mod.UPDATED).toBe('2026-12-13')
    expect(mod.CONTENT.updated).toBe('2026-12-13')
  })

  it('every example maps to one qualifying packet, benefits examples to a benefits call, and the map has no strays', () => {
    for (const e of CALL_EXAMPLES) {
      const id = PACKET.get(e.id)
      expect(QUALIFYING, e.id).toContain(id)
      if (CALL_FINDINGS[e.finding].of === 9) expect(BENEFITS_PACKETS, e.id).toContain(id)
    }
    expect(PACKET.size).toBe(CALL_EXAMPLES.length)
    expect(new Set(CALL_EXAMPLES.map((e) => e.id)).size).toBe(CALL_EXAMPLES.length)
    for (const id of Object.keys(CALL_FINDINGS)) expect(CALL_EXAMPLES.some((e) => e.finding === id && !e.counter), id).toBe(true)
  })

  it('every example is anonymous: no capitalised word outside the generic allowlist, no quotes, money or percentages, only rounded numbers', () => {
    const ALLOW = new Set(['A', 'An', 'One', 'He', 'His', 'It', 'The', 'Nobody', 'Getting', 'Around', 'P&C', 'VP', 'December', 'January'])
    for (const e of CALL_EXAMPLES) {
      const caps = (e.text.match(/\b[A-Z][\w&']*/g) ?? []).filter((w) => !ALLOW.has(w))
      expect(caps, e.id).toEqual([])
      expect(e.text, e.id).not.toMatch(/["“”$%]/)
      for (const d of e.text.replace(/January 1\b/, 'January').match(/\d+/g) ?? []) expect(['5', '15', '30', '45', '50', '60', '100'], `${e.id}: ${d}`).toContain(d)
    }
    for (const f of Object.values(CALL_FINDINGS)) expect(f.text).not.toMatch(/["“”$%]/)
  })

  it('call ids never reach a rendered box', () => {
    for (const p of PAGES) expect(flat(box(p.mod)!.textContent), p.path).not.toMatch(/\b0[0-5]\d\b/)
  })
})

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Per-industry business counts for /data/business-counts/<slug> (MAX-738). The JSON files in content/data/business-counts/<slug>.json are
 * written by the Maxionlabs ops repo script _system/scripts/seo_business_counts_data.py from the Census County Business Patterns bulk files.
 * Every number on a page is read from one of them, never typed (test/data-business-counts.test.tsx). With no JSON file there is no hub and no
 * page: the family appears when its first file does (the ops drip publisher). A cell Census does not publish is null, never 0.
 */

export type Prov = { datasets: string[]; query: string; pulled_at: string }
export type BandRow = { band: string; establishments: number; pct: number; derived?: boolean }
export type StateRow = { state: string; state_name: string; establishments: number; share_pct: number; employees: number | null; payroll_per_employee: number | null }

export type BusinessCount = {
  slug: string
  naics: string
  title: string
  data_year: number
  pulled_at: string
  rank_by_establishments: number
  industries_ranked: number
  metrics: {
    totals: Prov & { establishments: number; employees: number; annual_payroll_usd: number; payroll_per_employee: number; employees_per_establishment: number }
    size: Prov & {
      bands: BandRow[]
      under_20: { establishments: number; pct: number }
      band_20_99: { establishments: number; pct: number }
      band_100_plus: { establishments: number; pct: number }
      employment_20_99: { employees: number; pct: number } | null
    }
    states: Prov & { states_with_establishments: number; top: StateRow[]; top3_pct: number }
  }
}

export const COUNTS_PATH = '/data/business-counts'

let cache: BusinessCount[] | null = null

/** Every industry file, most establishments first. Files starting with "_" (run metadata) are skipped. */
export function businessCounts(): BusinessCount[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/business-counts')
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as BusinessCount)
    .sort((a, b) => a.rank_by_establishments - b.rank_by_establishments)
  return cache
}

export function businessCount(slug: string): BusinessCount | undefined {
  return businessCounts().find((s) => s.slug === slug)
}

export const countsPath = (slug: string) => `${COUNTS_PATH}/${slug}`
export const countsCsvPath = (slug: string) => `${COUNTS_PATH}/${slug}.csv`

const cell = (v: string | number) => {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
const NOT_PUBLISHED = 'not published by Census'

/** One CSV per industry: every number on the page, one row each, with the dataset ids and pull time. A cell Census does not publish says so, never 0. */
export function countsCsvFor(d: BusinessCount): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'pulled_at']]
  const add = (metric: string, detail: string, value: number | null, unit: string, p: Prov) =>
    rows.push([metric, detail, value === null ? NOT_PUBLISHED : value, unit, p.datasets.join(' '), p.pulled_at])
  add('establishments', `${d.title} NAICS ${d.naics}`, m.totals.establishments, 'establishments', m.totals)
  add('employees', d.title, m.totals.employees, 'employees', m.totals)
  add('annual_payroll', d.title, m.totals.annual_payroll_usd, 'US dollars', m.totals)
  add('payroll_per_employee', d.title, m.totals.payroll_per_employee, 'US dollars per employee', m.totals)
  add('employees_per_establishment', d.title, m.totals.employees_per_establishment, 'employees', m.totals)
  add('rank_by_establishments', `of ${d.industries_ranked} industries`, d.rank_by_establishments, 'rank', m.totals)
  for (const b of m.size.bands) {
    add('size_class_establishments', `${b.band} employees${b.derived ? ' (derived from the total)' : ''}`, b.establishments, 'establishments', m.size)
    add('size_class_share', `${b.band} employees`, b.pct, 'percent of establishments', m.size)
  }
  add('establishments_under_20', d.title, m.size.under_20.establishments, 'establishments', m.size)
  add('share_under_20', d.title, m.size.under_20.pct, 'percent of establishments', m.size)
  add('establishments_20_to_99', d.title, m.size.band_20_99.establishments, 'establishments', m.size)
  add('share_20_to_99', d.title, m.size.band_20_99.pct, 'percent of establishments', m.size)
  add('establishments_100_plus', d.title, m.size.band_100_plus.establishments, 'establishments', m.size)
  add('share_100_plus', d.title, m.size.band_100_plus.pct, 'percent of establishments', m.size)
  add('employees_at_20_to_99_establishments', d.title, m.size.employment_20_99?.employees ?? null, 'employees', m.size)
  add('share_of_employees_at_20_to_99_establishments', d.title, m.size.employment_20_99?.pct ?? null, 'percent of employees', m.size)
  add('states_with_establishments', d.title, m.states.states_with_establishments, 'states', m.states)
  m.states.top.forEach((x, i) => {
    add('state_establishments', `${i + 1} ${x.state_name}`, x.establishments, 'establishments', m.states)
    add('state_share', `${i + 1} ${x.state_name}`, x.share_pct, 'percent of US establishments', m.states)
    add('state_employees', `${i + 1} ${x.state_name}`, x.employees, 'employees', m.states)
    add('state_payroll_per_employee', `${i + 1} ${x.state_name}`, x.payroll_per_employee, 'US dollars per employee', m.states)
  })
  add('top3_states_share', d.title, m.states.top3_pct, 'percent of US establishments', m.states)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function countsHubCsv(list: BusinessCount[]): string {
  const rows = [['slug', 'industry', 'naics', 'rank', 'establishments', 'employees', 'payroll_per_employee_usd', 'share_under_20_pct', 'share_20_to_99_pct', 'share_100_plus_pct', 'data_year', 'pulled_at']]
  for (const d of list) {
    const t = d.metrics.totals
    const s = d.metrics.size
    rows.push([d.slug, d.title, d.naics, d.rank_by_establishments, t.establishments, t.employees, t.payroll_per_employee, s.under_20.pct, s.band_20_99.pct, s.band_100_plus.pct, d.data_year, d.pulled_at].map(String))
  }
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

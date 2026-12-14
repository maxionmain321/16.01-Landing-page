import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Per-state contractor licence numbers for /data/contractor-licenses/<state> (MAX-738). The JSON files in
 * content/data/contractor-licenses/<st>.json are written by the ops repo script _system/scripts/seo_contractor_license_data.py from
 * each state licensing board's own public file. Every number on a page is read from one of them, never typed
 * (test/data-contractor-licenses.test.tsx). Aggregates only: no licensee or business name is ever in a JSON file.
 */

export type Prov = { datasets: string[]; query: string; pulled_at: string }
export type ClassRow = { label: string; count: number; pct: number }
export type CountRow = { label: string; count: number }
export type MonthCount = { month: string; count: number }
export type AmountRow = { amount: number; count: number; pct: number }
export type InsurerRow = { name: string; count: number; pct: number }
export type PlaceRow = { place: string; count: number; pct: number }

export type LicenseState = {
  state: string
  state_name: string
  pulled_at: string
  as_of: string
  last_full_month: string
  rank_by_active: number
  states_ranked: number
  board: { name: string; url: string; noun: string; unit: string; sources: { label: string; url: string }[] }
  metrics: {
    active: Prov & { value: number; unit: string; classes: ClassRow[]; class_count: number }
    new?: Prov & { months: MonthCount[]; last_full_month: MonthCount; total: number; prior_total: number; top_classes: CountRow[] }
    expiring: Prov & { window_days: number; total: number; pct_of_active: number; buckets: CountRow[]; top_classes: CountRow[] }
    places: Prov & { kind: 'county' | 'city'; distinct: number; reporting: number; top: PlaceRow[] }
    bond?: Prov & { reporting: number; median: number; top: AmountRow[] }
    insurance?: Prov & { reporting?: number; median?: number; top?: AmountRow[]; distinct_insurers?: number; expiring_90d?: number; insurers?: InsurerRow[] }
    flag?: Prov & { count: number; reporting: number; pct: number }
  }
}

export const LICENSES_PATH = '/data/contractor-licenses'

let cache: LicenseState[] | null = null

/** Every state file, largest first. Files starting with "_" are skipped. No folder or no file means no hub and no pages (the drip publisher adds them one at a time). */
export function licenseStates(): LicenseState[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/contractor-licenses')
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as LicenseState)
    .sort((a, b) => b.metrics.active.value - a.metrics.active.value || a.state.localeCompare(b.state))
  return cache
}

export function licenseState(code: string): LicenseState | undefined {
  return licenseStates().find((s) => s.state.toLowerCase() === code.toLowerCase())
}

export const licenseStatePath = (code: string) => `${LICENSES_PATH}/${code.toLowerCase()}`
export const licenseCsvPath = (code: string) => `${LICENSES_PATH}/${code.toLowerCase()}.csv`

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/** "2026-11" to "November 2026". */
export const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`
/** "2026-11" to "Nov 26" (chart axis). */
export const monthShort = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1].slice(0, 3)} ${ym.slice(2, 4)}`

const cell = (v: string | number) => {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** One CSV per state: every number on the page, one row each, with dataset ids and pull time. No semicolons or dashes in cells. */
export function licenseCsvFor(d: LicenseState): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'pulled_at']]
  const add = (metric: string, detail: string, value: number, unit: string, p: Prov) => rows.push([metric, detail, value, unit, p.datasets.join(' '), p.pulled_at])
  add('active', d.state_name, m.active.value, m.active.unit, m.active)
  add('classes', d.state_name, m.active.class_count, 'licence classes', m.active)
  m.active.classes.forEach((x, i) => {
    add('class_count', `${i + 1} ${x.label}`, x.count, m.active.unit, m.active)
    add('class_share', `${i + 1} ${x.label}`, x.pct, 'percent of active', m.active)
  })
  if (m.new) {
    for (const x of m.new.months) add('new_issued', x.month, x.count, m.active.unit, m.new)
    add('new_issued_prior_12_months', 'prior 12 months', m.new.prior_total, m.active.unit, m.new)
    m.new.top_classes.forEach((x, i) => add('new_issued_by_class', `${i + 1} ${x.label}`, x.count, m.active.unit, m.new!))
  }
  const e = m.expiring
  add('expiring_total', `next ${e.window_days} days`, e.total, m.active.unit, e)
  add('expiring_pct_of_active', `next ${e.window_days} days`, e.pct_of_active, 'percent of active', e)
  e.buckets.forEach((x) => add('expiring_bucket', x.label, x.count, m.active.unit, e))
  e.top_classes.forEach((x, i) => add('expiring_by_class', `${i + 1} ${x.label}`, x.count, m.active.unit, e))
  add('places_distinct', m.places.kind, m.places.distinct, m.places.kind === 'county' ? 'counties' : 'cities', m.places)
  m.places.top.forEach((x, i) => {
    add('place_count', `${i + 1} ${x.place}`, x.count, m.active.unit, m.places)
    add('place_share', `${i + 1} ${x.place}`, x.pct, 'percent of records with a place', m.places)
  })
  if (m.bond) {
    add('bond_reporting', d.state_name, m.bond.reporting, m.active.unit, m.bond)
    add('bond_median', d.state_name, m.bond.median, 'US dollars', m.bond)
    m.bond.top.forEach((x, i) => add('bond_amount_count', `${i + 1} ${x.amount}`, x.count, m.active.unit, m.bond!))
  }
  const ins = m.insurance
  if (ins) {
    if (ins.reporting !== undefined && ins.median !== undefined) {
      add('insurance_limit_reporting', d.state_name, ins.reporting, m.active.unit, ins)
      add('insurance_limit_median', d.state_name, ins.median, 'US dollars', ins)
      ;(ins.top ?? []).forEach((x, i) => add('insurance_limit_count', `${i + 1} ${x.amount}`, x.count, m.active.unit, ins))
    }
    if (ins.insurers) {
      add('insurers_distinct', d.state_name, ins.distinct_insurers ?? 0, 'insurer names', ins)
      add('insurance_expiring', `next ${e.window_days} days`, ins.expiring_90d ?? 0, 'policies', ins)
      ins.insurers.forEach((x, i) => {
        add('insurer_count', `${i + 1} ${x.name}`, x.count, 'policies', ins)
        add('insurer_share', `${i + 1} ${x.name}`, x.pct, 'percent of policies', ins)
      })
    }
  }
  if (m.flag) add('workers_comp_number_stated', d.state_name, m.flag.pct, 'percent of registrations', m.flag)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function licenseHubCsv(states: LicenseState[]): string {
  const rows = [['state', 'state_name', 'active', 'unit', 'expiring_next_90_days', 'top_class', 'top_class_share_pct', 'as_of', 'pulled_at']]
  for (const d of states) rows.push([d.state, d.state_name, d.metrics.active.value, d.board.unit, d.metrics.expiring.total, d.metrics.active.classes[0].label, d.metrics.active.classes[0].pct, d.as_of, d.pulled_at].map(String))
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

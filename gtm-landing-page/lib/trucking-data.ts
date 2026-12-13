import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Per-state trucking numbers for /data/trucking/<state> (MAX-738). The JSON files in content/data/trucking/<st>.json are
 * written by the Maxionlabs ops repo script _system/scripts/seo_trucking_state_data.py from FMCSA open data. Every number
 * on a page is read from one of them, never typed (test/data-trucking.test.tsx).
 */

export type Prov = { datasets: string[]; query: string; pulled_at: string }
export type MonthCount = { month: string; count: number }
export type Series = { months: MonthCount[]; last_full_month: MonthCount; total: number }
export type InsurerRow = { insurer: string; filings: number; pct: number }
export type LosingRow = { insurer: string; ended: number; left: number }
export type Band = { band: string; count: number; pct: number }

export type TruckingState = {
  state: string
  state_name: string
  pulled_at: string
  last_full_month: string
  rank_by_active_carriers: number
  states_ranked: number
  metrics: {
    active_carriers: Prov & { value: number; share_of_us_pct: number; us_total: number }
    new_carriers: Prov & Series & { with_mc_docket: Series }
    insurer_share: Prov & { total_filings: number; carriers: number; distinct_insurers: number; top: InsurerRow[] }
    ended_filings: Prov & {
      month: string
      ended: number
      cancelled: number
      replaced: number
      name_change: number
      replaced_same_insurer: number
      replaced_other_insurer: number
      cancelled_insured_elsewhere: number
      cancelled_no_active_filing: number
      left_insurer: number
      top_losing: LosingRow[]
    }
    suspensions: Prov & { month: string; carriers: number }
    fleet_mix: Prov & { total: number; bands: Band[] }
  }
}

export const TRUCKING_PATH = '/data/trucking'

let cache: TruckingState[] | null = null

/** Every state file, ranked by active carriers (rank 1 first). Files starting with "_" (run metadata) are skipped. */
export function truckingStates(): TruckingState[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/trucking')
  cache = readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TruckingState)
    .sort((a, b) => a.rank_by_active_carriers - b.rank_by_active_carriers)
  return cache
}

export function truckingState(code: string): TruckingState | undefined {
  return truckingStates().find((s) => s.state.toLowerCase() === code.toLowerCase())
}

export const statePath = (code: string) => `${TRUCKING_PATH}/${code.toLowerCase()}`
export const csvPath = (code: string) => `${TRUCKING_PATH}/${code.toLowerCase()}.csv`

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/** "2026-11" to "November 2026". */
export const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`
/** "2026-11" to "Nov 26" (chart axis). */
export const monthShort = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1].slice(0, 3)} ${ym.slice(2, 4)}`

/** One CSV per state: every number on the page, one row each, with the dataset ids and pull time. No semicolons or dashes in cells. */
export function csvFor(d: TruckingState): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'pulled_at']]
  const add = (metric: string, detail: string, value: number, unit: string, p: Prov) =>
    rows.push([metric, detail, value, unit, p.datasets.join(' '), p.pulled_at])
  add('active_carriers', d.state_name, m.active_carriers.value, 'carriers', m.active_carriers)
  add('active_carriers_us_total', 'United States', m.active_carriers.us_total, 'carriers', m.active_carriers)
  add('active_carriers_rank', `of ${d.states_ranked} states`, d.rank_by_active_carriers, 'rank', m.active_carriers)
  for (const x of m.new_carriers.months) add('new_carriers', x.month, x.count, 'carrier records', m.new_carriers)
  for (const x of m.new_carriers.with_mc_docket.months) add('new_carriers_with_mc_docket', x.month, x.count, 'carrier records', m.new_carriers)
  m.insurer_share.top.forEach((x, i) => {
    add('insurer_filings', `${i + 1} ${x.insurer}`, x.filings, 'filings', m.insurer_share)
    add('insurer_share', `${i + 1} ${x.insurer}`, x.pct, 'percent of liability filings', m.insurer_share)
  })
  add('liability_filings_total', d.state_name, m.insurer_share.total_filings, 'filings', m.insurer_share)
  const e = m.ended_filings
  for (const k of ['ended', 'cancelled', 'replaced', 'name_change', 'replaced_same_insurer', 'replaced_other_insurer', 'cancelled_insured_elsewhere', 'cancelled_no_active_filing', 'left_insurer'] as const)
    add(`ended_${k}`, e.month, e[k], 'filings', e)
  e.top_losing.forEach((x, i) => {
    add('ended_by_insurer', `${i + 1} ${x.insurer}`, x.ended, 'filings', e)
    add('left_by_insurer', `${i + 1} ${x.insurer}`, x.left, 'filings', e)
  })
  add('authority_suspension_notices', m.suspensions.month, m.suspensions.carriers, 'carriers', m.suspensions)
  for (const b of m.fleet_mix.bands) {
    add('fleet_band_carriers', `${b.band} power units`, b.count, 'carriers', m.fleet_mix)
    add('fleet_band_share', `${b.band} power units`, b.pct, 'percent of active carriers', m.fleet_mix)
  }
  const cell = (v: string | number) => {
    const s = String(v)
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function hubCsv(states: TruckingState[]): string {
  const rows = [['state', 'state_name', 'rank', 'active_carriers', 'new_carrier_records_last_full_month', 'top_insurer', 'top_insurer_share_pct', 'liability_filings_ended_last_full_month', 'last_full_month', 'pulled_at']]
  for (const d of states)
    rows.push([d.state, d.state_name, d.rank_by_active_carriers, d.metrics.active_carriers.value, d.metrics.new_carriers.last_full_month.count, d.metrics.insurer_share.top[0].insurer, d.metrics.insurer_share.top[0].pct, d.metrics.ended_filings.ended, d.last_full_month, d.pulled_at].map(String))
  const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

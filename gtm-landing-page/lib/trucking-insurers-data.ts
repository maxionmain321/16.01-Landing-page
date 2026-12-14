import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Per-insurer trucking numbers for /data/trucking-insurers/<slug> (MAX-738). The JSON files in
 * content/data/trucking-insurers/<slug>.json are written by the Maxionlabs ops repo script _system/scripts/seo_trucking_insurer_data.py
 * from FMCSA open data. Every number on a page is read from one of them, never typed (test/data-trucking-insurers.test.tsx).
 * With no JSON file there is no hub and no page: the family appears when its first file does (the ops drip publisher).
 */

export type Prov = { datasets: string[]; query: string; pulled_at: string }
export type Band = { band: string; count: number; pct: number }
export type StateRow = { state: string; state_name: string; carriers: number; state_filings: number; pct: number }
export type NamedCount = { insurer: string; count: number }
export type MonthRow = { month: string; ended: number; cancelled: number; replaced: number }

export type TruckingInsurer = {
  slug: string
  insurer: string
  legal_names: string[]
  pulled_at: string
  last_full_month: string
  rank_by_carriers: number
  insurers_ranked: number
  metrics: {
    carriers_insured: Prov & { value: number; us_filings: number; share_of_us_pct: number; distinct_insurers: number }
    states: Prov & { total_states: number; top: StateRow[]; top3_carriers: number; top3_pct: number }
    fleet_mix: Prov & { total: number; bands: Band[] }
    ended_filings: Prov & {
      month: string
      ended: number
      cancelled: number
      replaced: number
      name_change: number
      replaced_same_insurer: number
      replaced_other_insurer: number
      replaced_no_active_filing: number
      cancelled_insured_elsewhere: number
      cancelled_no_active_filing: number
      destinations: NamedCount[]
      destinations_multiple: number
      won: { total: number; sources: NamedCount[] }
    }
    trend: Prov & { months: MonthRow[]; total: number; dense_from: string }
  }
}

export const INSURERS_PATH = '/data/trucking-insurers'

let cache: TruckingInsurer[] | null = null

/** Every insurer file, ranked by carriers insured (rank 1 first). Files starting with "_" (run metadata) are skipped. */
export function truckingInsurers(): TruckingInsurer[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/trucking-insurers')
  // No folder (or no insurer file) yet means no hub and no insurer pages (seo_drip_publish.py adds them one at a time).
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TruckingInsurer)
    .sort((a, b) => a.rank_by_carriers - b.rank_by_carriers)
  return cache
}

export function truckingInsurer(slug: string): TruckingInsurer | undefined {
  return truckingInsurers().find((s) => s.slug === slug)
}

export const insurerPath = (slug: string) => `${INSURERS_PATH}/${slug}`
export const insurerCsvPath = (slug: string) => `${INSURERS_PATH}/${slug}.csv`

const cell = (v: string | number) => {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** One CSV per insurer: every number on the page, one row each, with the dataset ids and pull time. No semicolons or dashes in cells. */
export function insurerCsvFor(d: TruckingInsurer): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'pulled_at']]
  const add = (metric: string, detail: string, value: number, unit: string, p: Prov) =>
    rows.push([metric, detail, value, unit, p.datasets.join(' '), p.pulled_at])
  add('carriers_insured', d.insurer, m.carriers_insured.value, 'carriers', m.carriers_insured)
  add('us_liability_filings', 'United States', m.carriers_insured.us_filings, 'filings', m.carriers_insured)
  add('share_of_us_filings', d.insurer, m.carriers_insured.share_of_us_pct, 'percent of liability filings', m.carriers_insured)
  add('rank_by_carriers', `of ${d.insurers_ranked} insurer names`, d.rank_by_carriers, 'rank', m.carriers_insured)
  add('states_with_carriers', d.insurer, m.states.total_states, 'states', m.states)
  m.states.top.forEach((x, i) => {
    add('state_carriers', `${i + 1} ${x.state_name}`, x.carriers, 'carriers', m.states)
    add('state_filings_all_insurers', `${i + 1} ${x.state_name}`, x.state_filings, 'filings', m.states)
    add('state_share', `${i + 1} ${x.state_name}`, x.pct, 'percent of liability filings in the state', m.states)
  })
  add('top3_states_share_of_book', d.insurer, m.states.top3_pct, 'percent of its carriers', m.states)
  for (const b of m.fleet_mix.bands) {
    add('fleet_band_carriers', `${b.band} power units`, b.count, 'carriers', m.fleet_mix)
    add('fleet_band_share', `${b.band} power units`, b.pct, 'percent of its active carriers', m.fleet_mix)
  }
  const e = m.ended_filings
  for (const k of ['ended', 'cancelled', 'replaced', 'name_change', 'replaced_same_insurer', 'replaced_other_insurer', 'replaced_no_active_filing', 'cancelled_insured_elsewhere', 'cancelled_no_active_filing', 'destinations_multiple'] as const)
    add(`ended_${k}`, e.month, e[k], 'filings', e)
  e.destinations.forEach((x, i) => add('moved_to', `${i + 1} ${x.insurer}`, x.count, 'carriers', e))
  add('won_from_other_insurers', e.month, e.won.total, 'carriers', e)
  e.won.sources.forEach((x, i) => add('won_from', `${i + 1} ${x.insurer}`, x.count, 'carriers', e))
  for (const x of m.trend.months) add('filings_ended_by_month', String(x.month), x.ended, 'filings', m.trend)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function insurersHubCsv(list: TruckingInsurer[]): string {
  const rows = [['slug', 'insurer', 'rank', 'carriers_insured', 'share_of_us_liability_filings_pct', 'top_state', 'top_state_carriers', 'filings_ended_last_full_month', 'last_full_month', 'pulled_at']]
  for (const d of list)
    rows.push([d.slug, d.insurer, d.rank_by_carriers, d.metrics.carriers_insured.value, d.metrics.carriers_insured.share_of_us_pct, d.metrics.states.top[0].state_name, d.metrics.states.top[0].carriers, d.metrics.ended_filings.ended, d.last_full_month, d.pulled_at].map(String))
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const monthOf = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`

/**
 * The five per-insurer numbers /statistics lists (Fable 5.2 on MAX-738, 2026-12-14), keyed by JSON path. One shared constant, so a
 * label always names its population (and the month, for ended filings). Fleet mix and trend are left out: different denominators.
 */
export const INSURER_STAT_LABELS: Record<string, (d: TruckingInsurer) => string> = {
  'metrics.carriers_insured.value': (d) => `For-hire trucking carriers with an active liability filing from ${d.insurer}`,
  'metrics.carriers_insured.share_of_us_pct': (d) => `Share of active US liability filings held by ${d.insurer}`,
  'metrics.states.total_states': (d) => `States and DC where ${d.insurer} has at least one insured carrier`,
  'metrics.states.top3_pct': (d) => `Share of ${d.insurer}'s insured carriers based in its top 3 states`,
  'metrics.ended_filings.ended': (d) => `Liability filings with ${d.insurer} that ended in ${monthOf(d.metrics.ended_filings.month)}`,
}

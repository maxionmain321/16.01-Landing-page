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

/** Set on an insurer JSON by the generator when its legal entity name belongs to an insurance group page. verified = a state insurance department document shows its NAIC group code. */
export type InsurerGroupRef = { slug: string; name: string; naic_group_code: string | null; verified: boolean }

export type TruckingInsurer = {
  kind?: undefined
  group?: InsurerGroupRef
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

export type GroupEntity = {
  name: string
  slug: string | null
  naic_company_code: string
  carriers: number
  states: number
  top_state: string
  top_state_name: string
  top_state_carriers: number
  share_of_group_pct: number
  sources: { label: string; url: string }[]
}
export type GroupUnverified = { name: string; slug: string | null; carriers: number }

/** One insurance group page (/data/trucking-insurers/progressive): carriers deduped by USDOT across entities whose NAIC group code a state insurance department document shows. */
export type TruckingGroup = {
  kind: 'group'
  slug: string
  group: string
  naic_group_code: string
  pulled_at: string
  last_full_month: string
  verified_on: string
  scope_note?: string
  rank_if_one_insurer: number
  insurers_ranked: number
  entities: GroupEntity[]
  unverified: GroupUnverified[]
  metrics: {
    carriers_insured: Prov & { value: number; entity_count: number; multi_entity_carriers: number; us_filings: number; share_of_us_pct: number; distinct_insurers: number }
    states: Prov & { total_states: number; top: StateRow[]; top3_carriers: number; top3_pct: number }
    fleet_mix: Prov & { total: number; bands: Band[] }
    ended_filings: Prov & {
      month: string
      ended: number
      cancelled: number
      replaced: number
      cancelled_still_in_group: number
      cancelled_insured_elsewhere: number
      cancelled_no_active_filing: number
      replaced_same_entity: number
      replaced_switched_within_group: number
      replaced_left_group: number
      replaced_no_active_filing: number
      destinations: NamedCount[]
      destinations_multiple: number
      won: { total: number; sources: NamedCount[] }
    }
    trend: Prov & { months: MonthRow[]; total: number; dense_from: string }
  }
}

export const INSURERS_PATH = '/data/trucking-insurers'

let cache: TruckingInsurer[] | null = null
let groupCache: TruckingGroup[] | null = null

function readAll(): (TruckingInsurer | TruckingGroup)[] {
  const dir = join(process.cwd(), 'content/data/trucking-insurers')
  // No folder (or no insurer file) yet means no hub and no insurer pages (seo_drip_publish.py adds them one at a time).
  return (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TruckingInsurer | TruckingGroup)
}

/** Every insurer file, ranked by carriers insured (rank 1 first). Files starting with "_" (run metadata) and group files are skipped. */
export function truckingInsurers(): TruckingInsurer[] {
  if (cache) return cache
  cache = (readAll().filter((d) => d.kind !== 'group') as TruckingInsurer[]).sort((a, b) => a.rank_by_carriers - b.rank_by_carriers)
  return cache
}

/** Insurance group files (kind "group"), most carriers first. A group page never exists without at least one insurer page (the hub). */
export function truckingGroups(): TruckingGroup[] {
  if (groupCache) return groupCache
  groupCache = (readAll().filter((d) => d.kind === 'group') as TruckingGroup[]).sort((a, b) => b.metrics.carriers_insured.value - a.metrics.carriers_insured.value || a.slug.localeCompare(b.slug))
  return groupCache
}

export function truckingGroup(slug: string): TruckingGroup | undefined {
  return truckingGroups().find((g) => g.slug === slug)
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
  const rows = [['slug', 'insurer', 'rank', 'group', 'carriers_insured', 'share_of_us_liability_filings_pct', 'top_state', 'top_state_carriers', 'filings_ended_last_full_month', 'last_full_month', 'pulled_at']]
  for (const d of list)
    rows.push([d.slug, d.insurer, d.rank_by_carriers, d.group?.verified ? `${d.group.name} (NAIC group ${d.group.naic_group_code})` : '', d.metrics.carriers_insured.value, d.metrics.carriers_insured.share_of_us_pct, d.metrics.states.top[0].state_name, d.metrics.states.top[0].carriers, d.metrics.ended_filings.ended, d.last_full_month, d.pulled_at].map(String))
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export const groupPath = (slug: string) => `${INSURERS_PATH}/${slug}`

/** One CSV per insurance group, same layout as an insurer CSV plus the entity table. */
export function groupCsvFor(d: TruckingGroup): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'pulled_at']]
  const add = (metric: string, detail: string, value: number, unit: string, p: Prov) =>
    rows.push([metric, detail, value, unit, p.datasets.join(' '), p.pulled_at])
  add('carriers_insured_deduped', d.group, m.carriers_insured.value, 'carriers', m.carriers_insured)
  add('entities_counted', d.group, m.carriers_insured.entity_count, 'legal entities', m.carriers_insured)
  add('carriers_on_two_or_more_entities', d.group, m.carriers_insured.multi_entity_carriers, 'carriers', m.carriers_insured)
  add('us_liability_filings', 'United States', m.carriers_insured.us_filings, 'filings', m.carriers_insured)
  add('share_of_us_filings', d.group, m.carriers_insured.share_of_us_pct, 'percent of liability filings', m.carriers_insured)
  add('rank_if_one_insurer', `of ${d.insurers_ranked} insurer names`, d.rank_if_one_insurer, 'rank', m.carriers_insured)
  d.entities.forEach((x, i) => {
    add('entity_carriers', `${i + 1} ${x.name} (NAIC ${x.naic_company_code})`, x.carriers, 'carriers', m.carriers_insured)
    add('entity_share_of_group', `${i + 1} ${x.name}`, x.share_of_group_pct, 'percent of group carriers', m.carriers_insured)
  })
  d.unverified.forEach((x, i) => add('named_not_counted_carriers', `${i + 1} ${x.name}`, x.carriers, 'carriers', m.carriers_insured))
  add('states_with_carriers', d.group, m.states.total_states, 'states', m.states)
  m.states.top.forEach((x, i) => {
    add('state_carriers', `${i + 1} ${x.state_name}`, x.carriers, 'carriers', m.states)
    add('state_filings_all_insurers', `${i + 1} ${x.state_name}`, x.state_filings, 'filings', m.states)
    add('state_share', `${i + 1} ${x.state_name}`, x.pct, 'percent of liability filings in the state', m.states)
  })
  add('top3_states_share_of_book', d.group, m.states.top3_pct, 'percent of its carriers', m.states)
  for (const b of m.fleet_mix.bands) {
    add('fleet_band_carriers', `${b.band} power units`, b.count, 'carriers', m.fleet_mix)
    add('fleet_band_share', `${b.band} power units`, b.pct, 'percent of its active carriers', m.fleet_mix)
  }
  const e = m.ended_filings
  for (const k of ['ended', 'cancelled', 'replaced', 'cancelled_still_in_group', 'cancelled_insured_elsewhere', 'cancelled_no_active_filing', 'replaced_same_entity', 'replaced_switched_within_group', 'replaced_left_group', 'replaced_no_active_filing', 'destinations_multiple'] as const)
    add(`ended_${k}`, e.month, e[k], 'carriers', e)
  e.destinations.forEach((x, i) => add('moved_to', `${i + 1} ${x.insurer}`, x.count, 'carriers', e))
  add('won_from_other_insurers', e.month, e.won.total, 'carriers', e)
  e.won.sources.forEach((x, i) => add('won_from', `${i + 1} ${x.insurer}`, x.count, 'carriers', e))
  for (const x of m.trend.months) add('filings_ended_by_month', String(x.month), x.ended, 'carriers', m.trend)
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
  'metrics.states.top3_pct': (d) => `Share of ${d.insurer}'s insured carriers based in the 3 states where it has the most carriers`,
  'metrics.ended_filings.ended': (d) => `Liability filings with ${d.insurer} that ended in ${monthOf(d.metrics.ended_filings.month)}`,
}

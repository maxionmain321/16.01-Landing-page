import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Per-state employee benefits numbers for /data/employee-benefits/<state> (MAX-738). The JSON files in
 * content/data/employee-benefits/<st>.json are written by the Maxionlabs ops repo script
 * _system/scripts/seo_benefits_state_data.py from the DOL EFAST2 Form 5500 bulk files. Every number on a page is read from one of
 * them, never typed (test/data-employee-benefits.test.tsx).
 */

export type Prov = { datasets: string[]; plan_year: number; query: string; pulled_at: string; data_through: string }
export type Yoy = { current: number; prior: number; change: number; change_pct: number | null }
export type Band = { band: string; count: number; pct: number }
export type MonthRow = { month: number; count: number; pct: number }
export type CarrierRow = { carrier: string; plans: number; persons: number }

export type BenefitsState = {
  state: string
  state_name: string
  pulled_at: string
  plan_year: number
  prior_plan_year: number
  data_through: string
  rank_by_welfare_plans: number
  states_ranked: number
  metrics: {
    welfare_plans: Prov & { value: number; health_plans: number; share_of_us_pct: number; us_total: number; yoy: Yoy; prior_datasets: string[] }
    size_bands: Prov & { total: number; bands: Band[]; median_participants: number | null }
    renewal_months: Prov & { months: MonthRow[]; total: number; peak_month: number; peak_pct: number; peak_count: number }
    carriers: Prov & { plans_with_schedule_a: number; distinct_carriers: number; persons_rows_excluded: number; by_plans: CarrierRow[]; by_persons: CarrierRow[] }
    broker_compensation: Prov & {
      plans_with_schedule_a: number
      plans_reporting: number
      share_reporting_pct: number
      excluded_implausible_plans: number
      total_commissions: number
      total_fees: number
      total: number
      median_per_reporting_plan: number | null
      denominator: string
      prior: { plans_with_schedule_a: number; total: number; share_reporting_pct: number }
      yoy_total: Yoy
      yoy_plans_with_schedule_a: Yoy
      prior_datasets: string[]
    }
  }
}

export const BENEFITS_PATH = '/data/employee-benefits'

let cache: BenefitsState[] | null = null

/** Every state file, ranked by welfare plans filing (rank 1 first). Files starting with "_" (run metadata) are skipped. */
export function benefitsStates(): BenefitsState[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/employee-benefits')
  // No folder (or no state file) yet means no hub and no state pages: the family appears when its first JSON file does (seo_drip_publish.py).
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as BenefitsState)
    .sort((a, b) => a.rank_by_welfare_plans - b.rank_by_welfare_plans)
  return cache
}

export function benefitsState(code: string): BenefitsState | undefined {
  return benefitsStates().find((s) => s.state.toLowerCase() === code.toLowerCase())
}

export const benefitsStatePath = (code: string) => `${BENEFITS_PATH}/${code.toLowerCase()}`
export const benefitsCsvPath = (code: string) => `${BENEFITS_PATH}/${code.toLowerCase()}.csv`

export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const monthName = (m: number) => MONTH_NAMES[m - 1]
/** "2026-11-24" to "November 24, 2026". */
export const longDate = (iso: string) => `${MONTH_NAMES[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`

export const cell = (v: string | number) => {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** One CSV per state: every number on the page, one row each, with dataset ids, plan year, data cut-off and pull time. No semicolons or dashes in cells. */
export function benefitsCsvFor(d: BenefitsState): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'plan_year', 'data_through', 'pulled_at']]
  const add = (metric: string, detail: string, value: number | null, unit: string, p: Prov, datasets = p.datasets) =>
    rows.push([metric, detail, value === null ? '' : value, unit, datasets.join(' '), p.plan_year, p.data_through, p.pulled_at])
  const W = m.welfare_plans
  add('welfare_plans', d.state_name, W.value, 'plans', W)
  add('welfare_plans_health', d.state_name, W.health_plans, 'plans', W)
  add('welfare_plans_us_total', 'United States', W.us_total, 'plans', W)
  add('welfare_plans_rank', `of ${d.states_ranked} states`, d.rank_by_welfare_plans, 'rank', W)
  add('welfare_plans_prior_year', String(d.prior_plan_year), W.yoy.prior, 'plans', W, W.prior_datasets)
  if (W.yoy.change_pct !== null) add('welfare_plans_change', `${d.prior_plan_year} to ${d.plan_year}`, W.yoy.change_pct, 'percent', W)
  for (const b of m.size_bands.bands) {
    add('size_band_plans', `${b.band} participants`, b.count, 'plans', m.size_bands)
    add('size_band_share', `${b.band} participants`, b.pct, 'percent of plans', m.size_bands)
  }
  add('median_participants', d.state_name, m.size_bands.median_participants, 'participants', m.size_bands)
  for (const x of m.renewal_months.months) {
    add('renewal_month_plans', MONTH_NAMES[x.month - 1], x.count, 'plans', m.renewal_months)
    add('renewal_month_share', MONTH_NAMES[x.month - 1], x.pct, 'percent of plans', m.renewal_months)
  }
  m.carriers.by_plans.forEach((x, i) => {
    add('carrier_by_plans', `${i + 1} ${x.carrier}`, x.plans, 'plans', m.carriers)
    add('carrier_by_plans_persons', `${i + 1} ${x.carrier}`, x.persons, 'persons covered', m.carriers)
  })
  m.carriers.by_persons.forEach((x, i) => {
    add('carrier_by_persons', `${i + 1} ${x.carrier}`, x.persons, 'persons covered', m.carriers)
    add('carrier_by_persons_plans', `${i + 1} ${x.carrier}`, x.plans, 'plans', m.carriers)
  })
  add('plans_with_schedule_a', d.state_name, m.carriers.plans_with_schedule_a, 'plans', m.carriers)
  add('distinct_carriers', d.state_name, m.carriers.distinct_carriers, 'carrier names', m.carriers)
  const B = m.broker_compensation
  add('broker_plans_with_schedule_a', d.state_name, B.plans_with_schedule_a, 'plans', B)
  add('broker_plans_reporting', d.state_name, B.plans_reporting, 'plans', B)
  add('broker_share_reporting', d.state_name, B.share_reporting_pct, 'percent of plans with a Schedule A', B)
  add('broker_total_commissions', d.state_name, B.total_commissions, 'US dollars', B)
  add('broker_total_fees', d.state_name, B.total_fees, 'US dollars', B)
  add('broker_total', d.state_name, B.total, 'US dollars', B)
  add('broker_median_per_reporting_plan', d.state_name, B.median_per_reporting_plan, 'US dollars', B)
  add('broker_excluded_implausible_plans', d.state_name, B.excluded_implausible_plans, 'plans', B)
  add('broker_total_prior_year', String(d.prior_plan_year), B.yoy_total.prior, 'US dollars', B, B.prior_datasets)
  if (B.yoy_total.change_pct !== null) add('broker_total_change', `${d.prior_plan_year} to ${d.plan_year}`, B.yoy_total.change_pct, 'percent', B)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function benefitsHubCsv(states: BenefitsState[]): string {
  const rows = [['state', 'state_name', 'rank', 'welfare_plans', 'peak_renewal_month', 'peak_renewal_share_pct', 'share_reporting_broker_pay_pct', 'median_broker_pay_usd', 'top_carrier_by_plans', 'top_carrier_plans', 'plan_year', 'data_through', 'pulled_at']]
  for (const d of states) {
    const m = d.metrics
    rows.push([d.state, d.state_name, d.rank_by_welfare_plans, m.welfare_plans.value, MONTH_NAMES[m.renewal_months.peak_month - 1], m.renewal_months.peak_pct, m.broker_compensation.share_reporting_pct, m.broker_compensation.median_per_reporting_plan ?? '', m.carriers.by_plans[0].carrier, m.carriers.by_plans[0].plans, d.plan_year, d.data_through, d.pulled_at].map(String))
  }
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

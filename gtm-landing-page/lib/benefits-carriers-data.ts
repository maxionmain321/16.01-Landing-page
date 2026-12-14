import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cell, MONTH_NAMES, type Prov, type Yoy, type Band, type MonthRow } from '@/lib/benefits-data'

/**
 * Per-carrier numbers for /data/benefits-carriers/<carrier> (MAX-738). The JSON files in content/data/benefits-carriers/<slug>.json
 * are written by the ops repo script _system/scripts/seo_benefits_carrier_industry_data.py from the DOL EFAST2 Form 5500 and
 * Schedule A bulk files. Every number on a page is read from one of them, never typed (test/data-benefits-carriers.test.tsx).
 */

export type StateShare = { state: string; state_name: string; plans: number; share_pct: number }

export type BenefitsCarrier = {
  carrier_key: string
  carrier_slug: string
  carrier_name: string
  pulled_at: string
  plan_year: number
  prior_plan_year: number
  data_through: string
  rank_by_plans: number
  carriers_ranked: number
  carriers_published: number
  merged_names: { name: string; rows: number }[]
  merged_name_count: number
  metrics: {
    plans: Prov & {
      value: number; persons: number; persons_rows_excluded: number; persons_per_plan: number; schedule_a_plans_us: number
      share_of_schedule_a_plans_pct: number; us_welfare_plans: number; plans_yoy: Yoy; persons_yoy: Yoy; prior_datasets: string[]
    }
    states: Prov & { total: number; states_with_plans: number; top: StateShare[]; top_share_pct: number }
    size_bands: Prov & { total: number; bands: Band[]; median_participants: number | null }
    renewal_months: Prov & { months: MonthRow[]; total: number; peak_month: number; peak_pct: number; peak_count: number }
    broker_compensation: Prov & {
      plans_with_schedule_a: number; plans_reporting: number; share_reporting_pct: number; excluded_implausible_plans: number
      total_commissions: number; total_fees: number; total: number; median_per_reporting_plan: number | null; denominator: string
      prior: { plans_with_schedule_a: number; total: number; share_reporting_pct: number }; yoy_total: Yoy; prior_datasets: string[]
    }
  }
}

export const CARRIERS_PATH = '/data/benefits-carriers'
export const carrierPath = (slug: string) => `${CARRIERS_PATH}/${slug}`
export const carrierCsvPath = (slug: string) => `${CARRIERS_PATH}/${slug}.csv`

let cache: BenefitsCarrier[] | null = null

/** Every carrier file, ranked by plans (rank 1 first). No folder or no file means no hub and no carrier page: the family appears with its first JSON file (seo_drip_publish.py). */
export function benefitsCarriers(): BenefitsCarrier[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/benefits-carriers')
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as BenefitsCarrier)
    .sort((a, b) => a.rank_by_plans - b.rank_by_plans)
  return cache
}

export const benefitsCarrier = (slug: string) => benefitsCarriers().find((c) => c.carrier_slug === slug)

/** One CSV per carrier: every number on the page, one row each, with dataset ids, plan year, data cut-off and pull time. No semicolons or dashes in cells. */
export function carrierCsvFor(d: BenefitsCarrier): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'plan_year', 'data_through', 'pulled_at']]
  const add = (metric: string, detail: string, value: number | null, unit: string, p: Prov, datasets = p.datasets) =>
    rows.push([metric, detail, value === null ? '' : value, unit, datasets.join(' '), p.plan_year, p.data_through, p.pulled_at])
  const P = m.plans
  add('carrier_plans', d.carrier_name, P.value, 'plans', P)
  add('carrier_persons_covered', d.carrier_name, P.persons, 'persons covered', P)
  add('carrier_persons_per_plan', d.carrier_name, P.persons_per_plan, 'persons covered per plan', P)
  add('carrier_rank_by_plans', `of ${d.carriers_ranked} carrier names`, d.rank_by_plans, 'rank', P)
  add('schedule_a_plans_us', 'United States', P.schedule_a_plans_us, 'plans', P)
  add('carrier_share_of_schedule_a_plans', d.carrier_name, P.share_of_schedule_a_plans_pct, 'percent of plans with a Schedule A', P)
  add('carrier_plans_prior_year', String(d.prior_plan_year), P.plans_yoy.prior, 'plans', P, P.prior_datasets)
  if (P.plans_yoy.change_pct !== null) add('carrier_plans_change', `${d.prior_plan_year} to ${d.plan_year}`, P.plans_yoy.change_pct, 'percent', P)
  add('carrier_persons_prior_year', String(d.prior_plan_year), P.persons_yoy.prior, 'persons covered', P, P.prior_datasets)
  if (P.persons_yoy.change_pct !== null) add('carrier_persons_change', `${d.prior_plan_year} to ${d.plan_year}`, P.persons_yoy.change_pct, 'percent', P)
  add('states_with_plans', d.carrier_name, m.states.states_with_plans, 'states', m.states)
  m.states.top.forEach((x, i) => {
    add('state_plans', `${i + 1} ${x.state_name}`, x.plans, 'plans', m.states)
    add('state_share', `${i + 1} ${x.state_name}`, x.share_pct, 'percent of carrier plans', m.states)
  })
  add('top_states_share', 'top 10 states', m.states.top_share_pct, 'percent of carrier plans', m.states)
  for (const b of m.size_bands.bands) {
    add('size_band_plans', `${b.band} participants`, b.count, 'plans', m.size_bands)
    add('size_band_share', `${b.band} participants`, b.pct, 'percent of plans', m.size_bands)
  }
  add('median_participants', d.carrier_name, m.size_bands.median_participants, 'participants', m.size_bands)
  for (const x of m.renewal_months.months) {
    add('renewal_month_plans', MONTH_NAMES[x.month - 1], x.count, 'plans', m.renewal_months)
    add('renewal_month_share', MONTH_NAMES[x.month - 1], x.pct, 'percent of plans', m.renewal_months)
  }
  const B = m.broker_compensation
  add('broker_plans_with_schedule_a', d.carrier_name, B.plans_with_schedule_a, 'plans', B)
  add('broker_plans_reporting', d.carrier_name, B.plans_reporting, 'plans', B)
  add('broker_share_reporting', d.carrier_name, B.share_reporting_pct, 'percent of plans with a contract from this carrier', B)
  add('broker_total_commissions', d.carrier_name, B.total_commissions, 'US dollars', B)
  add('broker_total_fees', d.carrier_name, B.total_fees, 'US dollars', B)
  add('broker_total', d.carrier_name, B.total, 'US dollars', B)
  add('broker_median_per_reporting_plan', d.carrier_name, B.median_per_reporting_plan, 'US dollars', B)
  add('broker_excluded_implausible_plans', d.carrier_name, B.excluded_implausible_plans, 'plans', B)
  add('broker_total_prior_year', String(d.prior_plan_year), B.yoy_total.prior, 'US dollars', B, B.prior_datasets)
  if (B.yoy_total.change_pct !== null) add('broker_total_change', `${d.prior_plan_year} to ${d.plan_year}`, B.yoy_total.change_pct, 'percent', B)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function carriersHubCsv(list: BenefitsCarrier[]): string {
  const rows = [['carrier', 'slug', 'rank', 'plans', 'persons_covered', 'plans_change_pct', 'top_state', 'top_state_share_pct', 'share_reporting_broker_pay_pct', 'median_broker_pay_usd', 'plan_year', 'data_through', 'pulled_at']]
  for (const d of list) {
    const m = d.metrics
    rows.push([d.carrier_name, d.carrier_slug, d.rank_by_plans, m.plans.value, m.plans.persons, m.plans.plans_yoy.change_pct ?? '', m.states.top[0].state_name, m.states.top[0].share_pct, m.broker_compensation.share_reporting_pct, m.broker_compensation.median_per_reporting_plan ?? '', d.plan_year, d.data_through, d.pulled_at].map(String))
  }
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cell, MONTH_NAMES, type Prov, type Yoy, type Band, type MonthRow, type CarrierRow } from '@/lib/benefits-data'
import type { StateShare } from '@/lib/benefits-carriers-data'

/**
 * Per-industry (2-digit NAICS sector) numbers for /data/employee-benefits/industry/<sector> (MAX-738). The JSON files in
 * content/data/benefits-industry/<slug>.json are written by _system/scripts/seo_benefits_carrier_industry_data.py from the DOL EFAST2
 * Form 5500 and Schedule A bulk files. Every number on a page is read from one of them (test/data-benefits-industry.test.tsx).
 */

export type BenefitsIndustry = {
  sector: string
  sector_name: string
  sector_slug: string
  /** A short sector name for titles and headings, e.g. "Professional and technical services". */
  sector_short: string
  pulled_at: string
  plan_year: number
  prior_plan_year: number
  data_through: string
  rank_by_welfare_plans: number
  sectors_ranked: number
  sectors_published: number
  metrics: {
    welfare_plans: Prov & { value: number; health_plans: number; share_of_classified_pct: number; classified_total: number; us_total: number; yoy: Yoy; prior_datasets: string[] }
    states: Prov & { total: number; states_with_plans: number; top: StateShare[]; top_share_pct: number }
    size_bands: Prov & { total: number; bands: Band[]; median_participants: number | null }
    renewal_months: Prov & { months: MonthRow[]; total: number; peak_month: number; peak_pct: number; peak_count: number }
    carriers: Prov & { plans_with_schedule_a: number; distinct_carriers: number; persons_rows_excluded: number; by_plans: CarrierRow[]; by_persons: CarrierRow[] }
    broker_compensation: Prov & {
      plans_with_schedule_a: number; plans_reporting: number; share_reporting_pct: number; excluded_implausible_plans: number
      total_commissions: number; total_fees: number; total: number; median_per_reporting_plan: number | null; denominator: string
      prior: { plans_with_schedule_a: number; total: number; share_reporting_pct: number }; yoy_total: Yoy; yoy_plans_with_schedule_a: Yoy; prior_datasets: string[]
    }
  }
}

export const INDUSTRY_PATH = '/data/employee-benefits/industry'
export const industryPath = (slug: string) => `${INDUSTRY_PATH}/${slug}`
export const industryCsvPath = (slug: string) => `${INDUSTRY_PATH}/${slug}.csv`

let cache: BenefitsIndustry[] | null = null

/** Every sector file, ranked by plans (rank 1 first). No folder or no file means no hub and no industry page (seo_drip_publish.py adds them one at a time). */
export function benefitsIndustries(): BenefitsIndustry[] {
  if (cache) return cache
  const dir = join(process.cwd(), 'content/data/benefits-industry')
  cache = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as BenefitsIndustry)
    .sort((a, b) => a.rank_by_welfare_plans - b.rank_by_welfare_plans)
  return cache
}

export const benefitsIndustry = (slug: string) => benefitsIndustries().find((s) => s.sector_slug === slug)

export function industryCsvFor(d: BenefitsIndustry): string {
  const m = d.metrics
  const rows: (string | number)[][] = [['metric', 'detail', 'value', 'unit', 'datasets', 'plan_year', 'data_through', 'pulled_at']]
  const add = (metric: string, detail: string, value: number | null, unit: string, p: Prov, datasets = p.datasets) =>
    rows.push([metric, detail, value === null ? '' : value, unit, datasets.join(' '), p.plan_year, p.data_through, p.pulled_at])
  const W = m.welfare_plans
  add('welfare_plans', d.sector_name, W.value, 'plans', W)
  add('welfare_plans_health', d.sector_name, W.health_plans, 'plans', W)
  add('welfare_plans_classified_total', 'plans with a usable industry code', W.classified_total, 'plans', W)
  add('welfare_plans_share_of_classified', d.sector_name, W.share_of_classified_pct, 'percent of classified plans', W)
  add('welfare_plans_rank', `of ${d.sectors_ranked} sectors`, d.rank_by_welfare_plans, 'rank', W)
  add('welfare_plans_prior_year', String(d.prior_plan_year), W.yoy.prior, 'plans', W, W.prior_datasets)
  if (W.yoy.change_pct !== null) add('welfare_plans_change', `${d.prior_plan_year} to ${d.plan_year}`, W.yoy.change_pct, 'percent', W)
  add('states_with_plans', d.sector_name, m.states.states_with_plans, 'states', m.states)
  m.states.top.forEach((x, i) => {
    add('state_plans', `${i + 1} ${x.state_name}`, x.plans, 'plans', m.states)
    add('state_share', `${i + 1} ${x.state_name}`, x.share_pct, 'percent of sector plans', m.states)
  })
  add('top_states_share', 'top 10 states', m.states.top_share_pct, 'percent of sector plans', m.states)
  for (const b of m.size_bands.bands) {
    add('size_band_plans', `${b.band} participants`, b.count, 'plans', m.size_bands)
    add('size_band_share', `${b.band} participants`, b.pct, 'percent of plans', m.size_bands)
  }
  add('median_participants', d.sector_name, m.size_bands.median_participants, 'participants', m.size_bands)
  for (const x of m.renewal_months.months) {
    add('renewal_month_plans', MONTH_NAMES[x.month - 1], x.count, 'plans', m.renewal_months)
    add('renewal_month_share', MONTH_NAMES[x.month - 1], x.pct, 'percent of plans', m.renewal_months)
  }
  m.carriers.by_plans.forEach((x, i) => {
    add('carrier_by_plans', `${i + 1} ${x.carrier}`, x.plans, 'plans', m.carriers)
    add('carrier_by_plans_persons', `${i + 1} ${x.carrier}`, x.persons, 'persons covered', m.carriers)
  })
  add('plans_with_schedule_a', d.sector_name, m.carriers.plans_with_schedule_a, 'plans', m.carriers)
  add('distinct_carriers', d.sector_name, m.carriers.distinct_carriers, 'carrier names', m.carriers)
  const B = m.broker_compensation
  add('broker_plans_reporting', d.sector_name, B.plans_reporting, 'plans', B)
  add('broker_share_reporting', d.sector_name, B.share_reporting_pct, 'percent of plans with a Schedule A', B)
  add('broker_total_commissions', d.sector_name, B.total_commissions, 'US dollars', B)
  add('broker_total_fees', d.sector_name, B.total_fees, 'US dollars', B)
  add('broker_total', d.sector_name, B.total, 'US dollars', B)
  add('broker_median_per_reporting_plan', d.sector_name, B.median_per_reporting_plan, 'US dollars', B)
  add('broker_excluded_implausible_plans', d.sector_name, B.excluded_implausible_plans, 'plans', B)
  add('broker_total_prior_year', String(d.prior_plan_year), B.yoy_total.prior, 'US dollars', B, B.prior_datasets)
  if (B.yoy_total.change_pct !== null) add('broker_total_change', `${d.prior_plan_year} to ${d.plan_year}`, B.yoy_total.change_pct, 'percent', B)
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

export function industryHubCsv(list: BenefitsIndustry[]): string {
  const rows = [['sector', 'naics', 'slug', 'rank', 'welfare_plans', 'plans_change_pct', 'peak_renewal_month', 'peak_renewal_share_pct', 'share_reporting_broker_pay_pct', 'median_broker_pay_usd', 'top_carrier_by_plans', 'plan_year', 'data_through', 'pulled_at']]
  for (const d of list) {
    const m = d.metrics
    rows.push([d.sector_name, d.sector, d.sector_slug, d.rank_by_welfare_plans, m.welfare_plans.value, m.welfare_plans.yoy.change_pct ?? '', MONTH_NAMES[m.renewal_months.peak_month - 1], m.renewal_months.peak_pct, m.broker_compensation.share_reporting_pct, m.broker_compensation.median_per_reporting_plan ?? '', m.carriers.by_plans[0]?.carrier ?? '', d.plan_year, d.data_through, d.pulled_at].map(String))
  }
  return rows.map((r) => r.map(cell).join(',')).join('\n') + '\n'
}

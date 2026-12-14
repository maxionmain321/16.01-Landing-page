/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { dataPages, industryHubPage } from '@/content/data/benefits-industry'
import { benefitsIndustries, industryCsvFor, industryHubCsv, industryPath } from '@/lib/benefits-industry-data'
import { DATA_PAGES, allPages } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import { defineFamilySuite } from './helpers/data-family-suite'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/** /data/employee-benefits/industry pages (MAX-738): the shared data-family checks plus the sector-specific ones. */

const sectors = benefitsIndustries()
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

defineFamilySuite({
  label: 'benefits industry',
  hubPath: '/data/employee-benefits/industry',
  docs: sectors,
  pages: dataPages(),
  hubOf: industryHubPage,
  hubDoc: (docs) => ({ sectors: docs }),
  csvFor: industryCsvFor,
  hubCsv: industryHubCsv,
  pathOf: (d) => industryPath(d.sector_slug),
  firstFaq: (d) => `How many employee benefit plans do ${d.sector_name.charAt(0).toLowerCase() + d.sector_name.slice(1)} employers have?`,
  first100: (d) => [d.metrics.welfare_plans.value.toLocaleString('en-US'), `${d.metrics.renewal_months.peak_pct.toFixed(1)}%`, `${d.metrics.broker_compensation.share_reporting_pct.toFixed(1)}%`],
  extraAllowed: ['31', '33', '44', '45', '48', '49'],
  csvChecks: (d) => [
    ['welfare_plans', d.sector_name, d.metrics.welfare_plans.value],
    ['broker_total', d.sector_name, d.metrics.broker_compensation.total],
    ['broker_share_reporting', d.sector_name, d.metrics.broker_compensation.share_reporting_pct],
    ['renewal_month_plans', MONTHS[d.metrics.renewal_months.peak_month - 1], d.metrics.renewal_months.peak_count],
    ['state_plans', `1 ${d.metrics.states.top[0].state_name}`, d.metrics.states.top[0].plans],
  ],
  metricNames: ['welfare_plans', 'states', 'size_bands', 'renewal_months', 'carriers', 'broker_compensation'],
})

describe('benefits industry pages are registered', () => {
  it('has a hub plus one page per sector JSON file, in the sitemap list and the Markdown list', () => {
    expect(new Set(sectors.map((s) => s.sector_slug)).size).toBe(sectors.length)
    const mine = DATA_PAGES.filter((p) => p.path.startsWith('/data/employee-benefits/industry'))
    expect(mine.length).toBe(sectors.length === 0 ? 0 : sectors.length + 1)
    for (const p of mine) {
      expect(allPages().map((x) => x.path)).toContain(p.path)
      expect(MD_PATHS).toContain(p.path)
      expect(p.kind).toBe('data')
    }
  })
  it.skipIf(sectors.length === 0)('the sector plan counts add up to the classified total of the run, never above it', () => {
    const total = sectors.reduce((a, s) => a + s.metrics.welfare_plans.value, 0)
    expect(total).toBeLessThanOrEqual(sectors[0].metrics.welfare_plans.classified_total)
    for (const s of sectors) expect(s.metrics.states.total).toBe(s.metrics.welfare_plans.value)
  })
})

/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { dataPages, carriersHubPage } from '@/content/data/benefits-carriers'
import { benefitsCarriers, carrierCsvFor, carriersHubCsv, carrierPath } from '@/lib/benefits-carriers-data'
import { DATA_PAGES, allPages } from '@/lib/site-pages'
import { MD_PATHS } from '@/lib/markdown/paths'
import { defineFamilySuite } from './helpers/data-family-suite'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

/** /data/benefits-carriers pages (MAX-738): the shared data-family checks plus the carrier-specific ones. The 36 generic page checks run in test/page-best-practices.test.tsx. */

const carriers = benefitsCarriers()
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

defineFamilySuite({
  label: 'benefits carriers',
  hubPath: '/data/benefits-carriers',
  docs: carriers,
  pages: dataPages(),
  hubOf: carriersHubPage,
  hubDoc: (docs) => ({ carriers: docs }),
  csvFor: carrierCsvFor,
  hubCsv: carriersHubCsv,
  pathOf: (d) => carrierPath(d.carrier_slug),
  firstFaq: (d) => `How many employer benefit plans does ${d.carrier_name.split(' (')[0]} insure?`,
  first100: (d) => [d.metrics.plans.value.toLocaleString('en-US'), `${d.metrics.renewal_months.peak_pct.toFixed(1)}%`, `${d.metrics.broker_compensation.share_reporting_pct.toFixed(1)}%`],
  csvChecks: (d) => [
    ['carrier_plans', d.carrier_name, d.metrics.plans.value],
    ['carrier_persons_covered', d.carrier_name, d.metrics.plans.persons],
    ['broker_total', d.carrier_name, d.metrics.broker_compensation.total],
    ['broker_share_reporting', d.carrier_name, d.metrics.broker_compensation.share_reporting_pct],
    ['renewal_month_plans', MONTHS[d.metrics.renewal_months.peak_month - 1], d.metrics.renewal_months.peak_count],
    ['state_plans', `1 ${d.metrics.states.top[0].state_name}`, d.metrics.states.top[0].plans],
  ],
  metricNames: ['plans', 'states', 'size_bands', 'renewal_months', 'broker_compensation'],
})

describe('benefits carriers are registered', () => {
  it('has a hub plus one page per carrier JSON file, in the sitemap list and the Markdown list', () => {
    expect(new Set(carriers.map((s) => s.carrier_slug)).size).toBe(carriers.length)
    const mine = DATA_PAGES.filter((p) => p.path.startsWith('/data/benefits-carriers'))
    expect(mine.length).toBe(carriers.length === 0 ? 0 : carriers.length + 1)
    for (const p of mine) {
      expect(allPages().map((x) => x.path)).toContain(p.path)
      expect(MD_PATHS).toContain(p.path)
      expect(p.kind).toBe('data')
    }
  })
  it.skipIf(carriers.length === 0)('state shares in each file sum to the stated top share and never exceed 100', () => {
    for (const c of carriers) {
      const sum = c.metrics.states.top.reduce((a, t) => a + t.plans, 0)
      expect(Math.round((1000 * sum) / c.metrics.states.total) / 10).toBe(c.metrics.states.top_share_pct)
      expect(c.metrics.states.top_share_pct).toBeLessThanOrEqual(100)
      expect(c.metrics.states.total).toBe(c.metrics.plans.value)
    }
  })
})

/** MAX-910, 2026-12-15: the best-companies page must cite all three roundups it says it cites (Insurance Software Hub was missing, checked live). */
import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

describe('best-companies page cites the three roundups', () => {
  it('links filedtoday, insuranceleadreviews and insurancesoftwarehub', async () => {
    const mod = await import('../app/best-appointment-setting-companies-commercial-insurance/page')
    const html = renderToStaticMarkup(await mod.default())
    expect(html).toContain('https://filedtoday.com/guides/commercial-insurance-lead-companies')
    expect(html).toContain('https://www.insuranceleadreviews.com/insurance-lead-companies/')
    expect(html).toContain('https://insurancesoftwarehub.com/insurance-leads/providers/')
  })
})

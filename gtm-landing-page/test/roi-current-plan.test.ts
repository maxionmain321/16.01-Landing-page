import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// /roi must quote the one public plan (Max 2026-12-16, MAX-948; /roi fixed 2026-12-17, MAX-738):
// 2,880 a month for 8 qualified meetings held, 360 back per meeting short, no month-1 discount.
const pub = (f: string) => readFileSync(join(process.cwd(), 'public', f), 'utf8')

function roiFn() {
  const html = pub('roi.html')
  const src = html.slice(html.indexOf('function computeInsuranceRoi'), html.indexOf('var $ = function'))
  return new Function(`${src}; return computeInsuranceRoi`)() as (i: Record<string, unknown>) => any
}

describe('/roi quotes the current plan', () => {
  for (const f of ['roi.html', 'roi.md']) {
    it(`${f} has no retired price or term`, () => {
      const t = pub(f)
      for (const bad of ['4725', '4,725', '3400', '3,400', '2,250', 'guarantees 15', 'Month 1', 'month 1', '80%']) expect(t, bad).not.toContain(bad)
    })
  }
  it('defaults premium to the 25,000 qualified floor', () => {
    expect(pub('roi.html')).toContain('id="premium" value="25000"')
  })
  it('computes on 2,880 for 8 held meetings with 360 back per miss', () => {
    const r = roiFn()({ line: 'pc', premium: 10000, newPct: 12, renewPct: 10, close: 25, retention: 87, costPct: 0, serviceAnnual: 0, salesLag: 2, payment: 'monthly', appointments: 8 })
    expect(r.price).toBe(2880)
    expect(r.creditPerMissed).toBe(360)
    expect(r.guaranteed.booked).toBe(8)
    expect(r.scenario.held).toBe(8)
    expect(r.scenario.accounts).toBe(2)
  })
})

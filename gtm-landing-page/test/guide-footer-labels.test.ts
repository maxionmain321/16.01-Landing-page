import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { GUIDE_LINKS } from '@/lib/guide-links'

// MAX-928: the 21 labels Fable 5.2 decided on. Footer anchor text stays short.
const DECIDED = JSON.parse(readFileSync('test/guide-footer-labels.json', 'utf8')) as string[]

describe('footer Guides labels (MAX-928)', () => {
  const src = readFileSync('lib/guide-links.ts', 'utf8')
  const labels = [...src.matchAll(/label: '([^']+)'/g)].map((m) => m[1])
  it('every label is 41 characters or fewer', () => {
    for (const l of labels) expect(l.length, l).toBeLessThanOrEqual(41)
  })
  it('contains exactly the decided labels', () => {
    for (const d of DECIDED) expect(labels).toContain(d)
    expect(DECIDED).toHaveLength(21)
  })
  it('rendered labels match the source', () => {
    for (const g of GUIDE_LINKS) expect(labels).toContain(g.label)
  })
})

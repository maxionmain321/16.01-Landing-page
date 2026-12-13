import { describe, it, expect } from 'vitest'
import { MD_PATHS } from '@/lib/markdown/paths'
import { htmlFor, markdownFor } from '@/lib/markdown/render'

/**
 * Date integrity (SEO brief section C, MAX-738): on every guide and article page the visible "Updated" date, the JSON-LD
 * dateModified and the date in the .md copy are the same date. Dates are real content-change dates; this test only
 * compares them, it never sets them.
 */

/** Known exceptions: path -> why. Pages are locked, so these are reported, not fixed here. */
const KNOWN_EXCEPTIONS: Record<string, string> = {}

const ISO = /\d{4}-\d{2}-\d{2}/

function datesFor(path: string) {
  const html = htmlFor(path)!
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ')
  const visible = [...text.matchAll(/Updated\s+(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1])
  const modified = [...html.matchAll(/"dateModified":"([^"]+)"/g)].map((m) => m[1])
  const md = [...markdownFor(path)!.matchAll(/Updated\s+(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1])
  return { visible: [...new Set(visible)], modified: [...new Set(modified)], md: [...new Set(md)] }
}

describe('date integrity: visible Updated, JSON-LD dateModified and .md date agree', () => {
  const dated = MD_PATHS.filter((p) => datesFor(p).visible.length > 0)

  it('finds the dated pages (guards against the extraction going blind)', () => {
    expect(dated.length).toBeGreaterThanOrEqual(30)
  })

  for (const p of MD_PATHS) {
    it(`${p}`, () => {
      const d = datesFor(p)
      if (d.visible.length === 0) return // no visible "Updated" line on this page (home, about shows month only)
      if (KNOWN_EXCEPTIONS[p]) return
      expect(d.visible, `${p} visible`).toHaveLength(1)
      expect(d.visible[0]).toMatch(ISO)
      expect(d.modified, `${p} JSON-LD dateModified`).toEqual(d.visible)
      expect(d.md, `${p} .md date`).toEqual(d.visible)
    })
  }

  it('every allowlisted exception is a real path with a reason', () => {
    for (const [p, why] of Object.entries(KNOWN_EXCEPTIONS)) {
      expect(MD_PATHS).toContain(p)
      expect(why.length).toBeGreaterThan(10)
    }
  })
})

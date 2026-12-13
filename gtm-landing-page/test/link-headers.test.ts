import { describe, it, expect } from 'vitest'
import { execFileSync } from 'node:child_process'
import { markdownLinkHeaders } from '../next.config'
import { MD_PATHS, mdUrlPath } from '@/lib/markdown/paths'

// MAX-898: every page with a Markdown copy answers with a Link alternate header pointing at it.
describe('Link headers for the .md copies', () => {
  it('has one rule per MD path plus /roi, each pointing at its own .md', () => {
    execFileSync('node', ['scripts/build-markdown.mjs'], { stdio: 'ignore' })
    const rules = new Map(markdownLinkHeaders().map((r) => [r.source, r.headers[0].value]))
    for (const p of [...MD_PATHS, '/roi']) {
      const md = p === '/roi' ? '/roi.md' : mdUrlPath(p)
      expect(rules.get(p), p).toBe(`<https://www.maxionlabs.com${md}>; rel="alternate"; type="text/markdown"`)
    }
  })
})

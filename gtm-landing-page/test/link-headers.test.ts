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

// MAX-926: security headers on every route, alongside the Link rules.
import nextConfig from '../next.config'
describe('security headers', () => {
  it('sends the four headers on all routes and keeps the Link rules', async () => {
    const rules = (await nextConfig.headers!()) as { source: string; headers: { key: string; value: string }[] }[]
    const all = rules.find((r) => r.source === '/:path*')
    expect(all, 'catch-all rule').toBeTruthy()
    const h = Object.fromEntries(all!.headers.map((x) => [x.key, x.value]))
    expect(h['X-Content-Type-Options']).toBe('nosniff')
    expect(h['X-Frame-Options']).toBe('SAMEORIGIN')
    expect(h['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
    expect(h['Permissions-Policy']).toBe('camera=(), microphone=(), geolocation=()')
    expect(h['Content-Security-Policy']).toBeUndefined()
    expect(rules.some((r) => r.source === '/pricing' && r.headers[0].key === 'Link')).toBe(true)
  })
})

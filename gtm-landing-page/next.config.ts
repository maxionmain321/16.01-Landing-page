import type { NextConfig } from 'next'
import { readdirSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'

/** Every Markdown copy in public/ (written by scripts/build-markdown.mjs in prebuild), as site paths, for Link headers (MAX-898). */
function markdownCopies(): string[] {
  const root = join(process.cwd(), 'public')
  const out: string[] = []
  const walk = (dir: string) => {
    if (!existsSync(dir)) return
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name)
      if (e.isDirectory()) walk(full)
      else if (e.name.endsWith('.md')) out.push('/' + relative(root, full).split('\\').join('/'))
    }
  }
  walk(root)
  return out
}

/** One header rule per page with a .md copy: Link: <https://www.maxionlabs.com/x.md>; rel="alternate"; type="text/markdown". */
export function markdownLinkHeaders() {
  return markdownCopies().map((md) => {
    const page = md === '/index.md' ? '/' : md.replace(/\.md$/, '')
    return {
      source: page,
      headers: [{ key: 'Link', value: `<https://www.maxionlabs.com${md}>; rel="alternate"; type="text/markdown"` }],
    }
  })
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // /roi serves the static meeting-economics calculator from public/roi.html.
  // Static file, no React, so it is deliberately outside the app router.
  async headers() {
    return [
      // Security headers on every route (MAX-926). No CSP: the Cal.com embed and PostHog need a careful allowlist first.
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      // The internal console is reached at /ops (MAX-738): never indexed, never cached.
      {
        source: '/ops/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
      ...markdownLinkHeaders(),
    ]
  },
  async rewrites() {
    return [{ source: '/roi', destination: '/roi.html' }]
  },
  // Cold emails link to /insurance. The homepage IS the insurance offer now, so send them there (308).
  async redirects() {
    return [
      // Short links for X bio and posts (Max 2026-12-09, SEO Desk handoff). Temporary (307), not in the sitemap.
      { source: '/x', destination: 'https://cal.com/maksym-pidvalnyi/insurance?utm_source=x&utm_medium=social&utm_campaign=pinned_post', permanent: false },
      { source: '/xbio', destination: 'https://cal.com/maksym-pidvalnyi/insurance?utm_source=x&utm_medium=social&utm_campaign=pinned_post&utm_content=bio', permanent: false },
      { source: '/insurance', destination: '/', permanent: true },
      // Old landing page versions and the HVAC draft, unused (Max 2026-12-13, MAX-927). permanent:true sends 308, which crawlers treat as a 301.
      { source: '/hvac', destination: '/', permanent: true },
      { source: '/v1', destination: '/', permanent: true },
      { source: '/v2', destination: '/', permanent: true },
      { source: '/v3', destination: '/', permanent: true },
      // /results moved to /case-studies (Max 2026-12-13, MAX-919). The hub, every case page and the old .md copies keep answering.
      { source: '/results', destination: '/case-studies', permanent: true },
      { source: '/results.md', destination: '/case-studies.md', permanent: true },
      { source: '/results/:slug', destination: '/case-studies/:slug', permanent: true },
      // /commercial-insurance-appointment-cost folded into /pricing (Max, 2026-11-16, MAX-738): its query had no volume and the
      // nearby phrases pull producers. The content is in content/answers/_archive/.
      { source: '/commercial-insurance-appointment-cost', destination: '/pricing', permanent: true },
    ]
  },
}

export default nextConfig

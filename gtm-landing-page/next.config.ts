import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // /roi serves the static meeting-economics calculator from public/roi.html.
  // Static file, no React, so it is deliberately outside the app router.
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
      // /commercial-insurance-appointment-cost folded into /pricing (Max, 2026-11-16, MAX-738): its query had no volume and the
      // nearby phrases pull producers. The content is in content/answers/_archive/.
      { source: '/commercial-insurance-appointment-cost', destination: '/pricing', permanent: true },
    ]
  },
}

export default nextConfig

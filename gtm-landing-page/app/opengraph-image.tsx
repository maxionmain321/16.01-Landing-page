import { ImageResponse } from 'next/og'

// Share image for every page that does not set its own (SEO audit item 17, MAX-738). File-based metadata, so it
// applies sitewide without touching each page's metadata. Plain text only: no price, rate or client figure.
export const alt = 'Maxionlabs: qualified sales meetings for independent commercial insurance agencies'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#FBFAF7',
          color: '#0A2540',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, fontFamily: 'Helvetica, Arial, sans-serif' }}>Maxionlabs</div>
        <div style={{ fontSize: 68, lineHeight: 1.08, maxWidth: 1000 }}>
          Qualified sales meetings for independent commercial insurance agencies.
        </div>
        <div style={{ fontSize: 28, color: '#5B6472', fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Commercial P&amp;C and employee benefits · www.maxionlabs.com
        </div>
      </div>
    ),
    size,
  )
}

import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import PrivacyPage from '@/app/privacy/page'
import TermsPage from '@/app/terms/page'
import sitemap from '@/app/sitemap'
import { PAY_SENTENCE } from '@/lib/pricing-copy'
import { HomeFooter } from '@/components/home/HomeFooter'

const text = (el: React.ReactElement) => render(el).container.textContent ?? ''

describe('/privacy and /terms (drafts for Max)', () => {
  it('render one h1 and the updated date', () => {
    for (const P of [PrivacyPage, TermsPage]) {
      const { container } = render(<P />)
      expect(container.querySelectorAll('h1')).toHaveLength(1)
      expect(container.textContent).toContain('Updated December 13, 2026')
    }
  })
  it('privacy keeps its placeholders and covers opt-out and rights', () => {
    const t = text(<PrivacyPage />)
    expect(t).toContain('[Max to choose, see the placeholders list]')
    expect(t).toContain('[Max to confirm')
    expect(t).toContain('legitimate interest')
    expect(t).toContain('unsubscribe')
    expect(t).toContain('maksym@maxionlabs.com')
  })
  it('terms states Max\'s approved payment sentence (MAX-920) and no placeholder for it', () => {
    const t = text(<TermsPage />)
    expect(t).toContain(PAY_SENTENCE)
    expect(t).not.toContain('MAX-920')
    expect(t).toContain('Governing law and courts: [Max to choose')
    expect(t).toContain("each client's signed agreement")
  })
  it('privacy names Vercel, not Netlify, as the host', () => {
    const t = text(<PrivacyPage />)
    expect(t).toContain('hosted on Vercel')
    expect(t).toContain('Vercel (hosting)')
    expect(t).not.toMatch(/netlify/i)
  })
  it('contain no prices beyond the approved sentence', () => {
    for (const P of [PrivacyPage, TermsPage]) expect(text(<P />).split(PAY_SENTENCE).join('')).not.toMatch(/[$€£]\s?\d|\d\s?(USD|EUR)/i)
  })
  it('are in the sitemap and the footer', () => {
    const urls = sitemap().map((s) => s.url)
    expect(urls).toContain('https://www.maxionlabs.com/privacy')
    expect(urls).toContain('https://www.maxionlabs.com/terms')
    const f = render(<HomeFooter />).container.innerHTML
    expect(f).toContain('href="/privacy"')
    expect(f).toContain('href="/terms"')
  })
})

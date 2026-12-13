import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/best/lead-generation-companies-for-commercial-insurance/page'
import { PAGE, CONTENT, PROVIDERS } from '@/content/answers/best-lead-generation-companies-commercial-insurance'
import { CONTENT as SDR } from '@/content/answers/best-outsourced-sdr-companies'
import { bestPageAcceptance } from './helpers/best-page-acceptance'

bestPageAcceptance({
  path: '/best/lead-generation-companies-for-commercial-insurance',
  Page,
  metadata,
  providers: PROVIDERS,
  rivalNames: ['Tivly', 'InsureLeads (getinsureleads.com)', 'Abstrakt Marketing Group', 'CFE Marketing', 'LeadSureX', 'Lead Orchard'],
  hosts: ['tivly.com', 'www.getinsureleads.com', 'www.abstraktmg.com', 'cfemarketingservices.com', 'www.leadsurex.com', 'leadorchard.com', 'www.maxionlabs.com'],
})

describe('/best/lead-generation-companies-for-commercial-insurance (page specific)', () => {
  it('registers the route, keeps the title and description in range', () => {
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.updated).toBe('2026-12-13')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(165)
  })

  it('has its own audience section on what a lead is, and says Maxionlabs sells meetings, not leads', () => {
    const { container } = render(<Page />)
    expect(container.querySelector('section#what-is-a-lead h2')?.textContent).toMatch(/What does lead generation mean/)
    expect(container.querySelector('section#what-is-a-lead')?.textContent).toMatch(/sells qualified meetings held live with your producers, not leads/)
    expect(container.querySelector('section#renewal')).not.toBeNull()
  })

  it('shares no FAQ question or answer paragraph with the other /best/ page', () => {
    const mine = new Set(CONTENT.faq.flatMap((f) => [f.q, f.a]))
    for (const f of SDR.faq) {
      expect(mine.has(f.q)).toBe(false)
      expect(mine.has(f.a)).toBe(false)
    }
    const { container } = render(<Page />)
    const paras = [...container.querySelectorAll('article section p')].map((p) => p.textContent ?? '').filter((t) => t.length > 120)
    const sdrText = JSON.stringify(SDR.sections.map((x) => x.heading))
    expect(paras.length).toBeGreaterThan(3)
    for (const sec of CONTENT.sections.filter((x) => ['what-is-a-lead', 'renewal', 'who-works-it'].includes(x.id))) expect(sdrText).not.toContain(sec.heading)
  })

  it('links the guide, the sibling SDR page, the best-companies page and /pricing from the body', () => {
    const { container } = render(<Page />)
    const hrefs = [...container.querySelectorAll('article a[href^="/"]')].map((a) => a.getAttribute('href'))
    for (const h of ['/commercial-insurance-leads', '/best/outsourced-sdr-companies-for-insurance-agencies', '/best-appointment-setting-companies-commercial-insurance', '/pricing']) expect(hrefs).toContain(h)
  })
})

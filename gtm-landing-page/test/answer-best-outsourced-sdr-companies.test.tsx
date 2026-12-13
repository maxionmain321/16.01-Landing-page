import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/best/outsourced-sdr-companies-for-insurance-agencies/page'
import { PAGE, CONTENT, PROVIDERS } from '@/content/answers/best-outsourced-sdr-companies'
import { bestPageAcceptance } from './helpers/best-page-acceptance'

bestPageAcceptance({
  path: '/best/outsourced-sdr-companies-for-insurance-agencies',
  Page,
  metadata,
  providers: PROVIDERS,
  rivalNames: ['CFE Marketing', 'Abstrakt Marketing Group', 'Quality Contact Solutions', 'Aptix Technology', 'Sets and Shows', 'InsureLeads (getinsureleads.com)'],
  hosts: ['www.abstraktmg.com', 'cfemarketingservices.com', 'qualitycontactsolutions.com', 'aptixtechnology.com', 'www.setsandshows.com', 'www.getinsureleads.com', 'www.maxionlabs.com'],
})

describe('/best/outsourced-sdr-companies-for-insurance-agencies (page specific)', () => {
  it('registers the route, keeps the title and description in range', () => {
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.updated).toBe('2026-12-13')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(165)
  })

  it('has an audience section on hours, seats and programs and an FAQ no other /best/ page has', () => {
    const { container } = render(<Page />)
    expect(container.querySelector('section#which-kind h2')?.textContent).toMatch(/hours, a seat, a program or a meeting/)
    expect(container.querySelector('section#who-finds')).not.toBeNull()
    expect(CONTENT.faq.map((f) => f.q)).toContain('Does the outsourced SDR use my list or build one?')
  })

  it('links the guide, the sibling lead generation page and the best-companies page from the body', () => {
    const { container } = render(<Page />)
    const hrefs = [...container.querySelectorAll('article a[href^="/"]')].map((a) => a.getAttribute('href'))
    for (const h of ['/outsourced-sdr-insurance-agency', '/best/lead-generation-companies-for-commercial-insurance', '/best-appointment-setting-companies-commercial-insurance', '/pricing']) expect(hrefs).toContain(h)
  })
})

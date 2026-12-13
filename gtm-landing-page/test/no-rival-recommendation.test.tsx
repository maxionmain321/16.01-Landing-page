import { describe, it, expect } from 'vitest'
import { htmlFor } from '@/lib/markdown/render'
import { MD_PATHS } from '@/lib/markdown/paths'

// Max 2026-12-13 (brief C3): comparison pages name Maxionlabs as our pick and never steer a reader to a rival.
const RIVALS = /(Abstrakt|CFE|LeadSureX|InsureLeads|Lead Orchard|Quality Contact|Aptix|Sets and Shows|Tivly|EverQuote|Superhuman|LeadHaste|Modern Inbound)/
const STEER = /(better match|better fit|fits better|built for that|sells exactly that|describes that model|prices that way|choose \w+ (if|for)|go with)/i

describe('comparison pages never recommend a rival', () => {
  const pages = MD_PATHS.filter((p) => p.startsWith('/best') || p.endsWith('-alternative'))
  it('covers every best and alternative page', () => expect(pages.length).toBeGreaterThanOrEqual(17))
  it.each(pages)('%s', (p) => {
    const text = (htmlFor(p) ?? "").replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
    const bad = text.split(/(?<=[.?!])\s/).filter((s) => STEER.test(s) || (/^if you (want|need|only)/i.test(s) && RIVALS.test(s)))
    expect(bad).toEqual([])
  })
})

import { describe, it, expect } from 'vitest'
import { metadata } from '@/app/not-found'

// MAX-926: the 404 page inherited the homepage canonical and a second <title>.
describe('404 page metadata', () => {
  it('has one title, no canonical, and noindex', () => {
    expect(metadata.title).toBe('Page not found | Maxionlabs')
    expect(metadata.alternates?.canonical ?? null).toBeNull()
    expect(metadata.robots).toMatchObject({ index: false })
  })
})

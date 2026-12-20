import { render, screen } from '@testing-library/react'
import { readFileSync } from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'
import LocalLeadsDraft from '@/app/local-leads/LocalLeadsDraft'
import { BUILD_PROMPT } from '@/app/local-leads/prompt'
import { metadata } from '@/app/local-leads/page'

describe('/local-leads', () => {
  it('renders the 7 part headings with anchors', () => {
    const { container } = render(<LocalLeadsDraft />)
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThanOrEqual(7)
    for (let n = 1; n <= 7; n++) {
      const section = container.querySelector(`#part-${n}`)
      expect(section).not.toBeNull()
      expect(section!.querySelector('h2')).not.toBeNull()
    }
  })

  it('shows the 49 / 32 / 26 comparison', () => {
    render(<LocalLeadsDraft />)
    for (const n of ['49', '32', '26']) expect(screen.getAllByText(n).length).toBeGreaterThan(0)
  })

  it('copy string equals the markdown file exactly', () => {
    const md = readFileSync(path.join(process.cwd(), 'public/local-lead-system-build-prompt.md'), 'utf8')
    expect(BUILD_PROMPT).toBe(md)
  })

  it('has no em or en dashes in visible text and is noindex', () => {
    const { container } = render(<LocalLeadsDraft />)
    expect(container.textContent).not.toMatch(/[—–]/)
    expect(metadata.robots).toEqual({ index: false, follow: false })
    expect(metadata.title).toBe('Maxionlabs | Local business list-building system')
  })
})

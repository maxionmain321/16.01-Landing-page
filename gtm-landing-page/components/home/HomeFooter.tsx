import { GUIDE_LINKS } from '@/lib/guide-links'
import { ENTITY_LINE } from '@/content/profiles'

/** Homepage footer. Server-rendered. The registered-entity line matches components/sections/Footer.tsx. */
export function HomeFooter() {
  const year = new Date().getFullYear()
  return (
    <footer data-testid="home-footer" className="border-t border-border bg-white">
      <div className="max-w-container mx-auto px-6 lg:px-12 py-12 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-md">
            <span className="text-lg font-bold text-text-primary">Maxionlabs</span>
            <p className="text-sm text-text-secondary leading-relaxed">
              Qualified sales meetings for independent commercial insurance agencies. Qualified on premium,
              renewal date and line, held live with your producers.
            </p>
            <p className="text-xs text-text-secondary">{ENTITY_LINE}</p>
            <p className="text-xs text-text-secondary">We use PostHog to count visits, without cookies.</p>
          </div>
          <nav aria-label="Guides" data-testid="footer-guides" className="flex flex-col gap-2 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-text-primary">Guides</span>
            {GUIDE_LINKS.map((g) => (
              <a key={g.path} href={g.path} className="text-text-secondary hover:text-text-primary">
                {g.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            <a href="/case-studies" className="text-text-secondary hover:text-text-primary">
              Case studies
            </a>
            <a href="/best" className="text-text-secondary hover:text-text-primary">
              Provider comparisons
            </a>
            <a href="/reviews" className="text-text-secondary hover:text-text-primary">
              Reviews
            </a>
            <a href="/about" className="text-text-secondary hover:text-text-primary">
              About
            </a>
            <a href="/privacy" className="text-text-secondary hover:text-text-primary">
              Privacy
            </a>
            <a href="/terms" className="text-text-secondary hover:text-text-primary">
              Terms
            </a>
            <a href="/roi" className="text-text-secondary hover:text-text-primary">
              ROI calculator
            </a>
            <a href="mailto:maksym@maxionlabs.com" className="text-text-secondary hover:text-text-primary">
              maksym@maxionlabs.com
            </a>
            <a
              href="https://www.linkedin.com/in/maxpidvalnyi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-text-primary"
            >
              LinkedIn
            </a>
          </nav>
        </div>
        <div className="text-xs text-text-secondary">&copy; {year} Maxionlabs. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default HomeFooter

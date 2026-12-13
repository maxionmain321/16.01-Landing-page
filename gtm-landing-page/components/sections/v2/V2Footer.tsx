'use client'

/**
 * V2 Footer Component
 *
 * Minimal footer with copyright and email
 */
export function V2Footer() {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="max-w-container mx-auto px-6 lg:px-12 text-center text-text-secondary text-sm">
        © 2026 Maxionlabs · maksym@maxionlabs.com<br />
        <span className="text-xs">Madrid, Spain. Payments processed through Stripe.</span>
      </div>
    </footer>
  )
}

'use client'

/**
 * V3 Footer Component
 *
 * Minimal footer
 */
export function V3Footer() {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="max-w-container mx-auto px-6 lg:px-12 text-center text-text-secondary text-sm">
        © 2026 Maxionlabs<br />
        <span className="text-xs">Madrid, Spain. Payments processed through Stripe.</span>
      </div>
    </footer>
  )
}

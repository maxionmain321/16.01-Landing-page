import type { Metadata } from 'next'

// MAX-926: a 404 must not claim the homepage canonical or carry a second title.
export const metadata: Metadata = {
  title: 'Page not found | Maxionlabs',
  alternates: { canonical: null },
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-4">
        That page does not exist. <a href="/" className="text-accent hover:underline underline-offset-4">Go to the homepage</a>.
      </p>
    </main>
  )
}

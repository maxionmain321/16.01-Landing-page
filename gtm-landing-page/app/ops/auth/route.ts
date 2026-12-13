import { sessionCookie, signSession, verifyGoogleIdToken } from '@/lib/ops-auth'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const key = process.env.OPS_COOKIE_KEY
  if (!key) return new Response('not configured', { status: 500 })
  let credential: unknown
  try { credential = (await req.json()).credential } catch { /* falls through */ }
  if (typeof credential !== 'string') return new Response('unauthorized', { status: 401 })
  try {
    const email = await verifyGoogleIdToken(credential, process.env.OPS_GOOGLE_CLIENT_ID ?? '')
    return new Response('ok', { headers: { 'Set-Cookie': sessionCookie(signSession(email, key)), 'Cache-Control': 'no-store' } })
  } catch {
    return new Response('unauthorized', { status: 401, headers: { 'Cache-Control': 'no-store' } })
  }
}

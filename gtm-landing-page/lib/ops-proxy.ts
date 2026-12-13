// The internal console (maxion-internal Worker) behind our own domain (MAX-738): *.workers.dev is blocked from Spain on
// LaLiga match days. A route handler, not a rewrite, so X-Forwarded-Prefix: /ops is set explicitly (the Worker prefixes its
// links with it) and Authorization / WWW-Authenticate pass through unchanged. Auth stays in the Worker; nothing is cached.
import { hasSession, COOKIE_NAME } from '@/lib/ops-auth'

const UPSTREAM = 'https://maxion-internal.maxionlabs.workers.dev'
const DROP_REQ = ['host', 'connection', 'content-length', 'x-forwarded-for', 'x-forwarded-host', 'x-forwarded-proto', 'x-real-ip', 'forwarded']
const DROP_RES = ['content-encoding', 'content-length', 'transfer-encoding', 'connection']

export async function proxyToConsole(req: Request, upstream: string = UPSTREAM): Promise<Response> {
  const u = new URL(req.url)
  // Google sign-in is the first lock (MAX-738); the console's basic auth is the second.
  if (!hasSession(req)) {
    const next = encodeURIComponent(u.pathname + u.search)
    return new Response(null, { status: 307, headers: { Location: `${u.origin}/ops/login?next=${next}`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } })
  }
  const path = u.pathname.replace(/^\/ops/, '') || '/'
  const headers = new Headers(req.headers)
  for (const h of DROP_REQ) headers.delete(h)
  const rest = (headers.get('cookie') ?? '').split(';').filter((c) => c.trim() && c.trim().split('=')[0] !== COOKIE_NAME).join(';')
  if (rest) headers.set('cookie', rest); else headers.delete('cookie')
  headers.set('x-forwarded-prefix', '/ops')
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD'
  const res = await fetch(`${upstream}${path}${u.search}`, {
    method: req.method,
    headers,
    body: hasBody ? await req.arrayBuffer() : undefined,
    redirect: 'manual',
  })
  const out = new Headers(res.headers)
  for (const h of DROP_RES) out.delete(h)
  out.set('X-Robots-Tag', 'noindex, nofollow')
  out.set('Cache-Control', 'no-store')
  return new Response(res.body, { status: res.status, headers: out })
}


import { sessionCookie } from '@/lib/ops-auth'

export const dynamic = 'force-dynamic'

export function GET(req: Request) {
  return new Response(null, { status: 303, headers: { Location: new URL('/ops/login', req.url).toString(), 'Set-Cookie': sessionCookie('', 0), 'Cache-Control': 'no-store' } })
}

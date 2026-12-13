// The internal console (maxion-internal Worker) behind our own domain (MAX-738): *.workers.dev is blocked from Spain on
// LaLiga match days. A route handler, not a rewrite, so X-Forwarded-Prefix: /ops is set explicitly (the Worker prefixes its
// links with it) and Authorization / WWW-Authenticate pass through unchanged. Auth stays in the Worker; nothing is cached.
import { proxyToConsole } from '@/lib/ops-proxy'

export const dynamic = 'force-dynamic'

export const GET = (req: Request) => proxyToConsole(req)
export const POST = GET
export const HEAD = GET

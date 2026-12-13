// Google sign-in in front of /ops (MAX-738). Google Identity Services ID-token flow: the browser posts the ID token to
// /ops/auth, we verify it against Google's JWKS, then issue our own HMAC-signed 30-day cookie. The console's basic auth
// stays behind it as a second lock.
import { createHmac, timingSafeEqual } from 'node:crypto'
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose'

/** Who may pass the Google gate (Max approved Sergii 2026-12-13). */
export const OPS_EMAILS: readonly string[] = ['maksym@maxionlabs.com', 'sergii@maxionlabs.com']
/** @deprecated kept for older imports; first allowed email. */
export const OPS_EMAIL = OPS_EMAILS[0]
export const OPS_HD = 'maxionlabs.com'
export const COOKIE_NAME = 'ops_session'
export const SESSION_SECONDS = 30 * 24 * 60 * 60

let remote: JWTVerifyGetKey | undefined
export function googleJwks(): JWTVerifyGetKey {
  return (remote ??= createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs')))
}

export async function verifyGoogleIdToken(token: string, clientId: string, jwks: JWTVerifyGetKey = googleJwks()): Promise<string> {
  if (!clientId) throw new Error('client id not configured')
  const { payload } = await jwtVerify(token, jwks, { issuer: ['https://accounts.google.com', 'accounts.google.com'], audience: clientId })
  if (payload.email_verified !== true) throw new Error('email not verified')
  if (typeof payload.email !== 'string' || !OPS_EMAILS.includes(payload.email)) throw new Error('email not allowed')
  if (payload.hd !== OPS_HD) throw new Error('hosted domain not allowed')
  return payload.email as string
}

const mac = (body: string, key: string) => createHmac('sha256', key).update(body).digest('base64url')

export function signSession(email: string, key: string, now = Date.now()): string {
  if (!key) throw new Error('cookie key not configured')
  const body = Buffer.from(JSON.stringify({ e: email, exp: Math.floor(now / 1000) + SESSION_SECONDS })).toString('base64url')
  return `${body}.${mac(body, key)}`
}

export function verifySession(token: string | undefined | null, key: string | undefined, now = Date.now()): boolean {
  if (!token || !key) return false
  const [body, sig, extra] = token.split('.')
  if (!body || !sig || extra !== undefined) return false
  const want = Buffer.from(mac(body, key))
  const got = Buffer.from(sig)
  if (want.length !== got.length || !timingSafeEqual(want, got)) return false
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString())
    return OPS_EMAILS.includes(p.e) && typeof p.exp === 'number' && p.exp * 1000 > now
  } catch {
    return false
  }
}

export function cookieFrom(req: Request, name = COOKIE_NAME): string | undefined {
  for (const part of (req.headers.get('cookie') ?? '').split(';')) {
    const i = part.indexOf('=')
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim()
  }
  return undefined
}

export const hasSession = (req: Request) => verifySession(cookieFrom(req), process.env.OPS_COOKIE_KEY)

export const sessionCookie = (value: string, maxAge = SESSION_SECONDS) =>
  `${COOKIE_NAME}=${value}; Path=/ops; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`

// Only same-site /ops paths: no open redirect.
export function safeNext(next: string | null): string {
  return next && /^\/ops(\/|\?|$)/.test(next) && !next.includes('//') && !next.includes('\\') ? next : '/ops/seo'
}

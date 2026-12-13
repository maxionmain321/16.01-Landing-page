import { describe, it, expect } from 'vitest'
import { generateKeyPair, SignJWT, exportJWK, createLocalJWKSet } from 'jose'
import { verifyGoogleIdToken, signSession, verifySession, safeNext } from '@/lib/ops-auth'
import { POST } from '../app/ops/auth/route'
import { GET as login } from '../app/ops/login/route'
import { GET as logout } from '../app/ops/logout/route'

const CID = 'cid.apps.googleusercontent.com'
const good = { email: 'maksym@maxionlabs.com', email_verified: true, hd: 'maxionlabs.com' }
async function setup() {
  const { publicKey, privateKey } = await generateKeyPair('RS256')
  const jwk = { ...(await exportJWK(publicKey)), alg: 'RS256', kid: 'k1' }
  const jwks = createLocalJWKSet({ keys: [jwk] })
  const mint = (claims: Record<string, unknown>, o: { aud?: string; iss?: string; exp?: string } = {}) =>
    new SignJWT(claims).setProtectedHeader({ alg: 'RS256', kid: 'k1' }).setIssuer(o.iss ?? 'https://accounts.google.com').setAudience(o.aud ?? CID).setIssuedAt().setExpirationTime(o.exp ?? '1h').sign(privateKey)
  return { jwks, mint }
}

describe('verifyGoogleIdToken', () => {
  it('accepts the one allowed account', async () => {
    const { jwks, mint } = await setup()
    expect(await verifyGoogleIdToken(await mint(good), CID, jwks)).toBe('maksym@maxionlabs.com')
  })
  it('accepts Sergii too (Max 2026-12-13) and his session verifies', async () => {
    const { jwks, mint } = await setup()
    expect(await verifyGoogleIdToken(await mint({ ...good, email: 'sergii@maxionlabs.com' }), CID, jwks)).toBe('sergii@maxionlabs.com')
    expect(verifySession(signSession('sergii@maxionlabs.com', 'k'), 'k')).toBe(true)
    expect(verifySession(signSession('other@maxionlabs.com', 'k'), 'k')).toBe(false)
  })
  it('rejects wrong email, aud, issuer, expired, unverified, wrong hd, missing hd, garbage', async () => {
    const { jwks, mint } = await setup()
    const bad = [
      mint({ ...good, email: 'other@maxionlabs.com' }),
      mint(good, { aud: 'other' }),
      mint(good, { iss: 'https://evil.test' }),
      mint(good, { exp: '-1h' }),
      mint({ ...good, email_verified: false }),
      mint({ ...good, hd: 'gmail.com' }),
      mint({ email: good.email, email_verified: true }),
      Promise.resolve('not.a.jwt'),
    ]
    for (const t of bad) await expect(verifyGoogleIdToken(await t, CID, jwks)).rejects.toThrow()
  })
  it('rejects a token signed by another key', async () => {
    const { jwks } = await setup(); const other = await setup()
    await expect(verifyGoogleIdToken(await other.mint(good), CID, jwks)).rejects.toThrow()
  })
})

describe('session cookie', () => {
  const now = Date.UTC(2026, 11, 13)
  it('verifies a fresh signature, rejects tamper, wrong key, expiry, empty', () => {
    const t = signSession('maksym@maxionlabs.com', 'k', now)
    expect(verifySession(t, 'k', now + 1000)).toBe(true)
    expect(verifySession(t, 'k2', now)).toBe(false)
    expect(verifySession(t.slice(0, -2) + 'xx', 'k', now)).toBe(false)
    expect(verifySession(t, 'k', now + 31 * 86400 * 1000)).toBe(false)
    expect(verifySession(signSession('evil@x.com', 'k', now), 'k', now)).toBe(false)
    expect(verifySession(undefined, 'k', now)).toBe(false)
    expect(verifySession(t, undefined, now)).toBe(false)
  })
  it('safeNext only allows /ops paths', () => {
    expect(safeNext('/ops/seo?x=1')).toBe('/ops/seo?x=1')
    for (const n of ['https://evil.test', '//evil.test', '/ops//evil', '/other', null]) expect(safeNext(n)).toBe('/ops/seo')
  })
})

describe('routes', () => {
  it('/ops/auth rejects a bogus token with 401 and sets no cookie', async () => {
    process.env.OPS_COOKIE_KEY = 'k'; process.env.OPS_GOOGLE_CLIENT_ID = CID
    const r = await POST(new Request('https://x/ops/auth', { method: 'POST', body: JSON.stringify({ credential: 'bogus' }) }))
    expect(r.status).toBe(401)
    expect(r.headers.get('set-cookie')).toBeNull()
    expect((await POST(new Request('https://x/ops/auth', { method: 'POST', body: 'nope' }))).status).toBe(401)
  })
  it('/ops/login is noindex and /ops/logout clears the cookie', async () => {
    const r = login(new Request('https://x/ops/login?next=/ops/seo'))
    expect(r.status).toBe(200)
    expect(r.headers.get('x-robots-tag')).toContain('noindex')
    const o = logout(new Request('https://x/ops/logout'))
    expect(o.headers.get('set-cookie')).toMatch(/Max-Age=0/)
    expect(o.headers.get('set-cookie')).toMatch(/HttpOnly; Secure; SameSite=Lax/)
  })
})

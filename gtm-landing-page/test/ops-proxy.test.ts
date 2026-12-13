import { describe, it, expect, vi, afterEach } from 'vitest'
import nextConfig from '../next.config'
import robots from '../app/robots'
import sitemap from '../app/sitemap'
import { proxyToConsole } from '@/lib/ops-proxy'
import { signSession } from '@/lib/ops-auth'
import { GET } from '../app/ops/[[...path]]/route'

// MAX-738: the internal console at /ops, because *.workers.dev is blocked from Spain on match days.
process.env.OPS_COOKIE_KEY = 'test-key'
const ck = () => ({ cookie: `ops_session=${signSession('maksym@maxionlabs.com', 'test-key')}` })
afterEach(() => vi.restoreAllMocks())

describe('/ops proxy', () => {
  it('forwards method, Authorization, body and the /ops prefix header; returns 401 + WWW-Authenticate untouched', async () => {
    const seen: { url: string; init: RequestInit }[] = []
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      seen.push({ url, init })
      return new Response('Authentication required.', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Maxionlabs internal"', 'Content-Encoding': 'gzip' } })
    })
    const r = await proxyToConsole(new Request('https://www.maxionlabs.com/ops/seo?client=x', { headers: { ...ck(), authorization: 'Basic abc', host: 'www.maxionlabs.com' } }), 'https://up.test')
    expect(seen[0].url).toBe('https://up.test/seo?client=x')
    const h = seen[0].init.headers as Headers
    expect(h.get('authorization')).toBe('Basic abc')
    expect(h.get('x-forwarded-prefix')).toBe('/ops')
    expect(h.has('host')).toBe(false)
    expect(r.status).toBe(401)
    expect(r.headers.get('www-authenticate')).toContain('Basic')
    expect(r.headers.get('content-encoding')).toBeNull()
    expect(r.headers.get('x-robots-tag')).toBe('noindex, nofollow')
    expect(r.headers.get('cache-control')).toBe('no-store')
  })
  it('maps /ops to the console root and passes a POST body and a redirect through', async () => {
    const seen: { url: string; init: RequestInit }[] = []
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => { seen.push({ url, init }); return new Response(null, { status: 303, headers: { Location: '/ops/scaling' } }) })
    const r = await proxyToConsole(new Request('https://www.maxionlabs.com/ops', { method: 'POST', body: 'a=1', headers: ck() }), 'https://up.test')
    expect(seen[0].url).toBe('https://up.test/')
    expect(seen[0].init.method).toBe('POST')
    expect(new TextDecoder().decode(seen[0].init.body as ArrayBuffer)).toBe('a=1')
    expect(seen[0].init.redirect).toBe('manual')
    expect(r.status).toBe(303)
    expect(r.headers.get('location')).toBe('/ops/scaling')
  })
  it('redirects to /ops/login with next when the session cookie is missing or bad, never calling upstream', async () => {
    const f = vi.fn(); vi.stubGlobal('fetch', f)
    for (const headers of [{}, { cookie: 'ops_session=garbage' }]) {
      const r = await proxyToConsole(new Request('https://www.maxionlabs.com/ops/seo?a=1', { headers }), 'https://up.test')
      expect(r.status).toBe(307)
      expect(r.headers.get('location')).toBe('https://www.maxionlabs.com/ops/login?next=%2Fops%2Fseo%3Fa%3D1')
    }
    expect(f).not.toHaveBeenCalled()
  })
  it('strips our session cookie before forwarding upstream', async () => {
    const seen: RequestInit[] = []
    vi.stubGlobal('fetch', async (_u: string, init: RequestInit) => { seen.push(init); return new Response('ok') })
    await proxyToConsole(new Request('https://www.maxionlabs.com/ops/seo', { headers: { cookie: `${ck().cookie}; other=1` } }), 'https://up.test')
    expect((seen[0].headers as Headers).get('cookie')).toBe('other=1')
  })
  it('the route file exports the handlers', () => { expect(typeof GET).toBe('function') })
  it('sends noindex + no-store headers on /ops/:path*', async () => {
    const rules = (await nextConfig.headers!()) as { source: string; headers: { key: string; value: string }[] }[]
    const h = Object.fromEntries(rules.find((x) => x.source === '/ops/:path*')!.headers.map((x) => [x.key, x.value]))
    expect(h['X-Robots-Tag']).toBe('noindex, nofollow')
    expect(h['Cache-Control']).toBe('no-store')
  })
  it('robots disallows /ops for every agent and the sitemap omits it', () => {
    const rules = robots().rules as { disallow: string[] }[]
    for (const r of rules) expect(r.disallow).toContain('/ops')
    expect(sitemap().some((s) => s.url.includes('/ops'))).toBe(false)
  })
})

import type { ReactNode } from 'react'
import CopyButtons from './CopyButtons'

const PARTS: [string, string][] = [
  ['part-1', 'The Claude Code build prompt'],
  ['part-2', 'Every business in a city from Google Maps (not just the 120 it shows)'],
  ['part-3', 'The free state licence lists (businesses Google Maps doesn’t show)'],
  ['part-4', 'The 3-step email finder (cheapest first, stop at the first verified email)'],
  ['part-5', 'Which emails to never pay to verify (and never paying twice)'],
  ['part-6', 'The wrong-business check (the step paid tools skip)'],
  ['part-7', 'The full tool stack and what each costs'],
]

const RESULTS: [string, string][] = [['49', 'This system'], ['32', 'Mapsdata'], ['26', 'LeadMarina']]

const TOOLS: [string, string, string][] = [
  ['Brains, builds and runs it', 'Claude Code', 'your plan'],
  ['Google Maps discovery', 'own scraper (part 2) + rotating residential proxy', '~$0.49 per GB of proxy traffic'],
  ['Licence lists', 'state open data (part 3)', 'free'],
  ['Website crawl', 'own crawler (part 4)', 'free'],
  ['B2B database', 'QuickEnrich', 'subscription'],
  ['Name + domain email finder', 'DiscoLike email-find', '~$0.003 per proven hit'],
  ['Owner names from page text', 'any LLM', 'cents'],
  ['Verifier', 'QuickEnrich verify', 'free on our plan'],
  ['Second verifier for catch-alls and unknowns', 'OrbiSearch', '~$0.0004 per address'],
  ['Storage', 'Postgres', 'free tier is enough'],
  ['Phone line type (only if you cold call)', 'Twilio Lookup line type intelligence', '~$0.008 per number'],
]

const C = ({ children }: { children: ReactNode }) => <code className="rounded bg-[#e6edf8] px-1.5 py-0.5 font-mono text-[0.9em] text-[#153e75]">{children}</code>
const Pre = ({ children }: { children: ReactNode }) => <pre className="mt-4 overflow-x-auto rounded-xl bg-[#122b4b] p-4 font-mono text-sm leading-relaxed text-[#b8f2de]">{children}</pre>
const P = ({ children, className = '' }: { children: ReactNode; className?: string }) => <p className={`mt-4 leading-relaxed text-[#52647b] ${className}`}>{children}</p>
const Ul = ({ children }: { children: ReactNode }) => <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#52647b] marker:text-[#235be8]">{children}</ul>
const Part = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <section id={`part-${n}`} className="scroll-mt-6 border-t border-[#d9e3f1] py-9">
    <p className="text-sm font-medium text-[#235be8]">Part {n}</p>
    <h2 className="mt-1 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{title}</h2>
    {children}
  </section>
)
const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mt-5 rounded-xl border border-[#d9e3f1] bg-white p-5"><h3 className="font-semibold text-[#153e75]">{title}</h3>{children}</div>
)
const Bench = ({ children }: { children: ReactNode }) => (
  <p className="mt-5 rounded-xl bg-[#e6edf8] px-5 py-4 text-sm leading-relaxed text-[#153e75]"><span className="font-semibold">Benchmark. </span>{children}</p>
)

export default function LocalLeadsDraft() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-[#12243b]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 sm:px-10">
        <a href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight"><span aria-hidden className="h-3 w-3 rounded-sm bg-[#235be8]" />Maxionlabs</a>
        <span className="text-sm text-[#52647b]">Local business list building</span>
      </header>
      <div className="mx-auto max-w-6xl px-6 pb-12 sm:px-10">
        <section className="grid items-center gap-8 py-9 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1 className="max-w-xl text-[42px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[58px]">The local business list-building system</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#52647b]">Paste this whole document into Claude Code (or any coding agent), say &quot;build this&quot;, and it builds the pipeline. Every rule here comes from a real run, and the numbers are what we measured.</p>
            <CopyButtons />
          </div>
          <div className="rounded-2xl bg-[#122b4b] p-7 text-white shadow-[0_20px_45px_-25px_rgba(18,43,75,0.6)] sm:p-9">
            <p className="text-sm text-[#b9cbe3]">Same 100 businesses, same verifier, same day</p>
            <p className="mt-3 text-lg font-semibold leading-snug tracking-tight">Verified business emails found out of 85 live businesses</p>
            <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
              {RESULTS.map(([n, who], i) => (
                <div key={who} className={`rounded-xl px-2 py-4 ${i === 0 ? 'bg-[#b8f2de] text-[#122b4b]' : 'bg-white/10 text-white'}`}>
                  <dd className="text-4xl font-semibold tracking-tight">{n}</dd>
                  <dt className="mt-1 text-xs">{who}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-white/20 pt-5 text-sm leading-relaxed text-[#c0cde0]">Email of a named person (not info@): 42 / 24 / 18.</p>
          </div>
        </section>

        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <nav aria-label="Contents" className="lg:sticky lg:top-6 lg:self-start">
            <p className="text-sm font-medium text-[#52647b]">In this document</p>
            <ol className="mt-3 space-y-2 text-sm">
              {PARTS.map(([id, t], i) => (
                <li key={id} className="flex gap-2"><span className="font-semibold text-[#235be8]">{i + 1}</span><a href={`#${id}`} className="leading-snug text-[#153e75] underline-offset-4 hover:underline">{t}</a></li>
              ))}
            </ol>
          </nav>

          <article className="min-w-0">
            <Part n={1} title={PARTS[0][1]}>
              <P>You are building a pipeline that turns &quot;a type of local business + a city&quot; into a CSV of businesses with ONE verified email each, the owner&apos;s name where possible, and the phone.</P>
              <Ul>
                <li>Python, one CLI, each stage saves its results to disk so a crash or re-run never pays twice.</li>
                <li>Input: <C>--query &quot;electrician&quot; --query &quot;electrical contractor&quot; --bbox west,south,east,north --state CO</C></li>
                <li>Output CSV columns: <C>name, category, address, city, state, phone_e164, website, domain, place_id, rating, reviews, source, owner_name, email, email_status, email_route, social_facebook, social_instagram, social_linkedin</C>.</li>
                <li>Stages, in order: preflight → discover (part 2) → add licence lists (part 3) → filter (part 2) → find the email (part 4) → verify (part 5) → wrong-business check (part 6) → store and reuse (part 5) → export.</li>
                <li>Preflight, before anything else: read the balance of every paid API the run uses (verifier, second verifier, email finder, proxy). If a required one is at zero, STOP with an error naming it. Never log &quot;skipped&quot; and carry on: a dead vendor silently cuts your coverage and you won&apos;t notice.</li>
                <li>Write a test for each stage before the code, with the network mocked.</li>
              </Ul>
            </Part>

            <Part n={2} title={PARTS[1][1]}>
              <P>Google Maps stops at ~120 results for one search, so one search per city misses most businesses. Tile the city instead.</P>
              <Ul>
                <li>Endpoint: the same request the Maps web app makes, <C>https://www.google.com/search?tbm=map&amp;...</C> with the map centre, zoom and viewport in the <C>pb</C> parameter. It returns 20 places per page. (If you&apos;d rather not build this, any Google Maps scraping API works; the tiling still applies.)</li>
                <li>Tiling: project the bounding box at zoom 14, split it into viewport-sized tiles (800 px tall), 20% overlap between tiles, cap at 500 tiles.</li>
                <li>Per tile: run each search term, follow up to 3 pages (offset 0, 20, 40).</li>
                <li>Dedupe on Google <C>place_id</C>. Drop results outside the box or in the wrong state.</li>
                <li>Proxy: a rotating residential proxy is mandatory at scale. Without one Google rate-limits you after a few tiles (HTTP 429). With one we ran 15,300 requests with 0 errors.</li>
                <li>Politeness: at least 100 ms between requests, 4 retries with backoff on 429/5xx, 4 to 16 tiles in parallel.</li>
                <li>Search terms: the trade&apos;s own nouns only (&quot;electrician&quot; + &quot;electrical contractor&quot;, &quot;plumber&quot; + &quot;plumbing contractor&quot;). Adding &quot;company&quot;, &quot;services&quot; or &quot;repair&quot; returned EV chargers, auto shops and utilities: zero extra electricians across 5 extra phrasings.</li>
                <li>Keep per place: name, all categories, address, phone, website, rating, review count, lat/lng, <C>place_id</C>, cid.</li>
                <li>Then FILTER before you pay for anything: keep or drop on Google&apos;s own category labels (allow list + deny list) plus a name regex for obvious junk (supply stores, hardware stores, inspectors, franchise HQs). Only send genuinely unclear rows to an LLM for an in / out / uncertain call. Do NOT filter on a B2B database&apos;s industry tag: one database held 4,270 companies in a city and tagged 28 of them correctly. Keep dropped rows in the output marked <C>prefiltered</C>, never silently delete them.</li>
              </Ul>
              <Bench>Salem OR property managers, 263 unique from tiling vs 200 from a single search; Greater London dentists, 1,976 unique in 28 seconds.</Bench>
            </Part>

            <Part n={3} title={PARTS[2][1]}>
              <P>Many US states publish every licensed contractor as free open data. These businesses often have no Google Maps listing, so they get far less cold email.</P>
              <Ul>
                <li>Colorado (no key needed): <C>https://data.colorado.gov/resource/7s5z-vewr.json</C> filter <C>licensetype=&apos;EC&apos;</C> (electrical contractor) and <C>city=&apos;Fort Collins&apos;</C>, keep <C>licensestatusdescription</C> starting with &quot;Active&quot;. Fields: entityname, city, state, mailzipcode, licensetype, licensenumber.</li>
                <li>Texas (TDLR): <C>https://data.texas.gov/resource/7358-krk7.json</C>, includes phone and address.</li>
                <li>Washington and Oregon publish theirs with phone and address too. Search &quot;&lt;state&gt; contractor license data download&quot; for others.</li>
                <li>These are Socrata APIs: page with <C>$limit</C> and <C>$offset</C>, filter with <C>$where</C>.</li>
                <li>Fuzzy-match against your Maps list (lowercase, strip punctuation and LLC/Inc/Co) and keep only the ones Maps didn&apos;t have, tagged <C>source=registry</C>.</li>
                <li>Registry rows have no website: Google &quot;&lt;company name&gt; &lt;city&gt;&quot; and take the first result that isn&apos;t a directory (Yelp, BBB, Facebook, Angi, Houzz, Yellowpages, Mapquest, Bizapedia).</li>
              </Ul>
              <Bench>Colorado had 106 active electrical contractors in Fort Collins; ~75 of them were not on Google Maps at all.</Bench>
            </Part>

            <Part n={4} title={PARTS[3][1]}>
              <P>Run it in tiers. Verify each tier in ONE bulk call across all businesses; only businesses still without a deliverable email move to the next tier. Guesses then only get verified where nothing better exists.</P>
              <Card title="Step 1: their own website + a B2B database">
                <Ul>
                  <li>Crawl the homepage plus the contact/about pages it actually links to (max 3 pages, 12 s timeout each, 12 to 20 sites in parallel). Extract plain addresses, <C>mailto:</C> links and Cloudflare-obfuscated ones (<C>data-cfemail</C>, XOR-decode with the first byte).</li>
                  <li>Keep an address only if it&apos;s at the business&apos;s own domain, or a free-mail address (gmail etc.) that appears as a <C>mailto:</C> on their own site.</li>
                  <li>This alone found a verified email for about half of all businesses, free.</li>
                  <li>Then look the domain up in a B2B contact database (we use QuickEnrich).</li>
                </Ul>
              </Card>
              <Card title="Step 2: find the owner, then their email">
                <Ul>
                  <li>Give an LLM the crawled page text and ask for the owner / founder / president / principal with the exact quote. Reject any name not literally in the text.</li>
                  <li>No name on the site: Google <C>site:linkedin.com/in &quot;&lt;company&gt;&quot; owner OR founder OR president</C> and accept a name only when the result names the company.</li>
                  <li>Email finder on name + domain (we use DiscoLike email-find, billed only on a proven hit).</li>
                  <li>No finder: generate <C>first.last</C>, <C>flast</C>, <C>first</C>, <C>firstlast</C>, <C>f.last</C>, <C>firstl</C>, <C>last</C> and verify.</li>
                </Ul>
              </Card>
              <Card title="Step 3: role guesses, last">
                <Ul><li><C>info@</C>, <C>office@</C>, <C>contact@</C>, <C>admin@</C>, <C>sales@</C> at the domain.</li></Ul>
              </Card>
              <Bench>The catch-all trap: on catch-all domains (domains that accept mail for any address), email finders return a pattern GUESS that looks exactly like a proven hit. We checked 22 of those guesses: 21 were wrong. Never accept a finder result flagged as a catch-all pattern.</Bench>
            </Part>

            <Part n={5} title={PARTS[4][1]}>
              <Card title="Verification">
                <Ul>
                  <li>Primary verifier: QuickEnrich verify (free on our plan). Run it in bulk, one call across the whole list. Save the job id before polling so a crash re-pulls for free.</li>
                  <li><C>deliverable</C> = keep. <C>invalid</C> = drop.</li>
                  <li><C>catch_all</C> / <C>unknown</C> / no verdict from QuickEnrich on a NAMED address (<C>jane@</C>): send to OrbiSearch, the catch-all verifier. It only resolves a catch-all when it finds a real signal: a guessed address on a catch-all domain comes back <C>risky</C>, so hold it, never count it as verified.</li>
                  <li><C>catch_all</C> on a ROLE address (<C>info@</C>, <C>office@</C>): do NOT pay to verify it. Even the best verifier can&apos;t detect those bounces: tested against 48 addresses that had actually bounced, it passed 31 to 34 of them. Park them in a separate low-confidence column.</li>
                  <li>An address a verifier never returned a verdict for is UNMEASURED, not dead.</li>
                </Ul>
              </Card>
              <Card title="Never pay twice">
                <Ul>
                  <li>Postgres table <C>verified_emails(email, domain, verdict, source, verified_at)</C>.</li>
                  <li>Before any paid step, look the domain up: a deliverable email verified within the last 60 days is reused at zero cost.</li>
                  <li>Database emails go stale: anything last verified more than 60 days ago gets re-verified (a ~90-day-old batch bounced 5.4% vs 4.4% for fresh ones).</li>
                  <li>If the database is unreachable, carry on without it (fail open).</li>
                </Ul>
              </Card>
            </Part>

            <Part n={6} title={PARTS[5][1]}>
              <P>A verifier only proves the mailbox exists, not that it belongs to this business. Web pages carry footer and privacy-policy addresses of web agencies, regulators and parent companies, and they all verify fine. Keep an email only if:</P>
              <Ul>
                <li>its domain is the business&apos;s domain or a subdomain of it, OR</li>
                <li>it&apos;s free-mail found as a <C>mailto:</C> on the business&apos;s own site, OR</li>
                <li>its domain shares a distinctive word (4+ letters, not inc/llc/group/services/properties) with the business name or domain.</li>
              </Ul>
              <P>Drop the rest and log how many. In our test one commercial tool returned 19 &quot;verified&quot; emails that belonged to someone else, including a South African privacy regulator and a US state attorney general&apos;s office.</P>
            </Part>

            <Part n={7} title={PARTS[6][1]}>
              <div className="mt-5 overflow-x-auto rounded-xl border border-[#d9e3f1] bg-white">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-[#e6edf8] text-[#153e75]"><tr><th className="px-4 py-3 font-semibold">Job</th><th className="px-4 py-3 font-semibold">What we use</th><th className="px-4 py-3 font-semibold">Cost</th></tr></thead>
                  <tbody>
                    {TOOLS.map(([job, tool, cost]) => (
                      <tr key={job} className="border-t border-[#d9e3f1] align-top"><td className="px-4 py-3 font-medium">{job}</td><td className="px-4 py-3 text-[#52647b]">{tool}</td><td className="px-4 py-3 text-[#52647b]">{cost}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <P>What one real build cost: 3,123 local businesses, $29.40 in vendor spend, 2,369 verified emails. About 1.2 cents per verified email. Prices are from our runs; check current ones before you budget.</P>
              <P>Extras worth adding: normalise phones to E.164, and pull facebook / instagram / linkedin / x / youtube / tiktok profile links from the homepage you already fetched (ignore share and plugin links).</P>
            </Part>

            <div className="rounded-2xl bg-[#122b4b] p-6 text-white sm:p-9">
              <h2 className="text-2xl font-semibold tracking-tight">Get the whole thing</h2>
              <p className="mt-3 leading-relaxed text-[#c0cde0]">One click copies the entire document. Paste it into Claude Code and say &quot;build this&quot;.</p>
              <CopyButtons />
            </div>
          </article>
        </div>
      </div>
      <footer className="border-t border-[#d9e3f1] px-6 py-6 text-center text-xs text-[#52647b]">Maxionlabs · Local business list-building system</footer>
    </main>
  )
}

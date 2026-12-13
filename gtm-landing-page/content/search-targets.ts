/**
 * The queries we are allowed to build pages for (MAX-738, Max 2026-11-16: "only do pages around what they search, my ICP").
 *
 * Rule: no evidence, no page. Before a new guide, add its query here with evidence measured live, then set
 * `targetQuery` on the page's PAGE export. test/seo-gates.test.tsx fails when a page's query is missing, not owner-side,
 * older than 90 days, has no evidence, has volumeUS under 10, or has a producer-side SERP (unless the page is listed in
 * PAGES_WITHOUT_EVIDENCE, which the test reports).
 *
 * evidence.autocomplete: exact strings Google autocomplete returned that equal or extend the query, from
 *   https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<query> (free, curl).
 *   Off-intent strings (job, life, music-producer variants) are left out. Empty means Google returned nothing on-intent.
 * evidence.ahrefsBucket: Ahrefs free Keyword Generator US volume bucket, from OPS
 *   knowledge_base/maxionlabs-acquisition/content/seo-icp-search-demand-2026-11-15.md (measured 2026-11-15).
 * volumeUS: Serpstat region_queries_count for g_us, pulled through treg (about $0.0005 a keyword):
 *   treg call serpstat.google.keywords.volume --method POST --data '{"method":"SerpstatKeywordProcedure.getKeywordsInfo",
 *   "id":"1","params":{"se":"g_us","keywords":["<query>", ...]}}'. null = Serpstat has no row for the keyword (2026-11-16).
 * icp: who the top 10 Google results are written for, read live (treg call anyapi.google.serp.organic, gl=us hl=en,
 *   about $0.0005 a query, 2026-11-16). owner = growing an agency, hiring, agency marketing, agency operations.
 *   producer = lead vendors selling to individual agents, life, health, auto, Medicare, final expense, "for agents",
 *   job seekers. mixed = at least two owner-side results in a SERP that is otherwise producer-side or generic B2B.
 *   basis is one line a reader can check against the SERP.
 * side: the demand doc's owner-vs-solo classification of the query's wording (kept for the record; icp is the live read).
 * checked: the date the autocomplete strings were pulled live.
 */

export type SearchTarget = {
  query: string
  side: 'owner' | 'producer' | 'mixed'
  evidence: {
    autocomplete: string[]
    ahrefsBucket?: '<100' | '>100' | '>1000'
    other?: string
  }
  checked: string
  volumeUS: number | null
  volumeSource: 'treg serpstat g_us'
  icp: { audience: 'owner' | 'producer' | 'mixed'; basis: string; checked: string }
  page?: string
}

const VOL = 'treg serpstat g_us' as const
const SERP_DATE = '2026-11-16'

export const SEARCH_TARGETS: SearchTarget[] = [
  {
    query: 'commercial insurance appointment setting',
    side: 'owner',
    evidence: {
      autocomplete: ['commercial insurance appointment setting'],
      ahrefsBucket: '<100',
      other: 'Also returned under the seeds "insurance appointment setting" and "commercial insurance appointment".',
    },
    checked: '2026-11-16',
    volumeUS: 10,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '3 of 9 results are vendors selling to agencies (Superhuman Prospecting, Hitrate, Flatworld), 3 are "for insurance agents" tips, 1 is an Indeed jobs page, 1 r/sales thread; nobody writes for commercial owners by name.',
      checked: SERP_DATE,
    },
    page: '/commercial-insurance-appointment-setting',
  },
  {
    query: 'insurance appointment setting services',
    side: 'owner',
    evidence: { autocomplete: ['insurance appointment setting services'], ahrefsBucket: '>100' },
    checked: '2026-11-16',
    volumeUS: 20,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '4 of 9 results are vendors selling to agencies or B2B buyers (Belkins, MarketReach, LaunchLeads, truep4p), 3 are life or captive-agent pieces, 1 YouTube for agents, 1 Quora thread.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'appointment setting for insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      ahrefsBucket: '<100',
      other: 'Google returned only agent-side variants: "appointment setting for insurance agents", "appointment setters for insurance agents".',
    },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'producer',
      basis:
        '5 of 10 results are for individual agents (Ritter, Connections Magazine, a final-expense setter, r/InsuranceAgent, insurance-forums), 1 Indeed jobs page, 2 sell to agencies (Hitrate, Sonant), 2 r/sales threads.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'should i hire another insurance producer',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        '0 suggestions 2026-11-16, same for "hire another insurance producer", "how to hire an insurance producer", "how to hire a commercial insurance producer", "cost to hire an insurance producer", "insurance agency hiring producer". The AI Overview for "should my insurance agency hire an appointment setter or another producer" frames it as meetings vs closing capacity (SERP 2026-11-15). Owner question, no measured demand. The page built for it (/hire-producer-or-book-meetings) was retargeted onto "insurance producer compensation" on 2026-11-16.',
    },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '2 of 9 results are for agency owners (r/Insurance "Hiring New Agents", AgentSync producer management); 5 are consumer pages on switching to an independent agent; Google reads the query as a consumer one.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'insurance producer compensation',
    side: 'owner',
    evidence: {
      autocomplete: ['insurance producer compensation', 'insurance producer compensation models'],
      ahrefsBucket: '<100',
      other:
        'Owner pay-structure threads on r/InsuranceAgent (titles, 2026-11-15). Salary variants in the same list are job seekers. Re-checked live 2026-11-16: both strings still returned.',
    },
    checked: '2026-11-16',
    volumeUS: 10,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '2 of 9 results are written for owners paying producers (Big I Virtual University base-and-growth method, SmartChoice producer commission structure), 6 are carrier compensation-disclosure pages (AIG, Hartford, Chubb, NAIC, IAT, GatherGuard), 1 r/InsuranceAgent earnings thread.',
      checked: SERP_DATE,
    },
    page: '/hire-producer-or-book-meetings',
  },
  {
    query: 'insurance producer validation',
    side: 'owner',
    evidence: { autocomplete: ['insurance producer validation'] },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '3 of 9 results are written for owners (IA Magazine "Road to Riches", Agency Consulting, ReSource Pro), 4 are licence-verification homonyms (NIPR twice, Colorado DORA, AgentSync), 1 Pie Insurance piece for agents, 1 recruiter validation schedule.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'what is a qualified commercial insurance appointment worth',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        '0 suggestions for "qualified commercial insurance appointment", "how much does an insurance appointment setter cost" and "insurance appointment setter cost" (2026-11-16). SERP 2026-11-15: AI Overview present, top 10 is book-valuation pages, nobody answers it. PAA "How much should I pay an appointment setter?". The page built for it (/commercial-insurance-appointment-cost) was folded into /pricing on 2026-11-16.',
    },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '0 of 9 results answer the question: 4 are agency-valuation pages for owners selling an agency, 5 are business-insurance quote pages for consumers.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'how much does an appointment setter cost',
    side: 'mixed',
    evidence: {
      autocomplete: ['how much does an appointment setter cost', 'how much does appointment setting cost', 'how much do appointment setters cost'],
      other:
        'B2B buyers across industries; job-seeker strings left out. Insurance-specific shapes all returned 0 (2026-11-16): "how much does an insurance appointment setter cost", "insurance appointment setting cost", "cost per appointment insurance", "pay per appointment insurance". Was the target of /commercial-insurance-appointment-cost, folded into /pricing 2026-11-16.',
    },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '7 of 10 results are generic B2B buyer guides on setter cost (LeadRiver, r/b2bmarketing, Smirnov, TalentAlliance, ContractorTalk, SetSmart, SalesTactics), 2 are salary or jobs pages, 1 r/VirtualAssistant; 0 insurance-specific.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'how much do insurance leads cost',
    side: 'mixed',
    evidence: {
      autocomplete: ['how much do insurance leads cost'],
      other: 'The other suggestions are life, health and auto (personal lines).',
    },
    checked: '2026-11-16',
    volumeUS: 30,
    volumeSource: VOL,
    icp: {
      audience: 'producer',
      basis:
        '10 of 10 results price life, health or final-expense leads for individual agents (two r/InsuranceAgent threads, a Facebook group, ActiveProspect, Aged Lead Store twice, GetInsureLeads, The Price Group, LeadDistro); 0 commercial.',
      checked: SERP_DATE,
    },
  },
  // Secondary queries the same page ranks for, no schema field for them (2026-11-16): "commercial insurance lead
  // generation" 210/mo and "insurance lead generation agency" 260/mo, both treg serpstat g_us, checked 2026-11-16.
  // Same top-10 intent as the target query, so one page; a second would cannibalize.
  {
    query: 'commercial insurance leads',
    side: 'mixed',
    evidence: {
      autocomplete: [
        'commercial insurance leads',
        'commercial insurance leads for agents',
        'commercial insurance leads for sale',
        'commercial insurance lead generation',
        'commercial insurance lead generation companies',
        'commercial insurance lead sources',
      ],
      ahrefsBucket: '>100',
      other: 'The demand doc reads this cluster as mostly producers buying leads; the page has to filter for owners in its first screen.',
    },
    checked: '2026-11-16',
    volumeUS: 260,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '6 of 8 results are lead vendors or prospecting tips for individual agents (SmartChoice, Expandi, Nationwide agent blog, insuranceleads.com, two YouTube videos), 2 address agencies (Nexpro lead generation for agencies, InsuranceLeadReviews).',
      checked: SERP_DATE,
    },
    page: '/commercial-insurance-leads',
  },
  {
    query: 'is buying insurance leads worth it',
    side: 'mixed',
    evidence: {
      autocomplete: ['is buying insurance leads worth it'],
      other: '"are commercial insurance leads worth it" returned 0 suggestions (2026-11-16).',
    },
    checked: '2026-11-16',
    volumeUS: 1,
    volumeSource: VOL,
    icp: {
      audience: 'producer',
      basis:
        '10 of 10 results are life or personal-lines agents weighing bought leads (EverQuote, two r/InsuranceAgent threads, three Facebook groups, SmartFinancial twice, insuranceleads.com); 0 agency owners.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'how to grow an insurance agency',
    side: 'owner',
    evidence: {
      autocomplete: ['how to grow an insurance agency', 'how to grow an independent insurance agency'],
      ahrefsBucket: '<100',
      other:
        '"why is my insurance agency not growing", "insurance agency not growing", "insurance agency stopped growing" and "how to grow commercial lines" all returned 0 (2026-11-16).',
    },
    checked: '2026-11-16',
    volumeUS: 50,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        '6 of 10 results are written for agency owners or founders (two LinkedIn pieces, an r/InsuranceAgent owner thread, Brightway, a YouTube agency-growth video, Ease), 4 are solo agents starting out or growing a personal book.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'insurance agency growth',
    side: 'owner',
    evidence: {
      autocomplete: ['insurance agency growth', 'insurance agency growth strategies', 'insurance agency growth calculator'],
      ahrefsBucket: '>100',
    },
    checked: '2026-11-16',
    volumeUS: 50,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        '9 of 9 results are written for agency owners (Renaissance, two r/InsuranceAgent owner threads, Zywave, Sage, SIAA, Applied GA, a LinkedIn growth-strategies piece, Kaplan).',
      checked: SERP_DATE,
    },
    page: '/why-insurance-agency-stopped-growing',
  },
  {
    query: 'abstrakt marketing group reviews',
    side: 'mixed',
    evidence: {
      autocomplete: [
        'abstrakt marketing group reviews',
        'abstrakt marketing group reviews reddit',
        'abstrakt marketing group bbb',
        'abstrakt marketing group scam',
        'abstrakt marketing group google reviews',
      ],
      other:
        'Buyers shopping the category, mixed with job seekers ("glassdoor", "employee reviews" in the same list). "abstrakt marketing alternatives" and "abstrakt alternative" returned 0.',
    },
    checked: '2026-11-16',
    volumeUS: 210,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '6 of 10 results are buyer-side review or complaint pages (BBB, Trustpilot, Trustindex, iTRate, two r/StLouis threads), 4 are employee reviews on Indeed and Glassdoor; the buyers are B2B companies of every kind, not insurance-specific.',
      checked: SERP_DATE,
    },
    page: '/abstrakt-alternative',
  },
  {
    query: 'x date insurance',
    side: 'mixed',
    evidence: { autocomplete: ['x date insurance', 'x date insurance leads'], ahrefsBucket: '<100' },
    checked: '2026-11-16',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '3 of 6 results are the Insurance Xdate lead vendor\'s own surfaces (site, App Store, Facebook), 1 "how insurance agents use x-dates" explainer, 1 Insurance Journal forum on buying x-date data, 1 InsuredMine agency-automation page.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'insurance agency marketing',
    side: 'owner',
    evidence: {
      autocomplete: ['insurance agency marketing', 'insurance agency marketing ideas'],
      other:
        '7 of 10 autocomplete strings are brand navigation for Insurance Agency Marketing Services Inc (an IMO), including "topeka", "reviews", "photos" and "jobs"; left out above. Rejected at the ICP gate, see REJECTED_TARGETS.',
    },
    checked: '2026-11-16',
    volumeUS: 140,
    volumeSource: VOL,
    icp: {
      audience: 'producer',
      basis:
        '5 of 10 results are the IMO brand Insurance Agency Marketing Services Inc or a homonym, 4 are personal-lines agent marketing tips, 0 are written for commercial agency owners.',
      checked: SERP_DATE,
    },
  },
  {
    query: 'best appointment setting company for commercial insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (Max approved 2026-11-21, MAX-738). OPS _system/data/ai-visibility/runs.csv 2026-11-21: ChatGPT answered this exact question naming Abstrakt and CFE Marketing, citing abstraktmg.com, cfemarketingservices.com, leadsurex.com, superhumanprospecting.com, gensales.com, switchstack.io; 4 of the 5 cited best-of lists rank their own author first; Maxionlabs cited 0 of 20 questions. Google autocomplete returned nothing for the query or "best appointment setting company for insurance" (2026-11-21); "best appointment setting companies" returns itself, "top appointment setting companies", "best b2b appointment setting services". Serpstat volume not measured: treg serpstat returned "Limits exceeded" on 2026-11-21.',
    },
    checked: '2026-11-21',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '9 results (treg anyapi gl=us, 2026-11-21): 3 vendor comparison or best-of lists (vahorizon.site twice, abstraktmg.com best-of), 1 insurance appointment vendor (Signature Marketing), 3 producer-side (LinkedIn post for agents, a YouTube agent lead video, a Redbird senior-market jobs page), 1 Quora thread on carrier appointments, 1 generic B2B guide (b2brocket).',
      checked: '2026-11-21',
    },
    page: '/best-appointment-setting-companies-commercial-insurance',
  },
  {
    query: 'insurance agency valuation',
    side: 'mixed',
    evidence: {
      autocomplete: [
        'insurance agency valuation',
        'insurance agency valuation rule of thumb',
        'insurance agency valuation multiples',
        'insurance agency valuation calculator',
        'insurance agency valuations 2025',
        'insurance agency valuation consultants',
        'insurance agency valuation companies',
      ],
      other:
        'Google autocomplete pulled live 2026-11-23. Volume 140 a month US from treg google.keywords.volume on 2026-11-23 (210 a month in Dec 2025 to Feb 2026, 140 since Aug 2026); the cluster (rule of thumb, multiples) was 220 on Serpstat 2026-11-16. "insurance agency perpetuation plan" returns only itself on autocomplete and has no volume row, so it is a section of this page, not a page. Exit-minded owner, awareness traffic.',
    },
    checked: '2026-11-23',
    volumeUS: 140,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        '9 of 9 results (treg anyapi gl=us, 2026-11-23) are written for agency owners or buyers: 3 M&A advisors or valuation firms (agencybrokerage.com, sicafletcher.com, reaganconsulting.com), 2 trade bodies (iiadallas.org, independentagent.com), 1 r/InsuranceAgent thread, 3 calculators or benchmark pages (theidudes, bizbuysell, sonant). None is about growing the agency, so the reader is exit-minded and the page says it is not a valuation and not for solo agents.',
      checked: '2026-11-23',
    },
    page: '/insurance-agency-valuation',
  },
  {
    query: 'outsourced SDR for an independent insurance agency',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check gap 2026-11-28). OPS _system/data/ai-visibility/runs.csv: ChatGPT-search was asked this exact question 7 times on 2026-11-28 and cited Maxionlabs 0 times; cfemarketingservices.com, callingagency.com, abstraktmg.com and leadsurex.com were cited (cited-domain read from the caller brief, the local runs.csv held only the 2026-11-16 and 2026-11-21 runs of this question on 2026-11-30). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-28',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The cited sources are vendors selling outsourced SDR or appointment services to insurance agencies (cfemarketingservices.com, callingagency.com, abstraktmg.com, leadsurex.com); the reader is an agency owner, but the vendor pages also serve producers and solo agents, so the page says who it is not for.',
      checked: '2026-11-28',
    },
    page: '/outsourced-sdr-insurance-agency',
  },
  {
    query: 'cfe marketing services alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check cited rival 2026-11-28). cfemarketingservices.com is the rival our weekly ChatGPT-search check cited most often (OPS _system/data/ai-visibility/runs.csv, read from the caller brief 2026-11-30; the local file was not re-opened). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. CFE sells appointment setting to US B2B companies and lists commercial insurance agencies as one industry (cfemarketingservices.com, read 2026-11-30), so a reader of this query can be an agency owner or a buyer from any industry. The page says who it is not for.',
      checked: '2026-11-30',
    },
    page: '/cfe-marketing-alternative',
  },
  {
    query: 'leadsurex alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check cited rival 2026-11-28, page requested by Max 2026-11-30). leadsurex.com sells commercial insurance appointment setting to agencies and exclusive appointments to agents (read 2026-11-30). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. LeadSureX sells to commercial lines agencies (brokerages with 2 to 50 producers named as the fit) and to individual agents buying single appointments (leadsurex.com, read 2026-11-30), so a reader can be an owner or a producer. The page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/leadsurex-alternative',
  },
  {
    query: 'getinsureleads alternative',
    side: 'mixed',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check cited rival 2026-11-28, page requested by Max 2026-11-30). getinsureleads.com sells leads to agents, mostly personal lines (read 2026-11-30). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. InsureLeads sells leads to individual agents and agencies, mostly Medicare, final expense, life, auto and home, with Commercial Truck the one commercial line (getinsureleads.com, read 2026-11-30). The reader is often a producer or solo agent, so the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/getinsureleads-alternative',
  },
  {
    query: 'lead orchard alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check cited rival 2026-11-28, page requested by Max 2026-11-30). leadorchard.com sells exclusive commercial P&C insurance appointments to agents (read 2026-11-30). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Lead Orchard sells appointments to commercial P&C agents, with plans split by business size and no agency size named (leadorchard.com, read 2026-11-30), so a reader can be an owner or a producer. The page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/lead-orchard-alternative',
  },
  {
    query: 'quality contact solutions alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check cited rival 2026-11-28, page requested by Max 2026-11-30). qualitycontactsolutions.com sells outsourced call center programs, with an insurance agency page (read 2026-11-30). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Quality Contact Solutions runs outbound call center programs for insurance agencies and other industries, and its insurance page does not say commercial lines (qualitycontactsolutions.com, read 2026-11-30). The reader can be an owner or a producer, so the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/quality-contact-solutions-alternative',
  },
  {
    query: 'aptix technology alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check 2026-12-05: Aptix Technology cited on 5 of 7 ChatGPT-search answers to "appointment setting services for insurance agencies" and 2 of 7 to "outsourced SDR for an independent insurance agency"). Google autocomplete 2026-12-05: "aptix technology" returns only itself, "aptix technology alternative" and "aptix appointment setting" return nothing. Serpstat volume not measured.',
    },
    checked: '2026-12-05',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Aptix Technology is a software studio whose insurance appointment setting page is written for U.S. insurance agencies, offers a $149 one-week pilot on leads you supply, and does not say commercial lines (aptixtechnology.com, re-read 2026-12-13; on 2026-12-05 the page listed life, health and final expense agents first). The reader can be an owner or a producer, so the page says in the first 200 words who it is not for.',
      checked: '2026-12-05',
    },
    page: '/aptix-technology-alternative',
  },
  {
    query: 'sets and shows alternative',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI check 2026-12-05: setsandshows.com cited on 4 of 7 ChatGPT answers to "appointment setting services for insurance agencies"). Google autocomplete for "sets and shows" returns the brand name only (brand navigation), nothing for "sets and shows alternative" (2026-12-05). Serpstat volume not measured.',
    },
    checked: '2026-12-05',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Sets and Shows sells weekly setter plans to insurance agents and agencies, names no line of insurance, and its testimonials and Call Authorization form point to life agency hierarchies (setsandshows.com, read 2026-12-05). The reader can be an owner or a producer, so the page says in the first 200 words who it is not for.',
      checked: '2026-12-05',
    },
    page: '/sets-and-shows-alternative',
  },
  {
    query: 'workers comp appointment setting',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "how do I get workers comp appointments with 5 to 200 employee businesses without hurting my agency relationships"; ChatGPT-search answers cited many different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The 2026-11-30 AI answers cited state regulators, trade associations and carriers (insurance.ca.gov, content.naic.org, pianational.org, ffvamutual.com), so the reader is an agency owner or a producer; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/workers-comp-appointment-setting',
  },
  {
    query: 'prospecting when incumbent agent finds out',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "how do I get a first meeting with a business owner when the incumbent agent will find out"; ChatGPT-search answers cited 7 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The question is an agency owner or producer asking how to approach an owner who has an agent, so the reader may be a producer; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/prospecting-when-incumbent-agent-finds-out',
  },
  {
    query: 'owner top producer add outbound',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "the owner is the top producer and growth stops when I step out, how do I add outbound without hiring"; ChatGPT-search answers cited 7 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The asker is an agency owner who is also the top producer, so the reader is owner-side; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/owner-top-producer-add-outbound',
  },
  {
    query: 'cold email commercial insurance agency',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-12-05: "how does cold email work for commercial insurance agencies"; 0 of 7 answers cited us, weak field: verdeoutreach.com, static.aviva.io, ftc.gov, rdmarketing.co.uk, 3 or fewer of 7 each). Google autocomplete 2026-12-05 empty for "cold email commercial insurance", "cold email for insurance agency" and "cold email insurance agency". Serpstat volume not measured.',
    },
    checked: '2026-12-05',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Owners of commercial agencies ask it, but so do solo and personal lines agents, so the page says in the first 200 words who it is not for.',
      checked: '2026-12-05',
    },
    page: '/cold-email-commercial-insurance-agency',
  },
  {
    query: 'new commercial producer validation',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "how long does a new commercial insurance producer take to validate and how do I protect the draw"; ChatGPT-search answers cited many different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The 2026-11-30 AI answers cited a mix of carrier blogs, state regulators and law sites (pieinsurance.com, nipr.com, ldi.la.gov, law.counselstack.com), so the reader may be an owner or a producer; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/new-commercial-producer-validation',
  },
  {
    query: 'commercial insurance producer pay structure',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target (AI-check question "how should I structure pay for a first commercial insurance producer": 0 of 7 ChatGPT-search answers cite us; insurancejournal.com, independentagent.com and ilbigi.org cited in 3 of 7, thehartford.com in 2). Google autocomplete 2026-12-05 for this query returned only neighbours ("commercial insurance agent commission structure", "commercial insurance producer salary", "how much do commercial producers make"); "insurance producer pay structure" returned "insurance producer pay structures renewal commissions and bonuses". Serpstat volume not measured (treg balance too low, 2026-12-05).',
    },
    checked: '2026-12-05',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read (treg balance too low, 2026-12-05). The AI answers cite agency-management sources (independentagent.com, insurancejournal.com, ilbigi.org) written for agency owners, but "producer pay" also pulls job seekers; the page says in the first 200 words who it is not for.',
      checked: '2026-12-05',
    },
    page: '/commercial-insurance-producer-pay-structure',
  },
  {
    query: 'target list nobody to make the phone calls',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "we have a list of who we want to write but nobody to make the phone calls, what do we do"; ChatGPT-search answers cited 8 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        'Not a live Google SERP read. The question comes from agency owners on sales calls (we have the list, nobody to call), so the reader is an owner or a decision-maker who owns the list; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/target-list-nobody-to-call',
  },
  {
    query: 'win commercial accounts before renewal',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-12-05, owner-worded question: "how do I win commercial accounts before renewal"; 0 of 7 answers cited us, top cited domains gov.uk, pmi.org, gartner.com, all off topic). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-05',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        'Not a live Google SERP read. Renewal timing and X-date questions come from agency owners on sales calls (seo-call-mined-questions-2026-11-30: "this is the busiest time of the year", 6/19 calls on renewal timing); the page says in the first 200 words who it is not for.',
      checked: '2026-12-05',
    },
    page: '/win-commercial-accounts-before-renewal',
  },
  {
    query: 'appointment setting pilot insurance agency',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "what should an appointment setting pilot for an insurance agency include and what should it cost"; ChatGPT-search answers cited 8 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        'Not a live Google SERP read. The question is an owner weighing a vendor pilot, so the reader is an agency owner or principal; the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/appointment-setting-pilot-insurance-agency',
  },
  {
    query: 'cost per qualified meeting calculator',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check question 2026-11-28: how much should I pay for a qualified commercial insurance meeting). Cost per meeting against the commission on one account is an objection on 6 of 19 insurance sales calls (knowledge_base/maxionlabs-acquisition/seo-call-mined-questions-2026-11-30.md, RECORDED). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The question comes from agency owners on sales calls and from our AI check, but "cost per qualified meeting" is generic B2B wording that SDR vendors and sales teams also search, so the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/cost-per-qualified-meeting-calculator',
  },
  {
    query: 'commercial insurance appointment glossary',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'Glossary page, SEO backlog item 11 (2026-11-30). Not Google demand: Google autocomplete and Serpstat volume not measured. The page answers the definitional questions owners and AI answers raise about the terms in a vendor proposal.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. Insurance glossaries online are written for agents and consumers, so the page says inside the first 200 words that it is not for solo agents or personal lines shops.',
      checked: '2026-11-30',
    },
    page: '/commercial-insurance-appointment-glossary',
  },
  {
    query: 'virtual assistant cold calling insurance agency',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "I hired a VA to call for us and it did not work, what should an independent insurance agency do differently"; ChatGPT-search answers cited 7 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The question is worded the way agency owners say it on calls, but a producer or solo agent can ask it too, so the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/virtual-assistant-cold-calling-insurance-agency',
  },
  {
    query: 'employee benefits prospecting switch brokers',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (AI-check zero-citation question 2026-11-30, owner-worded call question: "how do I find prospects for employee benefits groups of 10 to 100 employees who are ready to switch brokers"; ChatGPT-search answers cited 7 different domains, none ours, run file _system/data/ai-visibility/runs-calls.csv). Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-11-30',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Not a live Google SERP read. The question is worded the way benefits agency owners say it on calls, but a producer or solo agent can ask it too, so the page says in the first 200 words who it is not for.',
      checked: '2026-11-30',
    },
    page: '/employee-benefits-prospecting-switch-brokers',
  },
  {
    query: 'best outsourced SDR companies for insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (Max approved batch 1b 2026-12-13, brief C7, MAX-738). Google autocomplete returned nothing for the query or its shorter wording (2026-12-13). Buyer question taken from the brief intent table, where CFE Marketing publishes best-of pages for the same topic. Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        'Not a live Google SERP read. The buyer is an agency owner choosing a provider, and the page names the audience in its first line. Max approved the page for this audience on 2026-12-13.',
      checked: '2026-12-13',
    },
    page: '/best/outsourced-sdr-companies-for-insurance-agencies',
  },
  {
    query: 'best lead generation companies for commercial insurance',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer target, not Google demand (Max approved batch 1b 2026-12-13, brief C7, MAX-738). Google autocomplete returned nothing for the query or its shorter wording (2026-12-13). CFE Marketing publishes a /best/ page for the same topic (read 2026-12-13). Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'owner',
      basis:
        'Not a live Google SERP read. The buyer is an agency owner choosing a provider, and the page names the audience in its first line. Max approved the page for this audience on 2026-12-13.',
      checked: '2026-12-13',
    },
    page: '/best/lead-generation-companies-for-commercial-insurance',
  },
  {
    query: 'best cold email agencies for insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 1 (2026-12-13) records vendor listicles from worqd.com, saleshive and quarrly in the results. A web search the same day for cold email agencies for insurance agencies returned vendor blogs and product pages (moderninbound.com, leadhaste.com, callingagency.com, saleshive.com), no independent review.',
      checked: '2026-12-13',
    },
    page: '/best/cold-email-agencies-for-insurance-agencies',
  },
  {
    query: 'best lead generation companies for independent insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 2 (2026-12-13) records vendor listicles from maverickmarketingllc, leadsnow and cufinder. The results are vendor-written lists for agents and agencies, mixed with consumer lead sellers.',
      checked: '2026-12-13',
    },
    page: '/best/lead-generation-companies-for-independent-insurance-agencies',
  },
  {
    query: 'best appointment setting companies for employee benefits brokers',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 3 (2026-12-13) records a cfemarketingservices.com /best/ page, toplead and ninetyout in the results. Vendor-written lists, plus trade press on appointment setting for benefits brokers.',
      checked: '2026-12-13',
    },
    page: '/best/appointment-setting-companies-for-employee-benefits-brokers',
  },
  {
    query: 'best appointment setting companies for workers comp agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 4 (2026-12-13) records that cfemarketingservices.com has a /best/ page for workers compensation insurance agencies. Vendor-written lists.',
      checked: '2026-12-13',
    },
    page: '/best/appointment-setting-companies-for-workers-comp-agencies',
  },
  {
    query: 'best cold calling companies for insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 6 (2026-12-13) records a callsavvys comparison and a cfemarketingservices.com /best/ page in the results. Vendor-written lists.',
      checked: '2026-12-13',
    },
    page: '/best/cold-calling-companies-for-insurance-agencies',
  },
  {
    query: 'best telemarketing companies for insurance agencies',
    side: 'owner',
    evidence: {
      autocomplete: [],
      other:
        'AI-answer and comparison-list target, not measured Google demand (Max approved 2026-12-13, MAX-738, SEO Desk brief C7). Search intent was read from the SERP on 2026-12-13 as recorded in the brief. Google autocomplete and Serpstat volume not measured.',
    },
    checked: '2026-12-13',
    volumeUS: null,
    volumeSource: VOL,
    icp: {
      audience: 'mixed',
      basis:
        'Brief C7 row 13 (2026-12-13) records callsavvys "9 Best Insurance Telemarketing Companies" and a cfemarketingservices.com /best/ page. Vendor-written lists.',
      checked: '2026-12-13',
    },
    page: '/best/telemarketing-companies-for-insurance-agencies',
  },
]

/** A query has evidence when Google autocomplete returned it (or an extension of it) or Ahrefs puts it in a bucket. */
export function hasEvidence(t: SearchTarget): boolean {
  return t.evidence.autocomplete.length > 0 || t.evidence.ahrefsBucket !== undefined
}

/** The volume floor a page's target must clear (Max, 2026-11-16): under 10 US searches a month is not a page. */
export const MIN_VOLUME_US = 10

/**
 * Live answer pages whose targetQuery has no measured demand or volume. Built before this gate existed (2026-11-16).
 * The test reports these; they are candidates to retitle onto a query with evidence, not models for the next page.
 * Empty since 2026-11-16: /hire-producer-or-book-meetings was retargeted and /commercial-insurance-appointment-cost
 * was folded into /pricing.
 */
export const PAGES_WITHOUT_EVIDENCE: string[] = [
  // An AI-answer page, not a search page: Max approved it 2026-11-21 (MAX-738) because ChatGPT answers this buyer question
  // from vendor-written lists. No autocomplete string, Serpstat volume unmeasured (limits exceeded). See its registry row.
  '/best-appointment-setting-companies-commercial-insurance',
  // AI-check gap 2026-11-28: ChatGPT-search asked this 7 times, cited us 0 times. No Google autocomplete or volume measured.
  '/outsourced-sdr-insurance-agency',
  // AI-check cited rival 2026-11-28: comparison pages for rivals the ChatGPT-search check cites. No Google autocomplete or volume measured.
  '/cfe-marketing-alternative',
  '/leadsurex-alternative',
  '/getinsureleads-alternative',
  '/lead-orchard-alternative',
  '/quality-contact-solutions-alternative',
  // AI-check cited rival 2026-12-05: Aptix cited on 5 of 7 and 2 of 7 ChatGPT-search answers. Autocomplete empty, no volume measured.
  '/aptix-technology-alternative',
  // AI-check cited rival 2026-12-05: setsandshows.com cited on 4 of 7 ChatGPT answers to "appointment setting services for insurance agencies". No volume measured.
  '/sets-and-shows-alternative',
  // AI-check zero-citation question 2026-11-30: ChatGPT-search answers cited 9 and 8 different domains for these owner questions
  // (3 answers each) and never us. No Google autocomplete or volume measured for either wording.
  '/workers-comp-appointment-setting',
  '/new-commercial-producer-validation',
  // AI-check question 2026-11-28: "how much should I pay for a qualified commercial insurance meeting". No Google autocomplete or volume measured.
  '/cost-per-qualified-meeting-calculator',
  // glossary, backlog item 11, 2026-11-30: a definitions page, no Google autocomplete or volume measured.
  '/commercial-insurance-appointment-glossary',
  // AI-check zero-citation questions 2026-11-30: ChatGPT-search answers cited 8 different domains for each owner-worded call question
  // and never us. No Google autocomplete or volume measured for either wording.
  '/target-list-nobody-to-call',
  '/appointment-setting-pilot-insurance-agency',
  // AI-check zero-citation question 2026-11-30: ChatGPT-search answers cited 7 different domains for each of these owner questions
  // and never us. No Google autocomplete or volume measured for either wording.
  '/virtual-assistant-cold-calling-insurance-agency',
  '/employee-benefits-prospecting-switch-brokers',
  // AI-check zero-citation question 2026-11-30: ChatGPT-search cited 7 different domains for each of these owner questions and never us.
  // No Google autocomplete or volume measured for either wording.
  '/prospecting-when-incumbent-agent-finds-out',
  '/owner-top-producer-add-outbound',
  // AI-check question "how should I structure pay for a first commercial insurance producer": 0 of 7 answers cite us (2026-12-05 brief).
  // Autocomplete returned no string equal to or extending the query; Serpstat volume not measured (treg balance too low, 2026-12-05).
  '/commercial-insurance-producer-pay-structure',
  // AI-check zero-citation question 2026-12-05: 0 of 7 answers cited us; no strong source cited. No autocomplete or volume measured.
  '/win-commercial-accounts-before-renewal',
  // AI-check zero-citation question 2026-12-05: 0 of 7 answers cited us. Google autocomplete empty for three wordings.
  '/cold-email-commercial-insurance-agency',
  // /best/ batch 1b, Max approved 2026-12-13 (brief C7): AI-answer targets. Autocomplete empty, no volume measured.
  '/best/outsourced-sdr-companies-for-insurance-agencies',
  '/best/lead-generation-companies-for-commercial-insurance',
  // /best/ comparison pages, batch 1a (MAX-738, SEO Desk brief C7, Max approved 2026-12-13): AI-answer and comparison-list targets, no autocomplete or volume measured.
  '/best/cold-email-agencies-for-insurance-agencies',
  '/best/lead-generation-companies-for-independent-insurance-agencies',
  '/best/appointment-setting-companies-for-employee-benefits-brokers',
  '/best/appointment-setting-companies-for-workers-comp-agencies',
  '/best/cold-calling-companies-for-insurance-agencies',
  '/best/telemarketing-companies-for-insurance-agencies',
]

/**
 * Queries looked at and rejected at the ICP gate, so nobody re-raises them. A page may not target any of these
 * (test/seo-gates.test.tsx). Volume is Serpstat g_us where it has a row.
 */
export const REJECTED_TARGETS: { query: string; reason: string; checked: string }[] = [
  {
    query: 'insurance agency marketing',
    reason:
      '140/mo, but 5 of the top 10 results are the IMO brand Insurance Agency Marketing Services Inc or a homonym, 4 are personal-lines agent tips, 0 are written for commercial agency owners; 7 of 10 autocomplete strings are IAMS brand navigation.',
    checked: '2026-11-16',
  },
  {
    query: 'commercial insurance marketing',
    reason: '"Marketing" is a job title in commercial insurance (the marketing rep places business with carriers); autocomplete returns salary and jobs strings.',
    checked: '2026-11-16',
  },
  {
    query: 'commercial lines marketing',
    reason: 'Same homonym: a commercial lines marketing rep is a role; autocomplete returns salary and jobs strings.',
    checked: '2026-11-16',
  },
  {
    query: 'how to get commercial insurance clients',
    reason: '1/mo on Serpstat g_us, and the SERP is written for producers building a personal book, not owners.',
    checked: '2026-11-16',
  },
]

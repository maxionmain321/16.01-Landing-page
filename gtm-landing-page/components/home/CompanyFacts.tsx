import { INK, LINE, MUTED } from '@/components/home/InsuranceHome'
import { COMPANY_FACTS, TRUST_QA } from '@/content/company-facts'

const linkCls = 'text-accent hover:underline underline-offset-4'

/** MAX-917: the Company facts definition list plus the short trust answers. Same markup and wording on /about and /reviews. */
export function CompanyFacts() {
  return (
    <div data-testid="company-facts">
      <dl className={`rounded-card border ${LINE} bg-white divide-y divide-[#D8DEE6] text-sm`}>
        {COMPANY_FACTS.map((f) => (
          <div key={f.label} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-3">
            <dt className={MUTED}>{f.label}</dt>
            <dd className={`${INK} font-medium`}>
              {f.links
                ? f.links.map((l, i) => (
                    <span key={l.name}>
                      {i > 0 && ', '}
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        {l.name}
                      </a>
                    </span>
                  ))
                : f.value}
            </dd>
          </div>
        ))}
      </dl>
      <div data-testid="company-trust-qa" className="mt-6 flex flex-col gap-4">
        {TRUST_QA.map((x) => (
          <div key={x.q}>
            <h3 className={`font-semibold ${INK}`}>{x.q}</h3>
            <p className="mt-1">{x.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

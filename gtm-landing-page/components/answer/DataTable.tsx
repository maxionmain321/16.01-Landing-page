import { INK, MUTED, LINE } from '@/components/home/InsuranceHome'

/** Plain server-rendered table for the data pages: caption, header row, right-aligned numeric columns. */
export function DataTable({ caption, columns, rows, numeric = [] }: { caption: string; columns: string[]; rows: React.ReactNode[][]; numeric?: number[] }) {
  return (
    <div className="-mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto">
      <table data-testid="data-table" className={`w-full border-collapse text-sm ${INK}`}>
        <caption className={`text-left ${MUTED} text-xs pb-3`}>{caption}</caption>
        <thead>
          <tr className={`border-b-2 ${LINE}`}>
            {columns.map((c, i) => (
              <th key={c} scope="col" className={`py-2 px-2 font-semibold ${numeric.includes(i) ? 'text-right' : 'text-left'}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={`border-b ${LINE}`}>
              {r.map((cell, i) => (
                <td key={i} className={`py-2 px-2 ${numeric.includes(i) ? 'text-right tabular-nums' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Inline SVG bar chart, one bar per label. The same numbers sit in the table next to it, so the chart is a picture, not the data. */
export function BarChart({ title, bars }: { title: string; bars: { label: string; value: number }[] }) {
  const W = 640
  const H = 220
  const top = 24
  const base = H - 28
  const max = Math.max(1, ...bars.map((b) => b.value))
  const slot = W / bars.length
  return (
    <svg role="img" aria-label={title} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto text-accent" data-testid="bar-chart">
      <title>{title}</title>
      {bars.map((b, i) => {
        const h = Math.round(((base - top) * b.value) / max)
        const x = i * slot + slot * 0.15
        return (
          <g key={b.label}>
            <rect x={x} y={base - h} width={slot * 0.7} height={h} fill="currentColor" />
            <text x={x + slot * 0.35} y={base - h - 5} textAnchor="middle" fontSize="11" fill="#0A2540">
              {b.value.toLocaleString('en-US')}
            </text>
            <text x={x + slot * 0.35} y={H - 10} textAnchor="middle" fontSize="10" fill="#5B6472">
              {b.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

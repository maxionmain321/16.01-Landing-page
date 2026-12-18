import { Drawing, Label, STROKE, ACCENT_HEX, MUTED_HEX } from './Drawing'

const BASE = 262
const SCALE = 200 / 180000 // 180,000 dollars is 200 units tall

function Bar({ x, value, label, filled }: { x: number; value: number; label: string; filled: boolean }) {
  const h = value * SCALE
  const top = BASE - h
  const w = 64
  return (
    <g>
      <path
        d={`M ${x} ${top} L ${x + w + 1} ${top + 1} L ${x + w} ${BASE} L ${x - 1} ${BASE} Z`}
        {...STROKE}
        fill={filled ? ACCENT_HEX : 'white'}
        fillOpacity={filled ? 0.18 : 1}
      />
      <Label x={x + w / 2} y={top - 10} anchor="middle" size={13} weight={600}>
        {label}
      </Label>
    </g>
  )
}

/** Cash out over 12 and 36 months: a $60,000 producer draw against the $3,200 a month fee. */
export function CostBars() {
  return (
    <Drawing
      id="cost-bars"
      viewBox="0 0 640 320"
      title="Cash over 12 and 36 months"
      desc="Four bars on one baseline. Over 12 months, a producer draw of about $60,000 next to Maxionlabs at $38,400 (12 x 3,200). Over 36 months, a producer draw of up to $180,000 next to Maxionlabs at $115,200 (36 x 3,200). The producer bars are white with an ink outline, the Maxionlabs bars are shaded indigo. In each pair the Maxionlabs bar is the shorter one."
      caption="The cash is lower. About $60,000 of draw against $38,400 over 12 months, and up to $180,000 against $115,200 over 36."
    >
      {/* baseline */}
      <path d="M 40 262 Q 320 265 600 261" {...STROKE} />

      {/* 12 months */}
      <Bar x={96} value={60000} label="~$60,000" filled={false} />
      <Bar x={184} value={38400} label="$38,400" filled />
      <Label x={172} y={288} anchor="middle" size={14} weight={600}>
        12 months
      </Label>

      {/* 36 months */}
      <Bar x={372} value={180000} label="up to $180,000" filled={false} />
      <Bar x={460} value={115200} label="$115,200" filled />
      <Label x={448} y={288} anchor="middle" size={14} weight={600}>
        36 months
      </Label>

      {/* legend */}
      <path d="M 40 24 L 62 24 L 62 40 L 40 40 Z" {...STROKE} fill="white" />
      <Label x={70} y={36} size={12} fill={MUTED_HEX}>
        producer draw, before tax, benefits, licensing
      </Label>
      <path d="M 40 50 L 62 50 L 62 66 L 40 66 Z" {...STROKE} fill={ACCENT_HEX} fillOpacity={0.18} />
      <Label x={70} y={62} size={12} fill={MUTED_HEX}>
        Maxionlabs from $3,200 a month, cancel any month
      </Label>
    </Drawing>
  )
}

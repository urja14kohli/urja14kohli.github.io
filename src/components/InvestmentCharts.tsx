import { useState, type PointerEvent } from 'react'
import raw from '../data/investment.json'

// Charts for the investment simulation page. Data and numbers come from github.com/urja14kohli/ms-e245a.
const series = raw as [string, number, number][]
const signed = (v: number, digits = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(digits)}`
const day = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

const TRADES: Record<string, string> = {
  '2026-10-05': 'Bought VTI and BND',
  '2026-10-13': 'Shorted TLT',
  '2026-10-20': 'Bought IWM',
  '2026-10-30': 'Bought VTV',
  '2026-11-02': 'Bought XLV, shorted XLC',
  '2026-11-10': 'Bought MSFT',
  '2026-11-19': 'Bought VTI, GLD and XLE',
}

export function PerformanceChart() {
  const W = 760, H = 350, L = 46, R = 14, T = 12, B = 32, MIN = -11, MAX = 3
  const [hit, setHit] = useState<number | null>(null)
  const x = (i: number) => L + (i / (series.length - 1)) * (W - L - R)
  const y = (v: number) => T + ((MAX - v) / (MAX - MIN)) * (H - T - B)
  const line = (k: 1 | 2) => series.map((d, i) => `${x(i)},${y(d[k])}`).join(' ')
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = Math.round(((((e.clientX - box.left) / box.width) * W - L) / (W - L - R)) * (series.length - 1))
    setHit(Math.max(0, Math.min(series.length - 1, i)))
  }
  const on = hit === null ? null : series[hit]
  return (
    <figure className="jaw inv">
      <p className="jaw-title">Change in value since September 29, 2026</p>
      <ul className="jaw-legend">
        <li><i />Portfolio (−1.15%)</li>
        <li><i className="market" />S&amp;P 500, SPY (−4.70%)</li>
        <li><i className="dot" />Day of a trade</li>
      </ul>
      <div className="jaw-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart from September 29 to November 27, 2026. The portfolio stays close to zero and ends at minus 1.15 percent. The S&P 500 rises to plus 1.9 percent, falls to minus 9.7 percent on November 20, and ends at minus 4.7 percent." onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHit(null)}>
          {[2, 0, -2, -4, -6, -8, -10].map((v) => (
            <g key={v}><line className={`grid-line ${v === 0 ? 'zero' : ''}`} x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text x={L - 8} y={y(v) + 4} textAnchor="end">{v === 0 ? '0%' : `${signed(v, 0)}%`}</text></g>
          ))}
          {['2026-10-05', '2026-10-19', '2026-11-02', '2026-11-16'].map((d) => {
            const i = series.findIndex((s) => s[0] === d)
            return <text key={d} x={x(i)} y={H - 8} textAnchor="middle">{day(d)}</text>
          })}
          {hit !== null && <line className="cross" x1={x(hit)} x2={x(hit)} y1={T} y2={H - B} />}
          <polyline className="trace market" points={line(2)} />
          <polyline className="trace" points={line(1)} />
          {series.map((d, i) => TRADES[d[0]] && <circle key={d[0]} cx={x(i)} cy={y(d[1])} r={4.5} />)}
          {hit !== null && on && <><circle className="market" cx={x(hit)} cy={y(on[2])} r={5} /><circle cx={x(hit)} cy={y(on[1])} r={5} /></>}
        </svg>
        {hit !== null && on && (
          <div className="jaw-tip" style={{ left: `${(x(hit) / W) * 100}%`, top: `${(y(-6.2) / H) * 100}%`, transform: `translateX(${hit > series.length / 2 ? 'calc(-100% - 12px)' : '12px'})` }}>
            <strong>{day(on[0])}</strong><br />Portfolio {signed(on[1])}%<br />S&amp;P 500 {signed(on[2])}%{TRADES[on[0]] && <><br />{TRADES[on[0]]}</>}
          </div>
        )}
      </div>
      <figcaption>43 market days. About two thirds of the portfolio stayed in cash, which is why its line is so flat.</figcaption>
    </figure>
  )
}

type Bar = { label: string; note?: string; value: number }

/** Horizontal bars on both sides of zero. */
function Bars({ bars, format, min, max }: { bars: Bar[]; format: (v: number) => string; min: number; max: number }) {
  const at = (v: number) => ((v - min) / (max - min)) * 100
  return (
    <ul className="bars">
      {bars.map((b) => (
        <li key={b.label}>
          <span className="bar-label">{b.label}{b.note && <small>{b.note}</small>}</span>
          <span className="bar-track">
            <i className="bar-zero" style={{ left: `${at(0)}%` }} />
            <i className={`bar ${b.value < 0 ? 'neg' : ''}`} style={{ left: `${at(Math.min(0, b.value))}%`, width: `${(Math.abs(b.value) / (max - min)) * 100}%` }} />
            <span className="bar-value" style={b.value < 0 ? { right: `${100 - at(b.value)}%` } : { left: `${at(b.value)}%` }}>{format(b.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

const PNL: Bar[] = [
  { label: 'Bonds', note: 'Long BND', value: 1232 },
  { label: 'Small caps', note: 'Long IWM', value: 447 },
  { label: 'Mean-variance', note: 'Long VTI, GLD, XLE', value: -727 },
  { label: 'Short selling', note: 'Short TLT', value: -1176 },
  { label: 'Value', note: 'Long VTV', value: -1361 },
  { label: 'Momentum', note: 'Long XLV, short XLC', value: -1983 },
  { label: 'Index funds', note: 'Long VTI', value: -3100 },
  { label: 'Profitability', note: 'Long MSFT', value: -4741 },
]

export function AttributionChart() {
  return (
    <figure className="jaw inv">
      <p className="jaw-title">Profit and loss by strategy</p>
      <Bars bars={PNL} min={-6000} max={2400} format={(v) => `${v < 0 ? '−' : '+'}$${Math.abs(v).toLocaleString('en-US')}`} />
      <figcaption>As of November 27, 2026, before $110 in commissions. Positions were held for different lengths of time, from 8 days to just under 8 weeks.</figcaption>
    </figure>
  )
}

const SECTORS: Bar[] = ([
  ['Health Care', 'XLV, bought', 27.68], ['Energy', 'XLE', 18.93], ['Technology', 'XLK', 12.81], ['Financials', 'XLF', 9.17],
  ['Consumer Staples', 'XLP', 7.5], ['Materials', 'XLB', 3.32], ['Real Estate', 'XLRE', -1.09], ['Consumer Discretionary', 'XLY', -2.1],
  ['Industrials', 'XLI', -3.62], ['Utilities', 'XLU', -6.02], ['Communication Services', 'XLC, shorted', -13.75],
] as [string, string, number][]).map(([label, note, value]) => ({ label, note, value }))

export function SectorChart() {
  return (
    <figure className="jaw inv">
      <p className="jaw-title">Six-month return of the 11 S&amp;P sectors</p>
      <Bars bars={SECTORS} min={-24} max={42} format={(v) => `${signed(v)}%`} />
      <figcaption>April 30 to October 30, 2026, including dividends.</figcaption>
    </figure>
  )
}

const WEIGHTS: [string, string, number, number][] = [
  ['US stocks', 'VTI', 389.4, 48.1], ['Gold', 'GLD', 208.8, 49.9], ['Energy', 'XLE', 15.8, 1.9],
  ['Real estate', 'VNQ', -104.9, 0], ['Bonds', 'BND', -192.2, 0], ['Non-US stocks', 'VXUS', -216.8, 0],
]

export function WeightsChart() {
  const pct = (v: number) => `${v < 0 ? '−' : ''}${Math.abs(v).toFixed(0)}%`
  return (
    <figure className="jaw inv">
      <p className="jaw-title">Portfolio weights from the same data</p>
      <div className="bar-pair">
        {([['Unconstrained', 'Sharpe 1.19, not traded', 2], ['No short positions', 'Sharpe 0.92, traded', 3]] as const).map(([name, note, k]) => (
          <div key={name}>
            <p className="bar-head"><strong>{name}</strong> {note}</p>
            <Bars bars={WEIGHTS.map((w) => ({ label: w[0], note: w[1], value: w[k] }))} min={-440} max={560} format={pct} />
          </div>
        ))}
      </div>
      <figcaption>Both panels use the same scale. VTI on its own had a Sharpe ratio of 0.73. All three are in-sample, so they overstate what to expect in future.</figcaption>
    </figure>
  )
}

export function LuckChart() {
  const W = 660, H = 170, L = 96, R = 20, MIN = -9, MAX = 5
  const x = (v: number) => L + ((v - MIN) / (MAX - MIN)) * (W - L - R)
  // Annualized Sharpe ratio and 1.96 standard errors (Lo 2002).
  const rows = [{ name: 'Portfolio', v: -2.98, e: 4.84, c: '' }, { name: 'S&P 500', v: -1.41, e: 4.81, c: 'market' }]
  return (
    <figure className="jaw inv">
      <p className="jaw-title">Annualized Sharpe ratio with its 95% range</p>
      <div className="jaw-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="The portfolio's Sharpe ratio is minus 2.98 with a 95 percent range from minus 7.82 to plus 1.86. The S&P 500 is minus 1.41 with a range from minus 6.22 to plus 3.40. Both ranges include zero.">
          {[-8, -6, -4, -2, 0, 2, 4].map((v) => (
            <g key={v}><line className={`grid-line ${v === 0 ? 'zero' : ''}`} x1={x(v)} x2={x(v)} y1={8} y2={H - 30} /><text x={x(v)} y={H - 10} textAnchor="middle">{v < 0 ? `−${-v}` : v}</text></g>
          ))}
          {rows.map((r, i) => {
            const y = 48 + i * 56
            return (
              <g key={r.name}>
                <text className="strong" x={L - 14} y={y + 4} textAnchor="end">{r.name}</text>
                <line className={`trace ${r.c}`} x1={x(r.v - r.e)} x2={x(r.v + r.e)} y1={y} y2={y} />
                {[-1, 1].map((s) => <line key={s} className={`trace ${r.c}`} x1={x(r.v + s * r.e)} x2={x(r.v + s * r.e)} y1={y - 6} y2={y + 6} />)}
                <circle className={r.c} cx={x(r.v)} cy={y} r={6} />
                <text className="strong" x={x(r.v)} y={y - 14} textAnchor="middle">−{-r.v}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption>Both ranges include zero and mostly overlap, so 42 trading days can’t separate luck from skill.</figcaption>
    </figure>
  )
}

export const CHARTS = { performance: PerformanceChart, attribution: AttributionChart, sectors: SectorChart, weights: WeightsChart, luck: LuckChart }
export type ChartName = keyof typeof CHARTS

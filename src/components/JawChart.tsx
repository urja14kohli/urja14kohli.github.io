import { useState, type PointerEvent } from 'react'
import data from '../data/jaw.json'

// Jaw angle every 0.1 s, starting 0.4 s before the jaws reach the pen. Data: analysis/page_media.py in the so101 workspace.
const W = 640, H = 320, L = 44, R = 12, T = 14, B = 44
const T0 = -0.4, T1 = 1.3, YMAX = 20, LIMIT = 3.8
// Stops at 1.3 s, before the jaws open again for a retry.
const grabs = data.map((g) => ({ ...g, v: g.v.slice(0, 18) }))
const time = (i: number) => T0 + i * 0.1
const x = (t: number) => L + ((t - T0) / (T1 - T0)) * (W - L - R)
const y = (v: number) => H - B - (Math.min(v, YMAX) / YMAX) * (H - T - B)

export default function JawChart() {
  const [hit, setHit] = useState<{ g: number; i: number } | null>(null)
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - box.left) / box.width) * W, py = ((e.clientY - box.top) / box.height) * H
    let best = { g: 0, i: 0, d: Infinity }
    grabs.forEach((g, k) => g.v.forEach((v, i) => {
      const d = Math.hypot(x(time(i)) - px, y(v) - py)
      if (d < best.d) best = { g: k, i, d }
    }))
    setHit(best.d < 40 ? best : null)
  }
  const on = hit && grabs[hit.g]
  const held = grabs.filter((g) => g.held).length
  return (
    <figure className="jaw">
      <p className="jaw-title">Jaw angle as the gripper closes</p>
      <ul className="jaw-legend">
        <li><i className="held" />Held the pen ({held} grabs)</li>
        <li><i className="empty" />Lost the pen ({grabs.length - held} grabs)</li>
        <li><i className="limit-key" />Below {LIMIT}° counts as a miss</li>
      </ul>
      <div className="jaw-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Jaw angle over time. Grabs that held the pen settle at about 5 to 6.5 degrees. Grabs that lost it fall to about 3 degrees." onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHit(null)}>
          {[0, 5, 10, 15, 20].map((v) => (
            <g key={v}><line className="grid-line" x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text x={L - 8} y={y(v) + 4} textAnchor="end">{v}°</text></g>
          ))}
          {[0, 0.5, 1].map((t) => <text key={t} x={x(t)} y={H - B + 20} textAnchor="middle">{t} s</text>)}
          <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle">Time since the jaws reached the pen</text>
          <line className="limit" x1={L} x2={W - R} y1={y(LIMIT)} y2={y(LIMIT)} />
          {grabs.map((g, k) => (
            <polyline key={g.name} className={`trace ${g.held ? 'held' : 'empty'} ${hit && hit.g !== k ? 'dim' : ''}`} points={g.v.map((v, i) => `${x(time(i))},${y(v)}`).join(' ')} />
          ))}
          {hit && on && <circle className={on.held ? 'held' : 'empty'} cx={x(time(hit.i))} cy={y(on.v[hit.i])} r={5} />}
        </svg>
        {hit && on && (
          <div className="jaw-tip" style={{ left: `${(x(time(hit.i)) / W) * 100}%`, top: `${(y(on.v[hit.i]) / H) * 100}%`, transform: `translate(${hit.i > 10 ? '-105%' : '12px'}, -110%)` }}>
            <strong>{on.v[hit.i].toFixed(1)}°</strong> at {time(hit.i).toFixed(1)} s<br />{on.name}, {on.held ? 'held' : 'lost'}
          </div>
        )}
      </div>
      <figcaption>Measured grabs from the last test. One more lost grab is left out because its recording ends too early.</figcaption>
      <details>
        <summary>Show the numbers</summary>
        <div className="table-wrap"><table>
          <thead><tr><th>Grab</th><th>Jaw angle after 1.2 s</th><th>Result</th></tr></thead>
          <tbody>{grabs.map((g) => <tr key={g.name}><td>{g.name}</td><td>{g.v[16].toFixed(1)}°</td><td>{g.held ? 'Held' : 'Lost'}</td></tr>)}</tbody>
        </table></div>
      </details>
    </figure>
  )
}

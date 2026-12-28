/** Two figures for the pen-in-a-mug page: the retry loop, and how the wrist angle decided each grab. */

const STEPS = [['Look', '7 frames'], ['Plan grasp', 'homography + IK'], ['Close jaws', 'soft grip'], ['Carry', 'ACT policy'], ['Release', 'over the mug'], ['Check', 'camera']]
const BACK = [[2, 'jaws empty'], [3, 'pen dropped'], [5, 'pen on the table']] as const
const BW = 104, GAP = 19, bx = (i: number) => 2 + i * (BW + GAP)

export function RetryLoop() {
  return (
    <figure className="fig">
      <p className="fig-title">Control flow of one trial</p>
      <div className="fig-scroll">
        <svg className="flow" viewBox="0 0 724 176" role="img" aria-label="Look, plan grasp, close jaws, carry, release, check. Empty jaws, a dropped pen or a pen on the table lead back to look, with at most three attempts.">
          <defs><marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" /></marker></defs>
          {STEPS.map(([a, b], i) => (
            <g key={a}>
              <rect x={bx(i)} y={2} width={BW} height={54} rx={8} />
              <text className="name" x={bx(i) + BW / 2} y={25} textAnchor="middle">{a}</text>
              <text x={bx(i) + BW / 2} y={43} textAnchor="middle">{b}</text>
              {i < 5 && <path className="go" d={`M${bx(i) + BW + 1} 29H${bx(i + 1) - 2}`} markerEnd="url(#tip)" />}
            </g>
          ))}
          {BACK.map(([i, label], k) => (
            <g key={label}>
              <path className="back-line" d={`M${bx(i) + BW / 2} 57V${88 + k * 30}H${bx(0) + 76 - k * 24}V59`} markerEnd="url(#tip)" />
              <text x={bx(i) + BW / 2 - 8} y={82 + k * 30} textAnchor="end">{label}</text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption>Each failure folds the arm back and starts again from new pictures, with at most three attempts per trial.</figcaption>
    </figure>
  )
}

// Wrist roll in degrees at each measured grab of the last test, and whether the jaws still held the pen after the lift.
const HELD = [-42, -27, -23, -10, -68, -48, -43, -21, -41, -33, 33, -14, 4, -62]
const LOST = [-67, -63, -68, -68, -68, -61, -67]
const W = 640, L = 78, R = 14, x = (v: number) => L + ((v + 75) / 115) * (W - L - R)

/** Stack dots that would overlap. */
function stack(values: number[]) {
  const placed: { v: number; row: number }[] = []
  for (const v of [...values].sort((a, b) => a - b)) {
    let row = 0
    while (placed.some((p) => p.row === row && Math.abs(x(p.v) - x(v)) < 13)) row++
    placed.push({ v, row })
  }
  return placed
}

export function WristChart() {
  const dots = (values: number[], base: number, cls: string, word: string) =>
    stack(values).map((d, i) => <circle key={i} className={cls} cx={x(d.v)} cy={base - d.row * 13} r={5.5}><title>{`${d.v}°, ${word}`}</title></circle>)
  return (
    <figure className="fig jaw">
      <p className="fig-title">Wrist roll at each measured grab</p>
      <svg viewBox={`0 0 ${W} 214`} role="img" aria-label="Near the wrist limit of minus 68 degrees, 2 of 9 grabs held. At all other angles, 12 of 12 held.">
        <rect className="zone" x={x(-70)} y={20} width={x(-59) - x(-70)} height={148} />
        <text x={x(-58)} y={32}>at the limit, 2 of 9 held</text>
        <text x={x(-8)} y={32} textAnchor="middle">everywhere else, 12 of 12 held</text>
        <line className="grid-line" x1={L} x2={W - R} y1={84} y2={84} /><line className="grid-line" x1={L} x2={W - R} y1={168} y2={168} />
        <text x={L - 10} y={79} textAnchor="end">Held</text><text x={L - 10} y={163} textAnchor="end">Lost</text>
        {dots(HELD, 75, 'held', 'held')}{dots(LOST, 159, 'empty', 'lost')}
        {[-60, -40, -20, 0, 20, 40].map((v) => <text key={v} x={x(v)} y={186} textAnchor="middle">{v}°</text>)}
        <text x={(L + W - R) / 2} y={206} textAnchor="middle">Wrist roll</text>
      </svg>
      <figcaption>All 21 measured grabs from the last test. The roll was limited to −68°, the most used in the demonstrations.</figcaption>
    </figure>
  )
}

/**
 * Hero visual: the same ad budget poured into two funnels.
 * Left, a typical funnel leaks leads (and money) at every step. Right, Simplufy clamps every joint.
 * Pure SVG + CSS/SMIL motion, so it renders on the server and needs no client JavaScript.
 */

const Y0 = 26;
const SEG = 74;
const GAP = 12;
const STAGES = ["Ad clicks", "Stay on the page", "Become a lead", "Get a reply", "Booked"];
const LW: [number, number][] = [
  [260, 196],
  [184, 128],
  [120, 80],
  [72, 48],
  [42, 32],
];
const RW: [number, number][] = [
  [260, 214],
  [204, 166],
  [158, 128],
  [122, 100],
  [94, 82],
];
const LDOTS = [30, 15, 7, 3, 1];
const RDOTS = [30, 24, 18, 13, 9];
const REDS = ["#ff8f80", "#ff5a48", "#ec2416", "#c00000", "#860000"];
const GREENS = ["#86e0b0", "#4fc789", "#27a866", "#16804a", "#0b5630"];
const LEAKS = ["Generic homepage, slow on mobile", "No clear offer, long form", "Form sits in an inbox for hours", "Phone tag, no way to book"];
const FIXES = [
  "A fast page built for that exact job",
  "One clear offer, short form, click to call",
  "Texted back in seconds, day or night",
  "Real times from your calendar, booked by text",
];

const f = (n: number) => n.toFixed(1);
const segY = (i: number) => [Y0 + i * (SEG + GAP), Y0 + i * (SEG + GAP) + SEG] as const;
const jointY = (j: number) => segY(j)[1] + GAP / 2;

/** Deterministic random, so server and client render the same dots. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mix(hex: string, to: string, k: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return "#" + a.map((x, i) => Math.round(x + (b[i] - x) * k).toString(16).padStart(2, "0")).join("");
}

const trap = (cx: number, wt: number, wb: number, y0: number, y1: number) =>
  `M${f(cx - wt / 2)} ${y0}L${f(cx + wt / 2)} ${y0}L${f(cx + wb / 2)} ${y1}L${f(cx - wb / 2)} ${y1}Z`;

function scatter(rand: () => number, cx: number, wt: number, wb: number, y0: number, y1: number, n: number) {
  const out: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    for (let tries = 0; tries < 60; tries++) {
      const t = 0.18 + rand() * 0.64;
      const y = y0 + t * (y1 - y0);
      const w = wt + (wb - wt) * t;
      const x = w > 18 ? cx - w / 2 + 8 + rand() * (w - 16) : cx;
      if (out.every(([a, b]) => (x - a) ** 2 + (y - b) ** 2 > 110)) {
        out.push([x, y]);
        break;
      }
    }
  }
  return out;
}

type Layout = { id: string; w: number; h: number; cl: number; cr: number; coinMin: number; callouts: boolean };
const WIDE: Layout = { id: "fw", w: 1168, h: 470, cl: 334, cr: 868, coinMin: 200, callouts: true };
const COMPACT: Layout = { id: "fc", w: 620, h: 476, cl: 168, cr: 462, coinMin: 28, callouts: false };

/** Geometry of one leak: from the funnel's left edge at joint j, out and down to a coin. */
function leak(L: Layout, j: number) {
  const y = jointY(j);
  const ex = L.cl - LW[j][1] / 2 - 4;
  const tx = Math.max(ex - 64, L.coinMin);
  const ty = y + 40;
  return { y, ex, tx, ty, d: `M${f(ex)} ${f(y)}C${f(ex - 30)} ${f(y - 4)},${f(tx)} ${f(y)},${f(tx)} ${f(ty - 12)}` };
}

function FunnelSvg({ L }: { L: Layout }) {
  const rand = rng(L.id === "fw" ? 7 : 11);
  const p = L.id;
  const grad = (id: string, m: string) => (
    <linearGradient id={id} key={id} x1="0" x2="1">
      <stop offset="0" stopColor={mix(m, "#000000", 0.42)} />
      <stop offset=".28" stopColor={mix(m, "#ffffff", 0.35)} />
      <stop offset=".55" stopColor={m} />
      <stop offset="1" stopColor={mix(m, "#000000", 0.5)} />
    </linearGradient>
  );
  const lastY = segY(4)[1];

  const funnel = (side: "L" | "R") => {
    const cx = side === "L" ? L.cl : L.cr;
    const widths = side === "L" ? LW : RW;
    const counts = side === "L" ? LDOTS : RDOTS;
    return (
      <g filter={`url(#${p}-sh)`}>
        <ellipse cx={cx} cy={Y0 - 2} rx={widths[0][0] / 2 + 6} ry={14} fill={`url(#${p}-rim${side})`} />
        {widths.map(([wt, wb], i) => {
          const [y0, y1] = segY(i);
          const fill = `url(#${p}-${side}${i})`;
          return (
            <g key={i}>
              <path d={trap(cx, wt, wb, y0, y1)} fill={fill} stroke={fill} strokeWidth={12} strokeLinejoin="round" />
              <path d={trap(cx, wt - 10, wb - 10, y0, y0 + 8)} fill="#fff" opacity={0.18} />
              {scatter(rand, cx, wt, wb, y0, y1, counts[i]).map(([x, y], k) => (
                <circle key={k} cx={f(x)} cy={f(y)} r={3.6} fill="#ffffffdd" className="hf-tw" style={{ animationDelay: `${(k % 7) * -0.43}s` }} />
              ))}
            </g>
          );
        })}
        <rect x={f(cx - widths[4][1] / 2 + 6)} y={lastY + 4} width={f(widths[4][1] - 12)} height={16} rx={4} fill={side === "L" ? "#6e0000" : "#0b5630"} />
      </g>
    );
  };

  // dots pouring into both mouths
  const pour = [L.cl, L.cr].flatMap((cx, s) =>
    Array.from({ length: 9 }, (_, k) => {
      const x = cx + (rand() * 2 - 1) * 96;
      return <circle key={`${s}-${k}`} cx={f(x)} cy={-34} r={3.2} className="hf-pour" style={{ animationDelay: `${-(k * 0.29 + s * 0.13).toFixed(2)}s` }} />;
    }),
  );

  // leads that travel through the left funnel and leak out
  const leakDots = [3, 2, 2, 1].flatMap((n, j) => {
    const lk = leak(L, j);
    return Array.from({ length: n }, (_, k) => {
      const sx = L.cl + (rand() * 2 - 1) * 70;
      const inner: [number, number] = [lk.ex + 14, lk.y - 6];
      const head = Math.hypot(inner[0] - sx, inner[1] - Y0) + 14;
      const tail = Math.hypot(lk.tx - lk.ex, lk.ty - lk.y) * 1.25 + 30;
      const split = (head / (head + tail)).toFixed(3);
      const dur = 3.4 + j * 0.25;
      const begin = -((j * 0.9 + k * 1.37) % dur).toFixed(2);
      const path = `M${f(sx)} ${Y0}L${f(inner[0])} ${f(inner[1])}L${f(lk.ex)} ${f(lk.y)}C${f(lk.ex - 30)} ${f(lk.y - 4)},${f(lk.tx)} ${f(lk.y)},${f(lk.tx)} ${f(lk.ty - 12)}L${f(lk.tx)} ${f(lk.ty + 26)}`;
      return (
        <circle key={`${j}-${k}`} r={3.8} fill="#fff" className="hf-move">
          <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
          <animate attributeName="fill" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" values="#ffffff;#ffffff;#fc0000;#fc0000" keyTimes={`0;${split};${Math.min(+split + 0.04, 0.99).toFixed(3)};1`} />
          <animate attributeName="opacity" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.08;.82;1" />
        </circle>
      );
    });
  });

  // leads that make it all the way through the right funnel
  const flowDots = Array.from({ length: 10 }, (_, k) => {
    const sx = L.cr + (rand() * 2 - 1) * 100;
    const ex = L.cr + (rand() * 2 - 1) * 24;
    const dur = 3.6;
    const begin = -((k * 0.36) % dur).toFixed(2);
    return (
      <circle key={k} r={3.8} fill="#fff" className="hf-move">
        <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={`M${f(sx)} ${Y0}L${f(ex)} ${lastY + 26}`} />
        <animate attributeName="opacity" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.08;.88;1" />
      </circle>
    );
  });

  return (
    <svg viewBox={`0 -40 ${L.w} ${L.h + 40}`} aria-hidden="true">
      <defs>
        {REDS.map((c, i) => grad(`${p}-L${i}`, c))}
        {GREENS.map((c, i) => grad(`${p}-R${i}`, c))}
        <radialGradient id={`${p}-rimL`}>
          <stop offset="0" stopColor="#5a0a05" />
          <stop offset="1" stopColor="#a3261c" />
        </radialGradient>
        <radialGradient id={`${p}-rimR`}>
          <stop offset="0" stopColor="#0b4a2a" />
          <stop offset="1" stopColor="#3a9c68" />
        </radialGradient>
        <filter id={`${p}-sh`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#3c0606" floodOpacity=".18" />
        </filter>
      </defs>

      {L.callouts &&
        STAGES.map((_, i) => {
          const [y0, y1] = segY(i);
          const m = (y0 + y1) / 2;
          const lw = (LW[i][0] + LW[i][1]) / 2;
          const rw = (RW[i][0] + RW[i][1]) / 2;
          return (
            <g key={i} stroke="#d9d0c4" strokeDasharray="2 5">
              <line x1={f(L.cl + lw / 2 + 10)} y1={m} x2={510} y2={m} />
              <line x1={658} y1={m} x2={f(L.cr - rw / 2 - 10)} y2={m} />
            </g>
          );
        })}

      {pour}
      {funnel("L")}
      {funnel("R")}

      {LEAKS.map((_, j) => {
        const lk = leak(L, j);
        return (
          <g key={j} className="hf-in" style={{ animationDelay: `${0.9 + j * 0.35}s` }}>
            <path d={lk.d} fill="none" stroke="#fc0000" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="1 7" className="hf-drip" />
            <g transform={`translate(${f(lk.tx)} ${f(lk.ty)})`}>
              <g className="hf-coin" style={{ animationDelay: `${j * -0.5}s` }}>
                <circle r={11} fill="#ffd9a8" stroke="#e08a2e" strokeWidth={1.5} />
                <text y={4} textAnchor="middle" fontWeight={700} fontSize={11} fill="#b45309">
                  $
                </text>
              </g>
            </g>
          </g>
        );
      })}

      {FIXES.map((_, j) => {
        const y = jointY(j);
        const w = RW[j][1] + 22;
        return (
          <g key={j}>
            <g className="hf-clamp" style={{ animationDelay: `${1.1 + j * 0.35}s` }}>
              <rect x={f(L.cr - w / 2)} y={f(y - 6)} width={f(w)} height={12} rx={6} fill="#0c0c0c" />
              <circle cx={f(L.cr - w / 2 + 8)} cy={y} r={2.4} fill="#cfd8d3" />
              <circle cx={f(L.cr + w / 2 - 8)} cy={y} r={2.4} fill="#cfd8d3" />
            </g>
            {L.callouts && (
              <line x1={f(L.cr + w / 2 + 4)} y1={y} x2={1000} y2={y} stroke="#1f9d5c" strokeWidth={1.5} strokeDasharray="2 4" className="hf-in" style={{ animationDelay: `${1.25 + j * 0.35}s` }} />
            )}
          </g>
        );
      })}

      {leakDots}
      {flowDots}
    </svg>
  );
}

/** Percent position inside the wide layout box (viewBox 0 -40 1168 510). */
const px = (x: number) => `${(x / 1168) * 100}%`;
const py = (y: number) => `${((y + 40) / 510) * 100}%`;

export function HeroFunnel() {
  return (
    <div className="hfun" role="img" aria-label="Two funnels with the same ad budget. A typical funnel leaks leads at every step: a slow generic page, no clear offer, a form nobody answers and phone tag. When Simplufy runs it, every step is fixed and far more of the clicks become booked jobs.">
      <div className="hfun__head">
        <div>
          <small>Before</small>
          <b>A typical funnel</b>
        </div>
        <span className="hfun__pill">Same ads · same budget</span>
        <div className="hfun__r">
          <small>After</small>
          <b>When Simplufy runs it</b>
        </div>
      </div>

      <div className="hfun__stage hfun__stage--wide">
        <FunnelSvg L={WIDE} />
        {STAGES.map((s, i) => {
          const [y0, y1] = segY(i);
          return (
            <div key={s} className="hfun__step" style={{ left: px(510), width: px(148), top: py((y0 + y1) / 2) }}>
              <small>0{i + 1}</small>
              {s}
            </div>
          );
        })}
        {LEAKS.map((t, j) => (
          <div key={t} className="hfun__note hfun__note--leak hf-in" style={{ left: px(22), width: px(160), top: py(jointY(j) - 8), animationDelay: `${0.9 + j * 0.35}s` }}>
            <i>{j + 1}</i>
            <span>{t}</span>
          </div>
        ))}
        {FIXES.map((t, j) => (
          <div key={t} className="hfun__note hfun__note--fix hf-in" style={{ left: px(1006), width: px(156), top: py(jointY(j) - 16), animationDelay: `${1.25 + j * 0.35}s` }}>
            <i>✓</i>
            <span>{t}</span>
          </div>
        ))}
      </div>

      <div className="hfun__stage hfun__stage--compact">
        <FunnelSvg L={COMPACT} />
      </div>
      <ol className="hfun__pairs">
        {LEAKS.map((t, j) => (
          <li key={t}>
            <span className="hfun__note hfun__note--leak">
              <i>{j + 1}</i>
              <span>{t}</span>
            </span>
            <span className="hfun__note hfun__note--fix">
              <i>✓</i>
              <span>{FIXES[j]}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="hfun__outs">
        <div className="hfun__out hfun__out--l">
          <div>
            <b>Most of the budget leaks out</b>
            <small>Leads go cold before anyone calls back</small>
          </div>
          <div className="hfun__cal">
            <span className="on">✓</span>
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="hfun__out hfun__out--r">
          <div>
            <b>The budget becomes booked jobs</b>
            <small>Every lead answered, every step tracked</small>
          </div>
          <div className="hfun__cal">
            {[0, 1, 2, 3, 4].map((k) => (
              <span key={k} className="hf-pop" style={{ animationDelay: `${2.6 + k * 0.18}s` }}>
                ✓
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

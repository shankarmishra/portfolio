import type { Motif } from "@/content/projects";

/** Designed SVG cover: soft palette background + a UI mockup motif. No screenshots. */
export default function Cover({ title, motif, bg, ink, accent, index, className = "" }: {
  title: string; motif: Motif; bg: string; ink: string; accent: string; index?: string; className?: string;
}) {
  const id = title.replace(/\W/g, "");
  return (
    <svg viewBox="0 0 800 520" className={className} role="img" aria-label={`${title} cover illustration`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`g${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={ink} strokeOpacity=".07" />
        </pattern>
        <radialGradient id={`r${id}`} cx="80%" cy="10%" r="80%">
          <stop offset="0" stopColor={accent} stopOpacity=".28" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="520" fill={bg} />
      <rect width="800" height="520" fill={`url(#g${id})`} />
      <rect width="800" height="520" fill={`url(#r${id})`} />
      {index && (
        <text x="40" y="78" fontFamily="var(--font-instrument-v), serif" fontSize="64" fill={ink} fillOpacity=".9">{index}</text>
      )}
      <g transform="translate(0 0)">{renderMotif(motif, ink, accent)}</g>
    </svg>
  );
}

function card(x: number, y: number, w: number, h: number, ink: string) {
  return <rect x={x} y={y} width={w} height={h} rx="18" fill="#fff" stroke={ink} strokeOpacity=".12" />;
}
function bar(x: number, y: number, w: number, c: string, o = 1, h = 10) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} fillOpacity={o} />;
}

function renderMotif(m: Motif, ink: string, ac: string) {
  switch (m) {
    case "phone":
      return (
        <g>
          <g transform="translate(470 70) rotate(6)">
            <rect width="220" height="420" rx="34" fill={ink} />
            <rect x="10" y="10" width="200" height="400" rx="26" fill="#fff" />
            {bar(30, 40, 90, ink, .85, 12)}
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(28 ${80 + i * 72})`}>
                <rect width="56" height="56" rx="14" fill={ac} fillOpacity={0.18 + i * 0.12} />
                {bar(70, 10, 90, ink, .7)}
                {bar(70, 30, 60, ink, .25)}
              </g>
            ))}
            <rect x="28" y="370" width="164" height="26" rx="13" fill={ac} />
          </g>
          <g transform="translate(250 230)">
            {card(0, 0, 200, 120, ink)}
            <rect x="20" y="20" width="60" height="60" rx="8" fill="none" stroke={ink} strokeWidth="6" />
            <rect x="36" y="36" width="28" height="28" fill={ink} />
            {bar(96, 28, 80, ink, .7)}
            {bar(96, 50, 56, ac, 1)}
            {bar(20, 94, 160, ink, .12, 8)}
          </g>
        </g>
      );
    case "doc":
      return (
        <g>
          <g transform="translate(300 90) rotate(-4)">
            {card(0, 0, 260, 340, ink)}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}>{bar(28, 40 + i * 32, 140 + ((i * 37) % 70), ink, .18)}</g>)}
            <path d="M190 60 l14 14 l26 -30" stroke={ac} strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M190 156 l14 14 l26 -30" stroke={ac} strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="210" cy="260" r="24" fill="none" stroke="#e11d48" strokeWidth="5" />
          </g>
          <g transform="translate(520 270)">
            {card(0, 0, 220, 150, ink)}
            <text x="24" y="70" fontFamily="var(--font-instrument-v), serif" fontSize="56" fill={ink}>8.5</text>
            <text x="112" y="70" fontFamily="var(--font-poppins-v), sans-serif" fontSize="18" fill={ink} fillOpacity=".5">/10</text>
            {bar(24, 100, 170, ac, .25)}
            {bar(24, 100, 140, ac, 1)}
          </g>
        </g>
      );
    case "graph": {
      const nodes = [[400, 260], [560, 150], [600, 300], [540, 420], [250, 140], [230, 380]];
      return (
        <g>
          {nodes.slice(1).map(([x, y], i) => (
            <line key={i} x1="400" y1="260" x2={x} y2={y} stroke={ink} strokeOpacity=".25" strokeWidth="2" strokeDasharray="6 6" />
          ))}
          {nodes.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={i === 0 ? 58 : 34} fill={i === 0 ? ac : "#fff"} stroke={ink} strokeOpacity=".15" />
              {i > 0 && bar(x - 16, y - 4, 32, ac, .8, 8)}
            </g>
          ))}
          <text x="400" y="268" textAnchor="middle" fontFamily="var(--font-poppins-v), sans-serif" fontSize="18" fill="#fff">agent</text>
        </g>
      );
    }
    case "terminal":
      return (
        <g transform="translate(220 110)">
          <rect width="500" height="320" rx="20" fill={ink} />
          {[0, 1, 2].map((i) => <circle key={i} cx={28 + i * 22} cy="26" r="7" fill="#fff" fillOpacity=".3" />)}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x="30" y={70 + i * 38} width="14" height="12" rx="3" fill={ac} />
              {bar(56, 70 + i * 38, 120 + ((i * 53) % 220), "#fff", .35 + (i % 2) * .2, 12)}
            </g>
          ))}
          <rect x="56" y="300" width="14" height="4" fill={ac} />
        </g>
      );
    case "boxes":
      return (
        <g transform="translate(300 120)">
          {[[0, 120, 240, 200], [260, 40, 170, 280], [110, 0, 130, 110]].map(([x, y, w, h], i) => (
            <g key={i}>
              <path d={`M${x} ${y + 30} l30 -30 h${w} v${h} l-30 30 h-${w} z`} fill="#fff" stroke={ink} strokeOpacity=".2" />
              <path d={`M${x} ${y + 30} l30 -30 h${w} l-30 30 z`} fill={ac} fillOpacity={0.15 + i * 0.15} />
              <rect x={x} y={y + 30} width={w} height={h} fill="#fff" stroke={ink} strokeOpacity=".2" />
            </g>
          ))}
          <path d="M20 340 h420" stroke={ink} strokeOpacity=".2" strokeDasharray="4 6" />
        </g>
      );
    case "turbine":
      return (
        <g>
          {/* rolling hills */}
          <path d="M0 430 Q200 370 400 420 T800 400 V520 H0 Z" fill={ac} fillOpacity=".14" />
          <path d="M0 470 Q260 420 520 465 T800 455 V520 H0 Z" fill={ac} fillOpacity=".22" />
          {[{ x: 250, y: 150, s: 1 }, { x: 120, y: 260, s: 0.6 }].map((t, n) => (
            <g key={n} transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
              <path d="M-6 0 L-14 300 L14 300 L6 0 Z" fill="#fff" stroke={ink} strokeOpacity=".15" />
              <g className="turbine-spin" style={{ animationDuration: `${3 + n * 1.5}s` }}>
                {[0, 120, 240].map((r) => (
                  <path key={r} transform={`rotate(${r})`} d="M0 0 C 10 -30, 8 -95, 0 -130 C -6 -95, -10 -30, 0 0 Z" fill="#fff" stroke={ink} strokeOpacity=".2" />
                ))}
              </g>
              <circle r="11" fill={ac} />
              <circle r="4" fill="#fff" />
            </g>
          ))}
          {/* phone with wallet */}
          <g transform="translate(470 90) rotate(5)">
            <rect width="210" height="380" rx="32" fill={ink} />
            <rect x="10" y="10" width="190" height="360" rx="24" fill="#fff" />
            <text x="30" y="58" fontFamily="var(--font-poppins-v), sans-serif" fontSize="11" fontWeight="700" fill={ink} fillOpacity=".5">WALLET BALANCE</text>
            <text x="28" y="100" fontFamily="var(--font-instrument-v), serif" fontSize="40" fill={ink}>₹ 4,820</text>
            <text x="30" y="138" fontFamily="var(--font-poppins-v), sans-serif" fontSize="10" fontWeight="700" fill={ink} fillOpacity=".5">DAYS OF COVER · 23</text>
            <rect x="30" y="148" width="150" height="10" rx="5" fill={ac} fillOpacity=".2" />
            <rect x="30" y="148" width="104" height="10" rx="5" fill={ac} />
            <circle cx="40" cy="196" r="6" fill={ac}>
              <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <text x="54" y="200" fontFamily="var(--font-poppins-v), sans-serif" fontSize="11" fontWeight="700" fill={ink}>Turbine spinning</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(30 ${226 + i * 40})`}>
                <rect width="150" height="30" rx="8" fill={ac} fillOpacity={0.08 + i * 0.04} />
                {bar(12, 10, 70 - i * 10, ink, .55, 8)}
                {bar(110, 10, 28, ac, 1, 8)}
              </g>
            ))}
          </g>
        </g>
      );
    case "browser":
    default:
      return (
        <g transform="translate(200 100)">
          {card(0, 0, 520, 340, ink)}
          {[0, 1, 2].map((i) => <circle key={i} cx={24 + i * 20} cy="24" r="6" fill={ink} fillOpacity=".15" />)}
          <line x1="0" y1="48" x2="520" y2="48" stroke={ink} strokeOpacity=".1" />
          {bar(30, 80, 200, ink, .8, 16)}
          {bar(30, 110, 140, ink, .25)}
          <rect x="30" y="140" width="110" height="34" rx="17" fill={ac} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${30 + i * 160} 200)`}>
              <rect width="140" height="110" rx="12" fill={ac} fillOpacity={0.1 + i * 0.08} />
              {bar(16, 76, 80, ink, .3, 8)}
            </g>
          ))}
        </g>
      );
  }
}

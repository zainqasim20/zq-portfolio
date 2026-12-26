/** Small moving drawing for a Motion tab that has no videos yet: each one acts out its own kind of video. Pure CSS (globals.css, "Motion tabs"); still under reduced motion. */
export default function TabShape({ kind }: { kind: string }) {
  const lime = "var(--accent)", fg = "var(--fg)";
  if (kind === "type")
    return (
      <div aria-hidden className="ts ts-type flex h-28 items-end gap-1 font-[family-name:var(--ff-display)] text-8xl font-semibold leading-none">
        {["T", "y", "p", "e"].map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.14}s`, color: i === 3 ? lime : fg }}>{c}</span>)}
      </div>
    );
  if (kind === "cube")
    return (
      <div aria-hidden className="ts h-28 [perspective:600px]">
        <div className="ts-cube">{["f", "b", "l", "r", "t", "u"].map((k) => <i key={k} data-k={k} />)}</div>
      </div>
    );
  if (kind === "morph") return <div aria-hidden className="ts h-28"><div className="ts-morph" /></div>;
  return (
    <svg aria-hidden viewBox="0 0 200 112" className={`ts ts-${kind} h-28 w-[200px] overflow-visible`} fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      {kind === "bounce" && <><path d="M10 106h180" stroke={fg} /><circle className="a" cx="100" cy="80" r="23" fill={lime} /></>}
      {kind === "ring" && <><path className="b" d="M6 26h58L6 86h58" stroke={fg} strokeWidth="16" strokeLinecap="butt" strokeLinejoin="miter" /><circle className="a" cx="116" cy="56" r="38" stroke={lime} strokeWidth="16" pathLength="1" /><path className="b" d="M126 68l30 28" stroke={fg} strokeWidth="14" strokeLinecap="butt" /></>}
      {kind === "steps" && [0, 1, 2].map((i) => <g key={i} className="a" style={{ animationDelay: `${i * 0.35}s` }}><circle cx={26 + i * 74} cy="56" r="20" fill={i === 2 ? lime : "none"} stroke={i === 2 ? lime : fg} />{i < 2 && <path d={`M${56 + i * 74} 56h14`} stroke={fg} />}</g>)}
      {kind === "burst" && <g className="a">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M56 26V8" stroke={i % 2 ? fg : lime} transform={`rotate(${i * 36} 56 56)`} />)}<circle cx="56" cy="56" r="17" fill={lime} /></g>}
      {kind === "phone" && <><rect x="28" y="3" width="60" height="106" rx="13" stroke={fg} /><g className="a"><rect x="40" y="18" width="36" height="34" rx="6" fill={lime} /><rect x="40" y="60" width="36" height="34" rx="6" fill={fg} opacity=".35" /></g></>}
      {kind === "window" && <><rect x="4" y="6" width="170" height="100" rx="12" stroke={fg} /><path d="M4 32h170" stroke={fg} /><rect className="a" x="20" y="48" width="60" height="42" rx="8" fill={lime} /><path className="b" d="M96 54h60M96 70h42M96 86h52" stroke={fg} opacity=".5" /></>}
      {kind === "cut" && <><rect className="a" x="4" y="34" width="88" height="44" rx="8" fill={fg} opacity=".35" /><rect className="b" x="100" y="34" width="88" height="44" rx="8" fill={lime} /><path d="M96 8v96" stroke={fg} /></>}
    </svg>
  );
}

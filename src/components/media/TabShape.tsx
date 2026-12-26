/** Small moving drawing for a Motion tab that has no videos yet: each one acts out its own kind of video. Pure CSS (globals.css, "Motion tabs"); still under reduced motion. */
export default function TabShape({ kind }: { kind: string }) {
  if (kind === "cube")
    return (
      <div aria-hidden className="ts h-28 [perspective:600px]">
        <div className="ts-cube">{["f", "b", "l", "r", "t", "u"].map((k) => <i key={k} data-k={k} />)}</div>
      </div>
    );
  if (kind === "morph") return <div aria-hidden className="ts h-28"><div className="ts-morph" /></div>;
  const lime = "var(--accent)", fg = "var(--fg)";
  return (
    <svg aria-hidden viewBox="0 0 200 112" className={`ts ts-${kind} h-28 w-[200px] overflow-visible`} fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      {kind === "burst" && <g className="a">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M56 26V8" stroke={i % 2 ? fg : lime} transform={`rotate(${i * 36} 56 56)`} />)}<circle cx="56" cy="56" r="17" fill={lime} /></g>}
      {kind === "cut" && <><rect className="a" x="4" y="34" width="88" height="44" rx="8" fill={fg} opacity=".35" /><rect className="b" x="100" y="34" width="88" height="44" rx="8" fill={lime} /><path d="M96 8v96" stroke={fg} /></>}
    </svg>
  );
}

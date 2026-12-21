import SplitLines from "@/components/motion/SplitLines";
import type { Capabilities as Caps } from "@/lib/content";

const HUES = ["#c8ff3d", "#c8ff3d", "#c8ff3d", "#c8ff3d"];

/* Small line illustrations, one per discipline. */
const ART = [
  // Design: stacked layers
  <svg key="d" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
    <path d="M40 12 70 28 40 44 10 28Z" />
    <path d="M10 40l30 16 30-16" opacity=".7" />
    <path d="M10 52l30 16 30-16" opacity=".4" />
  </svg>,
  // Development: brackets
  <svg key="c" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M28 22 12 40l16 18M52 22l16 18-16 18M45 16 35 64" />
  </svg>,
  // AI: node network
  <svg key="a" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="40" cy="40" r="8" />
    <circle cx="14" cy="18" r="5" />
    <circle cx="66" cy="18" r="5" />
    <circle cx="14" cy="62" r="5" />
    <circle cx="66" cy="62" r="5" />
    <path d="M18 22l16 12M62 22 46 34M18 58l16-12M62 58 46 46" opacity=".7" />
  </svg>,
  // Motion: play + frames
  <svg key="m" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
    <rect x="8" y="18" width="64" height="44" rx="8" />
    <path d="M34 30v20l16-10Z" fill="currentColor" />
    <path d="M8 70h64" opacity=".5" strokeDasharray="6 6" />
  </svg>,
];

export default function Capabilities({ caps }: { caps: Caps }) {
  return (
    <section className="relative z-10 py-16 md:py-24" aria-labelledby="caps-title">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <p className="t-label mb-4 flex items-center gap-3 text-fg-3" data-reveal>
              <span className="text-lime">02</span>
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
              Capabilities
            </p>
            <SplitLines as="h2" lines={[<span key="a" id="caps-title">Four disciplines,</span>, <span key="b" className="serif">one workflow.</span>]} className="t-h1" />
          </div>
          <p className="col-span-12 text-fg-2 lg:col-span-4" data-reveal>
            Each one makes the others faster: designs that are easy to build, builds that are easy to animate, and AI agents that speed up all three.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {caps.services.map((s, i) => (
            <li
              key={s.id}
              className="group relative overflow-hidden rounded-[22px] border border-line bg-bg-2 p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-lime/40 md:p-7"
              style={{ ["--hue" as string]: HUES[i % 4], ["--d" as string]: i * 90 }}
              data-reveal
            >
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25" style={{ background: "var(--hue)" }} />
              <div className="relative flex items-start justify-between gap-6">
                <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-fg-3">
                  {s.number}
                </span>
                <span className="h-12 w-12 shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-8deg] group-hover:scale-110" style={{ color: "var(--hue)" }} aria-hidden>
                  {ART[i % 4]}
                </span>
              </div>
              <h3 className="t-h3 relative mt-8">{s.title}</h3>
              <p className="relative mt-3 text-[0.95rem] text-fg-2">{s.text}</p>
              <ul className="relative mt-5 flex flex-wrap gap-1.5">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-fg-2">
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

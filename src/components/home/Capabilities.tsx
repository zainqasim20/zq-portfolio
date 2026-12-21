import Image from "next/image";
import AutoVideo from "@/components/media/AutoVideo";
import SplitLines from "@/components/motion/SplitLines";
import type { Capabilities as Caps, Project, Video } from "@/lib/content";

/**
 * Bento grid of services. Every card shows REAL work as its visual:
 * phone screens (product design), a live site (web), an agent network
 * (AI, conceptual diagram), and a playing showcase video (motion).
 */
export default function Capabilities({ caps, projects, videos }: { caps: Caps; projects: Project[]; videos: Video[] }) {
  const phones = projects.map((p) => p.screenshots.mobile[0]).filter(Boolean).slice(0, 3) as string[];
  const site = projects.find((p) => p.slug === "momentum-logistics") ?? projects.find((p) => p.screenshots.desktop[0]);
  const clip = videos.find((v) => v.preview && v.aspect === "16:9" && v.brand !== site?.name) ?? videos.find((v) => v.preview);
  const s = Object.fromEntries(caps.services.map((x) => [x.id, x]));

  const Head = ({ id, list = false }: { id: string; list?: boolean }) => (
    <div className="relative z-10">
      <div className="flex items-center gap-3">
        <span className="grid h-8 min-w-8 place-items-center rounded-full bg-lime px-2 font-[family-name:var(--ff-display)] text-xs font-semibold text-ink">{s[id].number}</span>
        <h3 className="font-[family-name:var(--ff-display)] text-[clamp(1.2rem,1.8vw,1.7rem)] font-semibold tracking-[-0.03em]">{s[id].title}</h3>
      </div>
      <p className="mt-3 max-w-[46ch] text-[0.95rem] text-fg-2">{s[id].text}</p>
      {list ? (
        <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
          {s[id].items.map((it) => (
            <li key={it} className="flex items-center gap-3 text-[0.95rem]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime/15 text-[10px] text-lime" aria-hidden>✓</span>
              {it}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {s[id].items.slice(0, 4).map((it) => (
            <li key={it} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-fg-2">
              {it}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const card = "group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-[#0f0f0f] p-6 transition-[border-color] duration-500 hover:border-lime/40 md:p-8";

  return (
    <section className="relative z-10 py-16 md:py-24" aria-labelledby="caps-title">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <p className="t-label mb-4 flex items-center gap-3 text-fg-3" data-reveal>
              <span className="text-lime">02</span>
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
              What I do
            </p>
            <SplitLines as="h2" lines={[<span key="a" id="caps-title">Four disciplines,</span>, <span key="b" className="serif">one workflow.</span>]} className="t-h1" />
          </div>
          <p className="col-span-12 text-fg-2 lg:col-span-4 lg:text-right" data-reveal>
            Each one makes the others faster: designs that are easy to build, builds that are easy to animate, and AI agents that speed up all three.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-6 md:gap-5">
          {/* Product & UX: text + checklist left, fan of real phone screens right */}
          <article className={`${card} md:col-span-4 md:grid md:grid-cols-[1fr_1.05fr] md:gap-6`} data-reveal>
            <Head id="design" list />
            <div aria-hidden className="pointer-events-none relative mt-8 h-[300px] md:mt-0 md:h-auto md:min-h-[380px]">
              {phones.map((src, i) => (
                <div
                  key={src}
                  className="fan absolute top-1/2 w-[36%] overflow-hidden rounded-[20px] border-[3px] border-[#2c2c2e] bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    left: `${4 + i * 30}%`,
                    zIndex: i === 1 ? 3 : 1,
                    ["--r" as string]: `${(i - 1) * 8}deg`,
                    ["--y" as string]: i === 1 ? "-58%" : "-46%",
                    ["--hx" as string]: `${(i - 1) * 16}px`,
                  }}
                >
                  <div className="relative aspect-[390/844]">
                    <Image quality={90} src={src} alt="" fill sizes="(min-width:768px) 13vw, 30vw" className="object-cover object-top" />
                  </div>
                </div>
              ))}
            </div>
            <style>{`.fan{transform:translateY(var(--y)) rotate(var(--r))}.group:hover .fan{transform:translate(var(--hx),calc(var(--y) - 10px)) rotate(calc(var(--r) * 1.5))}`}</style>
          </article>

          {/* Web dev: live site */}
          <article className={`${card} min-h-[440px] md:col-span-2`} data-reveal style={{ ["--d" as string]: 90 }}>
            <Head id="development" />
            {site?.screenshots.desktop[0] && (
              <div aria-hidden className="relative -mb-10 mt-8 -mr-10 overflow-hidden rounded-tl-[14px] border-l border-t border-white/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2 group-hover:-translate-y-2 md:-mb-12 md:-mr-12">
                <div className="flex h-6 items-center gap-1 bg-[#2a2a2c] px-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="relative aspect-[16/10]">
                  <Image quality={90} src={site.screenshots.desktop[0]} alt="" fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover object-left-top" />
                </div>
              </div>
            )}
          </article>

          {/* AI: animated agent network (conceptual) */}
          <article className={`${card} min-h-[420px] md:col-span-2`} data-reveal>
            <Head id="ai" />
            <svg viewBox="0 0 300 170" className="mt-8 w-full" aria-hidden>
              <defs>
                <radialGradient id="aig" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stopColor="#c8ff3d" stopOpacity=".35" />
                  <stop offset="1" stopColor="#c8ff3d" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="150" cy="85" r="70" fill="url(#aig)" />
              {[
                [40, 30], [40, 140], [260, 30], [260, 140], [150, 10], [150, 160],
              ].map(([x, y], i) => (
                <g key={i}>
                  <path id={`ai-e${i}`} d={`M150 85 L${x} ${y}`} stroke="#c8ff3d" strokeOpacity=".3" strokeWidth="1.2" />
                  <circle r="3" fill="#c8ff3d">
                    <animateMotion dur={`${2 + (i % 3) * 0.6}s`} repeatCount="indefinite" begin={`${i * 0.35}s`}>
                      <mpath href={`#ai-e${i}`} />
                    </animateMotion>
                  </circle>
                  <circle cx={x} cy={y} r="9" fill="#141414" stroke="#c8ff3d" strokeOpacity=".7" />
                </g>
              ))}
              <circle cx="150" cy="85" r="20" fill="#c8ff3d" />
              <text x="150" y="89" textAnchor="middle" fontSize="11" fontWeight="700" fill="#080808" fontFamily="var(--ff-display)">AI</text>
            </svg>
          </article>

          {/* Motion: text + checklist left, a real showcase video playing right */}
          <article className={`${card} md:col-span-4 md:grid md:grid-cols-[1fr_1.25fr] md:items-center md:gap-8`} data-reveal style={{ ["--d" as string]: 90 }}>
            <Head id="motion" list />
            {clip && (
              <div className="relative mt-8 md:mt-0">
                <div aria-hidden className="relative aspect-video overflow-hidden rounded-[18px] border border-white/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
                  <AutoVideo src={clip.preview!} poster={clip.poster} label="" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime [animation:pulse-dot_1.6s_ease-in-out_infinite]" />
                    Playing
                  </span>
                </div>
                <p className="t-label mt-3 text-fg-3">{clip.brand} · portfolio showcase</p>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

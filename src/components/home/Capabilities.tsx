import Image from "next/image";
import AutoVideo from "@/components/media/AutoVideo";
import SectionHead from "@/components/SectionHead";
import type { Capabilities as Caps, Project, Video } from "@/lib/content";

/**
 * Four disciplines as four straight, equal cards: a visual stage on top (real
 * phone screen, live site, AI diagram, playing clip), text and tags below.
 * Phones get a swipe row.
 */

export default function Capabilities({ caps, projects, videos }: { caps: Caps; projects: Project[]; videos: Video[] }) {
  const phone = projects.find((p) => p.screenshots.mobile[0])?.screenshots.mobile[0];
  const site = projects.find((p) => p.live?.desktop) ?? projects.find((p) => p.screenshots.desktop[0]);
  const clip = videos.find((v) => v.preview && v.aspect === "16:9" && /florist/.test(v.id)) ?? videos.find((v) => v.preview && v.aspect === "16:9");
  const ease = "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]";
  const bar = (
    <div className="flex h-4 items-center gap-1 bg-[#2a2a2c] px-2">
      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
    </div>
  );

  // Each visual sits in a 230px stage; devices rise from the bottom edge.
  const visual = (id: string) => {
    if (id === "design" && phone)
      return (
        <div className={`absolute bottom-0 left-1/2 aspect-[390/844] w-[132px] -translate-x-1/2 translate-y-[24%] overflow-hidden rounded-[18px] border-[4px] border-[#111] bg-white shadow-2xl ${ease} group-hover/c:translate-y-[14%]`}>
          <Image quality={90} src={phone} alt="" fill sizes="140px" className="object-cover object-top" />
        </div>
      );
    if (id === "development" && site)
      return (
        <div className={`absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2 translate-y-[8%] overflow-hidden rounded-t-[10px] border border-line-strong shadow-2xl ${ease} group-hover/c:translate-y-[2%]`}>
          {bar}
          <div className="relative aspect-[16/10] bg-white">
            {site.live?.desktop ? (
              <AutoVideo src={site.live.desktop} poster={site.screenshots.desktop[0]} label="" className="absolute inset-0 h-full w-full object-cover object-top" />
            ) : (
              <Image quality={90} src={site.screenshots.desktop[0]} alt="" fill sizes="300px" className="object-cover object-top" />
            )}
          </div>
        </div>
      );
    if (id === "ai")
      return (
        <svg viewBox="0 0 220 150" className="absolute inset-x-6 top-1/2 w-[calc(100%-3rem)] -translate-y-1/2" aria-hidden>
          {[
            [30, 25], [30, 125], [190, 25], [190, 125], [110, 10], [110, 140],
          ].map(([x, y], i) => (
            <g key={i}>
              <path id={`cap-e${i}`} d={`M110 75 L${x} ${y}`} stroke="currentColor" strokeOpacity=".35" strokeWidth="1.2" />
              <circle r="3" fill="currentColor">
                <animateMotion dur={`${1.8 + (i % 3) * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.3}s`}>
                  <mpath href={`#cap-e${i}`} />
                </animateMotion>
              </circle>
              <circle cx={x} cy={y} r="8" fill="var(--surface)" stroke="currentColor" strokeOpacity=".7" />
            </g>
          ))}
          <circle cx="110" cy="75" r="20" fill="var(--accent)" />
          <text x="110" y="79.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#080808" fontFamily="var(--ff-display)">AI</text>
        </svg>
      );
    if (id === "motion" && clip)
      return (
        <div className={`absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2 translate-y-[8%] overflow-hidden rounded-t-[12px] shadow-2xl ${ease} group-hover/c:translate-y-[2%]`}>
          <div className="relative aspect-video bg-black">
            <AutoVideo src={clip.preview!} poster={clip.poster} label="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
              <span className="h-1 w-1 rounded-full bg-accent" /> Playing
            </span>
          </div>
        </div>
      );
    return null;
  };

  return (
    <section className="relative z-10 py-14 md:py-20" aria-labelledby="caps-title">
      <div className="wrap">
        <SectionHead
          index="02"
          label="What I do"
          lines={[<span key="a" id="caps-title">Four disciplines,</span>, <span key="b" className="serif">one workflow.</span>]}
          aside={<p className="max-w-[40ch]">Designs that are easy to build, builds that are easy to animate, and AI agents that speed up all three.</p>}
        />

        <ul className="no-scrollbar -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-0 md:mt-14 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4">
          {caps.services.map((s, i) => (
            <li
              key={s.id}
              className="group/c flex w-[80vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong md:w-auto md:max-w-none"
              data-reveal
              style={{ ["--d" as string]: i * 90 }}
            >
              {/* visual stage */}
              <div className={`relative h-[230px] overflow-hidden ${i === 0 ? "bg-accent text-ink" : "bg-surface-2 text-fg"}`}>
                <span aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:14px_14px]" />
                {visual(s.id)}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-lime">{s.number}</span>
                <h3 className="mt-2 font-[family-name:var(--ff-display)] text-[1.65rem] font-semibold leading-[1.05]">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-2">{s.text}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {s.items.slice(0, 3).map((it) => (
                    <li key={it} className="rounded-full border border-line-strong px-2.5 py-1 text-[11px] font-semibold text-fg-2">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

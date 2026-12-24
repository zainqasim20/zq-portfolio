import Image from "next/image";
import AutoVideo from "@/components/media/AutoVideo";
import SectionHead from "@/components/SectionHead";
import DisciplineTabs from "./DisciplineTabs";
import type { Capabilities as Caps, Project, Video } from "@/lib/content";

/**
 * Four disciplines: a numbered list + one big stage with each discipline's
 * real visual (phone screens, live site, agent diagram, showcase clip).
 */

export default function Capabilities({ caps, projects, videos }: { caps: Caps; projects: Project[]; videos: Video[] }) {
  const phones = projects.filter((p) => p.screenshots.mobile[0]).slice(0, 2).map((p) => p.screenshots.mobile[0]);
  const site = projects.find((p) => p.live?.desktop) ?? projects.find((p) => p.screenshots.desktop[0]);
  const clip = videos.find((v) => v.preview && v.aspect === "16:9" && /florist/.test(v.id)) ?? videos.find((v) => v.preview && v.aspect === "16:9");
  const bar = (
    <div className="flex h-[clamp(14px,3.2cqw,26px)] items-center gap-1 bg-[#2a2a2c] px-2">
      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
    </div>
  );
  const AGENTS = ["Research", "Design", "Code", "Video", "Content", "QA"];

  // Visuals fill their stage (230px on phones, ~560px on desktop).
  const visual = (id: string) => {
    if (id === "design" && phones.length)
      return (
        <div className="absolute inset-x-0 bottom-0 flex h-[88%] items-end justify-center gap-[5%]">
          {phones.map((src, i) => (
            <div key={src} className={`relative aspect-[390/844] h-full overflow-hidden rounded-[clamp(14px,3cqw,30px)] border-[clamp(3px,0.8cqw,7px)] border-[#111] bg-white shadow-2xl ${i === 0 ? "translate-y-[22%]" : "translate-y-[34%]"}`}>
              <Image quality={90} src={src} alt="" fill sizes="260px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      );
    if (id === "development" && site)
      return (
        <div className="absolute bottom-0 left-1/2 w-[84%] -translate-x-1/2 translate-y-[6%] overflow-hidden rounded-t-[12px] border border-white/10 shadow-2xl">
          {bar}
          <div className="relative aspect-[16/10] bg-white">
            {site.live?.desktop ? (
              <AutoVideo src={site.live.desktop} poster={site.screenshots.desktop[0]} label="" className="absolute inset-0 h-full w-full object-cover object-top" />
            ) : (
              <Image quality={90} src={site.screenshots.desktop[0]} alt="" fill sizes="600px" className="object-cover object-top" />
            )}
          </div>
        </div>
      );
    if (id === "ai")
      return (
        <svg viewBox="0 0 320 220" className="absolute left-1/2 top-1/2 w-[86%] max-w-[560px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          {AGENTS.map((label, i) => {
            const a = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2;
            const x = 160 + Math.cos(a) * 120;
            const y = 110 + Math.sin(a) * 82;
            return (
              <g key={label}>
                <path id={`cap-e${i}`} d={`M160 110 L${x.toFixed(1)} ${y.toFixed(1)}`} stroke="currentColor" strokeOpacity=".3" strokeWidth="1" strokeDasharray="3 4" />
                <circle r="2.6" fill="var(--accent)">
                  <animateMotion dur={`${1.6 + (i % 3) * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.25}s`}>
                    <mpath href={`#cap-e${i}`} />
                  </animateMotion>
                </circle>
                <rect x={x - 30} y={y - 11} width="60" height="22" rx="11" fill="#161616" stroke="currentColor" strokeOpacity=".35" />
                <text x={x} y={y + 3.8} textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor" fontFamily="var(--ff-body)">{label}</text>
              </g>
            );
          })}
          <circle cx="160" cy="110" r="34" fill="var(--accent)" opacity=".18">
            <animate attributeName="r" values="30;40;30" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="160" cy="110" r="26" fill="var(--accent)" />
          <text x="160" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fill="#080808" fontFamily="var(--ff-body)">VOICE</text>
          <text x="160" y="119" textAnchor="middle" fontSize="9" fontWeight="700" fill="#080808" fontFamily="var(--ff-body)">BRIEF</text>
        </svg>
      );
    if (id === "motion" && clip)
      return (
        <div className="absolute left-1/2 top-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px] shadow-2xl ring-1 ring-black/10">
          <div className="relative aspect-video bg-black">
            <AutoVideo src={clip.preview!} poster={clip.poster} label="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.6s_ease-in-out_infinite]" /> Showcase video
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
        <DisciplineTabs services={caps.services} visuals={caps.services.map((s) => <div key={s.id} className="@container absolute inset-0">{visual(s.id)}</div>)} />
      </div>
    </section>
  );
}

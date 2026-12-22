import Image from "next/image";
import AutoVideo from "@/components/media/AutoVideo";
import SectionHead from "@/components/SectionHead";
import type { Capabilities as Caps, Project, Video } from "@/lib/content";

/**
 * Four disciplines as a fanned deck of cards: tilted and overlapping at rest,
 * they straighten and spread when the deck is hovered; the hovered card lifts.
 * Each card carries a real visual. Phones get a swipe carousel.
 */
const TILT = [-3, 1.5, -1.5, 3];
const TONE = [
  "bg-accent text-ink", // lime
  "bg-surface text-fg",
  "bg-fg text-bg", // inverted
  "bg-surface text-fg",
];

export default function Capabilities({ caps, projects, videos }: { caps: Caps; projects: Project[]; videos: Video[] }) {
  const phone = projects.find((p) => p.screenshots.mobile[0])?.screenshots.mobile[0];
  const site = projects.find((p) => p.screenshots.desktop[0]);
  const clip = videos.find((v) => v.preview && v.aspect === "9:16") ?? videos.find((v) => v.preview);

  const visual = (id: string) => {
    if (id === "design" && phone)
      return (
        <div className="relative mx-auto aspect-[390/844] w-[46%] overflow-hidden rounded-[16px] border-[3px] border-black/80 bg-white shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/c:-rotate-3 group-hover/c:scale-105">
          <Image quality={90} src={phone} alt="" fill sizes="160px" className="object-cover object-top" />
        </div>
      );
    if (id === "development" && site)
      return (
        <div className="w-full overflow-hidden rounded-[12px] border border-line-strong shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/c:scale-105">
          <div className="flex h-5 items-center gap-1 bg-[#2a2a2c] px-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="relative aspect-[16/11] bg-white">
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
        <svg viewBox="0 0 220 150" className="w-full" aria-hidden>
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
              <circle cx={x} cy={y} r="8" fill="none" stroke="currentColor" strokeOpacity=".7" />
            </g>
          ))}
          <circle cx="110" cy="75" r="20" fill="var(--accent)" />
          <text x="110" y="79.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#080808" fontFamily="var(--ff-display)">AI</text>
        </svg>
      );
    if (id === "motion" && clip)
      return (
        <div className="relative mx-auto aspect-[9/14] w-[62%] overflow-hidden rounded-[14px] shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/c:scale-105">
          <AutoVideo src={clip.preview!} poster={clip.poster} label="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            <span className="h-1 w-1 rounded-full bg-accent" /> Playing
          </span>
        </div>
      );
    return null;
  };

  return (
    <section className="relative z-10 overflow-hidden py-14 md:py-20" aria-labelledby="caps-title">
      <div className="wrap">
        <SectionHead
          index="02"
          label="What I do"
          lines={[<span key="a" id="caps-title">Four disciplines,</span>, <span key="b" className="serif">one workflow.</span>]}
          aside={<p className="max-w-[40ch]">Designs that are easy to build, builds that are easy to animate, and AI agents that speed up all three.</p>}
        />

        <ul className="deck no-scrollbar -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-6 pt-4 md:mx-0 md:mt-14 md:justify-center md:gap-0 md:overflow-visible md:px-0">
          {caps.services.map((s, i) => (
            <li
              key={s.id}
              className={`group/c card relative flex w-[78vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-[28px] p-6 shadow-[var(--shadow)] md:w-[25%] md:max-w-none md:p-7 ${TONE[i % 4]} ${i % 2 === 1 ? "border border-line" : ""}`}
              style={{ ["--r" as string]: `${TILT[i % 4]}deg`, ["--i" as string]: i, zIndex: 4 - i }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--ff-display)] text-sm font-semibold opacity-70">{s.number}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-60">Discipline</span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--ff-display)] text-[clamp(1.6rem,2.1vw,2.1rem)] font-semibold leading-[1]">{s.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed opacity-75">{s.text}</p>
              </div>
              <div className="my-6 flex flex-1 items-center">{visual(s.id) ?? <span />}</div>
              <ul className="flex flex-wrap gap-1.5">
                {s.items.slice(0, 3).map((it) => (
                  <li key={it} className="rounded-full border border-current/20 px-2.5 py-1 text-[11px] font-semibold opacity-80">
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .deck .card { min-height: 560px; margin-inline: 0.5%; transform: rotate(var(--r)) translateY(calc(var(--i) * 6px)); transition: transform .8s cubic-bezier(.16,1,.3,1), margin .8s cubic-bezier(.16,1,.3,1); }
          .deck:hover .card { transform: rotate(0deg); margin-inline: .8%; }
          .deck:hover .card:hover { transform: translateY(-16px) scale(1.02); z-index: 10 !important; }
        }
      `}</style>
    </section>
  );
}

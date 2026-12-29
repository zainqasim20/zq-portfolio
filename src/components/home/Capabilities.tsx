import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/media/AutoVideo";
import SectionHead from "@/components/SectionHead";
import type { Capabilities as Caps, Project, Service } from "@/lib/content";

/** The whole card opens its service page; the arrow shows it can be clicked. */
function Open({ service, dark = false }: { service?: Service; dark?: boolean }) {
  if (!service) return null;
  return (
    <Link href={`/services/${service.slug}`} className="absolute inset-0 z-20 rounded-[32px] -outline-offset-4">
      <span className="sr-only">{service.name}</span>
      <span aria-hidden className={`absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-45 md:right-5 md:top-5 md:h-11 md:w-11 md:text-lg ${dark ? "bg-ink text-[#f2f2ee]" : "bg-accent text-ink"}`}>→</span>
    </Link>
  );
}

/**
 * Four disciplines as a bento grid (tiles of different sizes, each with a real
 * visual): Product design = big lime tile with phone screens; Website
 * development = wide tile with a live site; AI agents = animated agent map;
 * Motion = a showcase clip playing edge to edge. A moving strip of tools below.
 */
export default function Capabilities({ caps, projects, services }: { caps: Caps; projects: Project[]; services: Service[] }) {
  const s = Object.fromEntries(caps.services.map((x) => [x.id, x]));
  const page = (id: string) => services.find((x) => x.id === id);
  const phones = projects.filter((p) => p.screenshots.mobile[0]).slice(0, 3).map((p) => p.screenshots.mobile[0]);
  const site = projects.find((p) => p.live?.desktop && /momentum/.test(p.slug)) ?? projects.find((p) => p.live?.desktop);
  const clip = projects.flatMap((p) => p.videos).find((v) => v.preview && v.aspect === "16:9");
  const tools = caps.tools.flatMap((g) => g.items);
  const AGENTS = ["Research", "Design", "Code", "Video", "Content", "QA"];

  const Head = ({ id, dark = false }: { id: string; dark?: boolean }) => (
    <div className="relative z-10">
      <span className={`font-[family-name:var(--ff-display)] text-sm font-semibold ${dark ? "text-ink/60" : "text-lime"}`}>{s[id]?.number}</span>
      <h3 className="mt-1 font-[family-name:var(--ff-display)] text-[clamp(1.6rem,2.4vw,2.4rem)] font-semibold leading-[1] tracking-[-0.02em]">{s[id]?.title}</h3>
      <p className={`mt-2 max-w-[40ch] text-[0.95rem] leading-snug md:mt-3 md:leading-relaxed ${dark ? "text-ink/75" : "text-fg-2"}`}>{s[id]?.text}</p>
    </div>
  );
  const Tags = ({ id, dark = false }: { id: string; dark?: boolean }) => (
    <ul className="relative z-10 mt-3 flex flex-wrap gap-1.5 md:mt-4">
      {s[id]?.items.slice(0, 3).map((it) => (
        <li key={it} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${dark ? "bg-ink/10 text-ink" : "bg-surface-2 text-fg-2"}`}>
          {it}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="relative z-10 py-10 md:py-20" aria-labelledby="caps-title">
      <div className="wrap">
        <SectionHead
          index="02"
          label="What I do"
          lines={[<span key="a" id="caps-title">Four disciplines,</span>, <span key="b" className="serif">one workflow.</span>]}
          aside={<p className="max-w-[40ch]">Designs that are easy to build, builds that are easy to animate, and AI agents that speed up all three.</p>}
        />

        <div className="mt-6 grid gap-3 md:mt-14 md:gap-4 md:grid-cols-4 md:grid-rows-[340px_300px]">
          {/* Product & UX — big lime tile */}
          <article className="group relative overflow-hidden rounded-[32px] bg-accent p-5 text-ink md:col-span-2 md:row-span-2 md:p-9" data-reveal>
            <span aria-hidden className="absolute inset-0 opacity-20 [background-image:radial-gradient(#080808_1px,transparent_1px)] [background-size:16px_16px]" />
            <Head id="design" dark />
            <Tags id="design" dark />
            <div aria-hidden className="relative mt-5 flex h-[190px] items-end justify-center gap-4 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[52%]">
              {phones.map((src, i) => (
                <div
                  key={src}
                  className={`relative aspect-[390/844] h-full overflow-hidden rounded-[24px] border-[5px] border-[#111] bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${i === 1 ? "translate-y-[12%] group-hover:translate-y-[4%]" : "translate-y-[28%] group-hover:translate-y-[18%]"} ${i === 2 ? "max-sm:hidden" : ""}`}
                >
                  <Image quality={90} src={src} alt="" fill sizes="200px" className="object-cover object-top" />
                </div>
              ))}
            </div>
            <Open service={page("design")} dark />
          </article>

          {/* Website development — wide tile */}
          <article className="group relative overflow-hidden rounded-[32px] border border-line bg-surface p-5 md:col-span-2 md:p-8" data-reveal style={{ ["--d" as string]: 80 }}>
            <div className="relative z-10 md:max-w-[50%]">
              <Head id="development" />
              <Tags id="development" />
            </div>
            {site && (
              <div aria-hidden className="relative -mb-5 mt-4 overflow-hidden rounded-[12px] max-md:rounded-b-none md:mb-0 border border-line-strong shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2 md:absolute md:-right-10 md:bottom-[-12%] md:mt-0 md:w-[54%]">
                <div className="flex h-5 items-center gap-1 bg-[#2a2a2c] px-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="relative aspect-[16/8] bg-black md:aspect-[16/11]">
                  <AutoVideo src={site.live!.desktop} poster={site.screenshots.desktop[0]} label="" sizes="(min-width:768px) 30vw, 90vw" className="absolute inset-0 object-top" />
                </div>
              </div>
            )}
            <Open service={page("development")} />
          </article>

          {/* Motion & video — clip edge to edge */}
          <article className="group relative min-h-[220px] overflow-hidden rounded-[32px] border border-line bg-black p-5 md:min-h-[300px] md:p-7 text-white" data-reveal style={{ ["--d" as string]: 240 }}>
            {clip && <AutoVideo src={clip.preview!} poster={clip.poster ?? ""} label="" sizes="(min-width:768px) 30vw, 90vw" className="absolute inset-0 opacity-80 transition-transform duration-[1400ms] group-hover:scale-105" />}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            <div className="relative flex h-full min-h-[180px] flex-col justify-between md:min-h-0">
              <span className="w-fit rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Showcase video</span>
              <div>
                <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-accent">{s.motion?.number}</span>
                <h3 className="mt-1 font-[family-name:var(--ff-display)] text-[1.6rem] font-semibold leading-[1] tracking-[-0.02em]">{s.motion?.title}</h3>
                <p className="mt-2 text-sm text-white/75">{s.motion?.items.slice(0, 3).join(" · ")}</p>
              </div>
            </div>
            <Open service={page("motion")} />
          </article>
          {/* AI agents */}
          <article className="group relative overflow-hidden rounded-[32px] border border-line bg-[#0b0b0b] p-5 md:p-7 text-[#f2f2ee]" data-reveal style={{ ["--d" as string]: 160 }}>
            <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-accent">{s.ai?.number}</span>
            <h3 className="mt-1 pr-10 font-[family-name:var(--ff-display)] text-[1.6rem] font-semibold leading-[1] tracking-[-0.02em] max-md:text-[1.45rem] md:pr-0">{s.ai?.title}</h3>
            <svg viewBox="0 0 320 200" className="mt-1 w-full md:mt-4" aria-hidden>
              {AGENTS.map((label, i) => {
                const a = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2;
                const x = 160 + Math.cos(a) * 118;
                const y = 100 + Math.sin(a) * 74;
                return (
                  <g key={label}>
                    <path id={`cap-e${i}`} d={`M160 100 L${x.toFixed(1)} ${y.toFixed(1)}`} stroke="#f2f2ee" strokeOpacity=".25" strokeWidth="1" strokeDasharray="3 4" />
                    <circle r="2.6" fill="#c8ff3d">
                      <animateMotion dur={`${1.6 + (i % 3) * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.25}s`}>
                        <mpath href={`#cap-e${i}`} />
                      </animateMotion>
                    </circle>
                    <rect x={x - 31} y={y - 12} width="62" height="24" rx="12" fill="#1a1a1a" stroke="#f2f2ee" strokeOpacity=".2" />
                    <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="#f2f2ee" fontFamily="var(--ff-body)">{label}</text>
                  </g>
                );
              })}
              <circle cx="160" cy="100" r="30" fill="#c8ff3d" opacity=".18">
                <animate attributeName="r" values="26;36;26" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="160" cy="100" r="24" fill="#c8ff3d" />
              <text x="160" y="97" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#080808" fontFamily="var(--ff-body)">VOICE</text>
              <text x="160" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#080808" fontFamily="var(--ff-body)">BRIEF</text>
            </svg>
            <Open service={page("ai")} />
          </article>

        </div>

        {/* tools strip */}
        <div className="relative mt-4 overflow-hidden rounded-full border border-line py-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label="Tools I use">
          <div className="flex w-max" style={{ ["--marquee-speed" as string]: "40s" }}>
            {[0, 1].map((k) => (
              <ul key={k} className="marquee flex shrink-0 items-center" aria-hidden={k === 1}>
                {tools.map((t) => (
                  <li key={t} className="flex items-center gap-6 px-3 font-[family-name:var(--ff-display)] text-lg font-semibold text-fg-2">
                    {t}
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

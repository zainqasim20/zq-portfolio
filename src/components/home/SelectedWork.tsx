import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/**
 * Featured projects as a sticky stack: each project is one wide card (story on
 * the left, the LIVE site playing in a browser + phone on the right). While
 * scrolling, each card pins under the header and the next one slides over it,
 * so the visitor flips through the projects like a deck. Phones: plain list.
 */
export default function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section className="relative z-10 py-14 md:py-20" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Selected projects"
          lines={[<span key="a" id="work-title">Work that shipped,</span>, <span key="b" className="serif">for real brands.</span>]}
          aside={
            <Link href="/work" className="btn btn-ghost">
              All {total} projects <span aria-hidden>→</span>
            </Link>
          }
        />

        <ol className="mt-8 space-y-5 md:mt-12 md:space-y-0">
          {projects.map((p, i) => {
            const desk = p.screenshots.desktop[0];
            const mob = p.screenshots.mobile[0];
            const num = String(i + 1).padStart(2, "0");
            return (
              <li key={p.slug} className="work-stack md:sticky md:pb-8" style={{ ["--i" as string]: i, top: `calc(var(--header-h) + 1rem + ${i * 14}px)` }}>
                <Link
                  href={`/work/${p.slug}`}
                  className="work-card group relative grid overflow-hidden rounded-[32px] border border-line bg-surface md:min-h-[min(560px,calc(100vh-var(--header-h)-6rem))] md:grid-cols-[0.8fr_1.2fr]"
                  data-cursor="View"
                >
                  {/* brand-tinted glow */}
                  <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 90% at 100% 100%, ${p.accent}50, transparent 70%)` }} />

                  {/* story */}
                  <div className="relative z-10 flex flex-col p-6 md:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-fg-3">
                        <span className="text-lime">{num}</span> / {String(projects.length).padStart(2, "0")}
                      </span>
                      {p.live && (
                        <span className="flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.6s_ease-in-out_infinite]" />
                          Live site
                        </span>
                      )}
                    </div>
                    <h3 className="mt-6 font-[family-name:var(--ff-display)] text-[clamp(2.2rem,4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.02em]">{p.name}</h3>
                    <p className="mt-3 text-fg-2">
                      {p.type}
                      {p.region ? ` · ${p.region}` : ""}
                    </p>
                    <p className="mt-5 line-clamp-3 max-w-[46ch] text-[0.95rem] leading-relaxed text-fg-2 md:line-clamp-4">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.services.slice(0, 4).map((s) => (
                        <li key={s} className="rounded-full bg-surface-2 px-3 py-1 text-[11px] font-semibold text-fg-2">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-bold text-bg transition-colors duration-300 group-hover:bg-accent group-hover:text-ink md:mt-auto">
                      View case study
                      <span aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">→</span>
                    </span>
                  </div>

                  {/* the live site */}
                  <div aria-hidden className="relative flex items-end justify-center overflow-hidden px-6 pt-2 md:items-center md:px-12 md:pb-14 md:pt-10">
                    <div className="relative w-full max-w-[760px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                      {desk ? (
                        <BrowserFrame src={desk} video={p.live?.desktop} alt="" url={p.url} sizes="(min-width:768px) 45vw, 90vw" className="max-md:rounded-b-none" />
                      ) : (
                        <BrandPlate name={p.name} accent={p.accent} />
                      )}
                      {mob && (
                        <div className="absolute -bottom-[8%] right-[-3%] hidden w-[22%] transition-transform delay-75 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6%] md:block">
                          <PhoneFrame src={mob} video={p.live?.mobile} alt="" sizes="(min-width:768px) 10vw, 24vw" />
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

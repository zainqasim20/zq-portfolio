import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/**
 * Featured projects. Each card plays a screen recording of the LIVE site in a
 * browser and a phone, with the name, badges and "View case study" inside the
 * card. Two equal columns, no dead space.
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

        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
          {projects.map((p, i) => {
            const desk = p.screenshots.desktop[0];
            const mob = p.screenshots.mobile[0];
            return (
              <li key={p.slug} data-reveal style={{ ["--d" as string]: (i % 2) * 90 }}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-lime/50"
                  data-cursor="View"
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(90% 70% at 90% 100%, ${p.accent}55, transparent 65%)` }} />

                  <div className="relative z-10 p-6 md:p-8 md:pr-56">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-fg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-bg">{p.categories[0]}</span>
                      {p.region && <span className="rounded-full border border-line-strong px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg-2">{p.region}</span>}
                      {p.live && (
                        <span className="flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.6s_ease-in-out_infinite]" />
                          Live site
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--ff-display)] text-[clamp(1.9rem,3vw,3rem)] font-semibold leading-[0.98]">{p.name}</h3>
                    <p className="mt-2 max-w-[44ch] text-sm text-fg-2">{p.type}</p>

                  <span className="relative z-20 mt-5 inline-flex md:absolute md:right-7 md:top-7 md:mt-0 items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-bold text-bg shadow-[var(--shadow)] transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                    View case study
                    <span aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">→</span>
                  </span>
                  </div>

                  <div aria-hidden className="relative z-0 mt-auto flex items-end justify-end gap-[3%] pl-[6%] pt-2">
                    <div className="w-[78%] translate-y-[8%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[3%] group-hover:scale-[1.02]">
                      {desk ? (
                        <BrowserFrame src={desk} video={p.live?.desktop} alt="" url={p.url} sizes="(min-width:768px) 40vw, 80vw" className="rounded-b-none" />
                      ) : (
                        <BrandPlate name={p.name} accent={p.accent} />
                      )}
                    </div>
                    {mob && (
                      <PhoneFrame src={mob} video={p.live?.mobile} alt="" sizes="(min-width:768px) 10vw, 22vw" className="mb-[-14%] mr-[5%] w-[22%] shrink-0 transition-transform delay-75 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[10%]" />
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

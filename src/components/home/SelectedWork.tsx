import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/** Homepage teaser: four featured projects. The full list lives on /work. */
export default function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section className="relative z-10 py-16 md:py-24" aria-labelledby="work-title">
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

        <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {projects.map((p, i) => {
            const desk = p.screenshots.desktop[0];
            const mob = p.screenshots.mobile[0];
            return (
              <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
                <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
                  <div
                    className="clip-reveal relative overflow-hidden rounded-[24px] border border-line"
                    style={{ background: `radial-gradient(120% 100% at 80% 0%, ${p.accent}66, transparent 60%), #111` }}
                  >
                    <div className={`relative ${i === 0 ? "px-[6%] pt-[5%] md:px-[12%]" : "px-[7%] pt-[7%]"}`}>
                      <div className="relative translate-y-[4%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                        {desk ? (
                          <BrowserFrame
                            src={desk}
                            alt={`${p.name} website, desktop homepage`}
                            url={p.url}
                            priority={i === 0}
                            sizes={i === 0 ? "(min-width:768px) 80vw, 92vw" : "(min-width:768px) 44vw, 92vw"}
                            className="rounded-b-none"
                          />
                        ) : (
                          <BrandPlate name={p.name} accent={p.accent} label={p.type} />
                        )}
                        {mob && (
                          <PhoneFrame
                            src={mob}
                            alt={`${p.name} website on a phone`}
                            sizes={i === 0 ? "(min-width:768px) 16vw, 30vw" : "(min-width:768px) 12vw, 30vw"}
                            className={`absolute bottom-[6%] right-[-3%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 ${i === 0 ? "w-[30%] md:w-[17%]" : "w-[30%] md:w-[24%]"}`}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6" data-reveal>
                    <div>
                      <h3 className="t-h2 transition-colors duration-300 group-hover:text-lime">{p.name}</h3>
                      <p className="mt-2 text-fg-2">
                        {p.type}
                        {p.region ? ` · ${p.region}` : ""}
                      </p>
                    </div>
                    <span
                      className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong text-lg transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
                      aria-hidden
                    >
                      →
                    </span>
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

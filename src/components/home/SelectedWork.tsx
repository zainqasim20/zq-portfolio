import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/**
 * Homepage teaser: featured projects. The desktop and phone screens are
 * real, scrollable screenshots of the live site, so visitors can explore
 * right here; the title row opens the full case study.
 */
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

        <ul className="mt-10 space-y-14 md:mt-14 md:space-y-20">
          {projects.map((p, i) => {
            const desk = p.screenshots.desktop[0];
            const mob = p.screenshots.mobile[0];
            const deskFull = p.screenshots.full.find((f) => f.includes("desktop-full"));
            const mobFull = p.screenshots.full.find((f) => f.includes("mobile-full"));
            return (
              <li key={p.slug} className="group">
                <div
                  className="clip-reveal relative overflow-hidden rounded-[24px] border border-line p-[4%] transition-[border-color] duration-500 group-hover:border-white/15"
                  style={{ background: `radial-gradient(100% 90% at 85% 0%, ${p.accent}5c, transparent 62%), radial-gradient(70% 70% at 0% 100%, ${p.accent}22, transparent 70%), #101010` }}
                >
                  <div className="flex items-end gap-[3.5%]">
                    <div className="min-w-0 flex-1 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
                      {desk ? (
                        <BrowserFrame src={desk} full={deskFull} alt={`${p.name} website on desktop`} url={p.url} priority={i === 0} sizes="(min-width:768px) 70vw, 70vw" />
                      ) : (
                        <BrandPlate name={p.name} accent={p.accent} label={p.type} />
                      )}
                    </div>
                    {mob && (
                      <PhoneFrame
                        src={mob}
                        full={mobFull}
                        alt={`${p.name} website on a phone`}
                        sizes="(min-width:768px) 18vw, 26vw"
                        className="w-[22%] shrink-0 transition-transform delay-75 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3"
                      />
                    )}
                  </div>
                </div>
                <Link href={`/work/${p.slug}`} className="group/cs mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6" data-reveal>
                  <div>
                    <h3 className="t-h2 transition-colors duration-300 hover:text-lime">{p.name}</h3>
                    <p className="mt-2 text-fg-2">
                      {p.type}
                      {p.region ? ` · ${p.region}` : ""}
                      <span className="hidden sm:inline"> · Use “Scroll this site” to explore the live pages</span>
                    </p>
                  </div>
                  <span className="btn btn-ghost w-fit shrink-0 group-hover/cs:border-lime group-hover/cs:bg-lime group-hover/cs:text-ink">
                    View case study <span aria-hidden className="transition-transform duration-300 group-hover/cs:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

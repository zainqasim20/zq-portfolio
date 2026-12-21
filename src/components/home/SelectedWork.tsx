import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

export default function SelectedWork({ projects }: { projects: Project[] }) {
  return (
    <section data-scene="1" data-scene-hide className="relative z-10 bg-bg py-[14vh]" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Selected work"
          lines={[<span key="a" id="work-title">Work that shipped,</span>, <span key="b" className="serif grad-text">for real brands.</span>]}
          aside={
            <p>
              Websites, products and campaigns for brands in Pakistan, the UAE, Saudi Arabia and the UK.{" "}
              <Link href="/work" className="link-u text-fg">
                See all {projects.length > 0 ? "projects" : "work"} →
              </Link>
            </p>
          }
        />

        <ol className="mt-[10vh] space-y-[12vh]">
          {projects.map((p, i) => {
            const desk = p.screenshots.desktop[0];
            const mob = p.screenshots.mobile[0];
            const flip = i % 2 === 1;
            return (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
                  <div className="grid-12 items-center gap-y-8">
                    <div className={`col-span-12 lg:col-span-8 ${flip ? "lg:order-2 lg:col-start-5" : ""}`}>
                      <div
                        className="clip-reveal relative overflow-hidden rounded-[26px] p-[5%] sm:p-[6%]"
                        style={{ background: `radial-gradient(110% 90% at ${flip ? "15%" : "85%"} 0%, ${p.accent}88, transparent 62%), radial-gradient(80% 70% at ${flip ? "90%" : "10%"} 100%, ${p.accent}33, transparent 70%), #121219` }}
                      >
                        <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                          {desk ? (
                            <BrowserFrame src={desk} alt={`${p.name} website, desktop homepage`} url={p.url} sizes="(min-width:1024px) 62vw, 92vw" />
                          ) : (
                            <BrandPlate name={p.name} accent={p.accent} label={p.type} />
                          )}
                          {mob && (
                            <PhoneFrame
                              src={mob}
                              alt={`${p.name} website on mobile`}
                              className={`absolute -bottom-[8%] w-[22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 ${flip ? "-left-[3%]" : "-right-[3%]"}`}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                    <div className={`col-span-12 lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : ""}`} data-reveal>
                      <p className="flex items-baseline gap-4">
                        <span className="font-[family-name:var(--ff-serif)] text-5xl italic leading-none" style={{ color: p.accent }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="t-label text-fg-3">
                          {p.type}
                          {p.region ? ` · ${p.region}` : ""}
                        </span>
                      </p>
                      <h3 className="t-h2 mt-4 transition-colors duration-300 group-hover:text-blue-hi">{p.name}</h3>
                      <p className="mt-4 max-w-[42ch] text-fg-2">{p.summary}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {p.categories.slice(0, 3).map((c) => (
                          <li key={c} className="t-label rounded-full border border-line px-3 py-1.5 text-fg-2">
                            {c}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                        View case study
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mt-[12vh] flex justify-center" data-reveal>
          <Link href="/work" className="btn btn-ghost">
            All projects <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/**
 * Featured projects as open "scenes", on purpose nothing like the boxed cards
 * of the disciplines section: a block in the project's own colour runs off the
 * page edge, the live site and phone stand on it, and the name sits big in the
 * free space beside it. Sides alternate. Plain page scroll, nothing needs
 * hover; the devices only drift a little while scrolling (.scene in globals.css).
 */
const meta = (p: Project) => [p.type, p.region].filter(Boolean).join(" · ");

function Scene({ p, n }: { p: Project; n: number }) {
  const flip = n % 2 === 1; // devices on the left
  const desk = p.screenshots.desktop[0];
  const mob = p.screenshots.mobile[0];
  return (
    <li className={`scene ${flip ? "scene-flip" : ""}`} style={{ ["--accent-p" as string]: p.stage }}>
      <Link href={`/work/${p.slug}`} className="scene-link group">
        <div aria-hidden className="scene-stage">
          <span className="scene-block" />
          <div className="scene-desk">
            {desk ? <BrowserFrame src={desk} video={p.live?.desktop} embed={p.embed ? p.url : null} alt="" url={p.url} sizes="(min-width:1024px) 55vw, 90vw" /> : <BrandPlate name={p.name} accent={p.accent} />}
          </div>
          {mob && (
            <div className="scene-phone">
              <PhoneFrame src={mob} video={p.live?.mobile} embed={p.embed ? p.url : null} alt="" sizes="(min-width:1024px) 12vw, 22vw" />
            </div>
          )}
        </div>
        <div className="scene-text" data-reveal>
          <p className="text-sm text-fg-3 md:text-base">{meta(p)}</p>
          <h3 className="scene-name">{p.name}</h3>
          <p className="mt-4 max-w-[38ch] leading-relaxed text-fg-2 md:mt-5">{p.summary}</p>
          <span className="mt-6 inline-flex items-center gap-4 font-bold md:mt-7">
            <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-accent text-xl text-ink transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
            View case study
          </span>
        </div>
      </Link>
    </li>
  );
}

export default function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  if (!projects.length) return null;
  return (
    <section className="relative z-10 overflow-x-clip py-14 md:py-20" aria-labelledby="work-title">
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
      </div>
      <ul className="mt-10 grid gap-16 md:mt-16 lg:gap-8">
        {projects.map((p, i) => (
          <Scene key={p.slug} p={p} n={i} />
        ))}
      </ul>
    </section>
  );
}

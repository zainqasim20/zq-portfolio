import Link from "next/link";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";
import ReelStage from "./ReelStage";

/**
 * Home projects, cut like a travel reel (Zain's reference, 2026-12-28):
 *  1. the title opens from the centre to both sides,
 *  2. the projects flash in behind it one by one, edge to edge, live site
 *     playing on each phone, then the title flashes out,
 *  3. on the next scroll one half comes from the top and one from the bottom,
 *     closes over them, and letters shuffle into "See more projects" (→ /work).
 * Timing and scroll live in ReelStage.tsx, looks in globals.css (.reel).
 */
const MORE = ["See more", "projects"];
/** Frames in one loop of a row: enough to cover very wide screens. */
const ROW = 8;

function Row({ items, reverse = false }: { items: Project[]; reverse?: boolean }) {
  const loop = Array.from({ length: ROW }, (_, i) => items[i % items.length]);
  return (
    <div className={`reel-row ${reverse ? "reel-row-rev" : ""}`}>
      {[...loop, ...loop].map((p, i) => (
        <BrowserFrame key={i} src={p.screenshots.desktop[0]} alt="" url={p.url} sizes="(min-width:1024px) 26vw, 60vw" className="reel-thumb" />
      ))}
    </div>
  );
}

export default function SelectedWork({ projects, others, total }: { projects: Project[]; others: Project[]; total: number }) {
  if (!projects.length) return null;
  const half = Math.ceil(others.length / 2);
  return (
    <ReelStage>
      <div className="reel-title">
        <p>Selected projects</p>
        <h2 id="work-title">
          <span className="reel-l"><span>Now</span></span>{" "}
          <span className="reel-r"><span><em>Live</em></span></span>
        </h2>
        <p>Real brands, real websites</p>
      </div>

      <ul className="reel-strips">
        {projects.map((p, i) => (
          <li key={p.slug} style={{ ["--i" as string]: i, background: p.stage }}>
            <Link href={`/work/${p.slug}`} className="reel-strip group">
              <span className="reel-screen">
                {p.screenshots.mobile[0] ? (
                  <PhoneFrame src={p.screenshots.mobile[0]} video={p.live?.mobile} embed={p.embed ? p.url : null} alt="" className="reel-phone" sizes="(min-width:1024px) 18vw, 36vw" />
                ) : (
                  <BrandPlate name={p.name} accent={p.accent} />
                )}
              </span>
              <h3>{p.name}</h3>
              <span className="reel-go">
                <span><span className="max-md:hidden">View </span><span className="max-md:capitalize">case study</span></span> <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="reel-end">
        {others.length > 0 && (
          <>
            <div aria-hidden className="reel-half reel-top"><Row items={others.slice(0, half)} /></div>
            <div aria-hidden className="reel-half reel-bottom"><Row items={others.slice(half).concat(others.slice(0, half))} reverse /></div>
          </>
        )}
        <Link href="/work" className="reel-more group" aria-label={`See more projects, all ${total}`}>
          <span className="reel-small">That was {projects.length} of {total}</span>
          <span className="reel-word" aria-hidden>
            {MORE.map((w) => (
              <span key={w}>
                {[...w].map((ch, i) => (ch === " " ? <span key={i} className="reel-space" /> : <span key={i} data-letter>{ch}</span>))}
              </span>
            ))}
          </span>
          <span className="reel-small btn btn-primary">
            Open all projects <span aria-hidden>→</span>
          </span>
        </Link>
      </div>
    </ReelStage>
  );
}

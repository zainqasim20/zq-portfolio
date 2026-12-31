import Link from "next/link";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";
import ReelStage from "./ReelStage";

/**
 * Home projects, cut like a travel reel (Zain's reference, 2026-12-28):
 *  1. the title opens from the centre to both sides, while two film strips of real
 *     projects run past above and below it, so the screen never stands still,
 *  2. the projects slide in behind it one by one, a second apart, each from
 *     the other side (bottom, top, bottom, top), live site playing on each
 *     phone, then the title flashes out,
 *  3. on the next scroll one half comes from the top and one from the bottom,
 *     closes over them, and letters shuffle into "See more projects" (→ /work).
 *     Resting the mouse on a site in the moving rows stops the row and pops it up.
 * Timing and scroll live in ReelStage.tsx, looks in globals.css (.reel).
 */
const MORE = ["See more", "projects"];
/** Frames in one loop of a row: enough to cover very wide screens. ReelStage adds the second loop. */
const ROW = 8;

function Row({ items, reverse = false }: { items: Project[]; reverse?: boolean }) {
  return (
    <div className={`reel-row ${reverse ? "reel-row-rev" : ""}`}>
      {Array.from({ length: ROW }, (_, i) => items[i % items.length]).map((p, i) => (
        // mouse only: the button in the middle and the Projects page are the way in for keyboards
        <Link key={i} href={`/work/${p.slug}`} tabIndex={-1} prefetch={false} className="reel-thumb">
          <BrowserFrame src={p.screenshots.desktop[0]} alt="" url={p.url} sizes="(min-width:1024px) 26vw, 60vw" />
          <span className="reel-name">{p.name} →</span>
        </Link>
      ))}
    </div>
  );
}

/** Film strip that runs past the title while it is read (decoration, the projects follow right after). */
function Fly({ items, className }: { items: Project[]; className: string }) {
  return (
    <div className={`reel-fly ${className}`}>
      {Array.from({ length: ROW }, (_, i) => items[i % items.length]).map((p, i) => (
        <div key={i} className="reel-fly-item">
          <BrowserFrame src={p.screenshots.desktop[0]} alt="" url={p.url} sizes="(min-width:1024px) 26vw, 60vw" />
        </div>
      ))}
    </div>
  );
}

export default function SelectedWork({ projects, others, total }: { projects: Project[]; others: Project[]; total: number }) {
  if (!projects.length) return null;
  const half = Math.ceil(others.length / 2);
  return (
    <ReelStage>
      {others.length > 0 && (
        <div aria-hidden className="reel-flys">
          <Fly items={others.slice(0, half)} className="reel-fly-top" />
          <Fly items={others.slice(half).concat(others.slice(0, half))} className="reel-fly-bottom" />
        </div>
      )}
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
                  <PhoneFrame src={p.screenshots.mobile[0]} video={p.live?.mobile} alt="" className="reel-phone" sizes="(min-width:1024px) 18vw, 36vw" />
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

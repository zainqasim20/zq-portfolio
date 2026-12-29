import Link from "next/link";
import { BrowserFrame, PhoneFrame } from "./Devices";

export type TileProject = {
  slug: string;
  name: string;
  type: string;
  region: string | null;
  summary: string;
  stage: string;
  cover: string | null;
  mobile: string | null;
  url: string | null;
  /** Screen recordings of the live site; both play by themselves while on screen. */
  live: string | null;
  liveMobile: string | null;
};

/**
 * One project: a stage in the project's own colour with the real site playing
 * in a browser AND a phone (always both), name underneath.
 * `note` adds a line about the work (service pages).
 */
export default function ProjectTile({ p, note, as: Heading = "h2" }: { p: TileProject; note?: string; as?: "h2" | "h3" }) {
  return (
    <Link href={`/work/${p.slug}`} className="work-tile group" data-cursor="View">
      <div className="work-stage" style={{ background: p.stage }}>
        {p.cover ? (
          <>
            <div className="work-desk">
              <BrowserFrame src={p.cover} video={p.live} alt={`${p.name} website`} url={p.url} sizes="(min-width:1024px) 45vw, 80vw" />
            </div>
            {p.mobile && (
              <div className="work-phone">
                <PhoneFrame src={p.mobile} video={p.liveMobile} alt={`${p.name} on mobile`} sizes="(min-width:1024px) 16vw, 24vw" />
              </div>
            )}
          </>
        ) : (
          <p className="work-words">{p.summary}</p>
        )}
      </div>
      <div className="work-cap mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Heading className="font-[family-name:var(--ff-display)] text-[clamp(1.6rem,2.4vw,2.4rem)] font-semibold leading-none tracking-[-0.02em] transition-colors group-hover:text-lime">{p.name}</Heading>
          <p className="mt-2.5 text-fg-2">{note ?? [p.type, p.region].filter(Boolean).join(" · ")}</p>
        </div>
        <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-lg text-ink transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
    </Link>
  );
}

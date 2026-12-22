import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import VideoReel from "./VideoReel";
import type { Video } from "@/lib/content";

/**
 * Video studio teaser: a row of mixed-shape cards (alternating widescreen and
 * vertical, never the same brand twice in a row) that scrolls sideways.
 */
export default function VideoStrip({ videos }: { videos: Video[] }) {
  const pool = videos.filter((v) => v.preview);
  const wide = pool.filter((v) => v.aspect === "16:9");
  const tall = pool.filter((v) => v.aspect === "9:16");
  const picks: Video[] = [];
  const reel = wide.find((v) => v.id === "showreel");
  if (reel) picks.push(reel);
  let w = 0,
    t = 0;
  while (picks.length < 8 && (w < wide.length || t < tall.length)) {
    const wantTall = picks.length % 2 === 1 && t < tall.length;
    const v = wantTall ? tall[t++] : wide[w++] ?? tall[t++];
    if (!v) break;
    if (picks.some((p) => p.id === v.id) || picks.at(-1)?.brand === v.brand) continue;
    picks.push(v);
  }
  if (!picks.length) return null;

  return (
    <section className="relative z-10 overflow-hidden py-14 md:py-20" aria-labelledby="reel-title">
      <div className="wrap">
        <SectionHead index="03" label="Video studio" lines={[<span key="a" id="reel-title">Fresh from</span>, <span key="b" className="serif">the studio.</span>]} />
        <VideoReel items={picks.map((v) => ({ id: v.id, title: v.title, brand: v.brand, category: v.category, poster: v.poster, preview: v.preview!, aspect: v.aspect }))} />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="t-label text-fg-3">Portfolio showcase videos, made from the live websites in my own video studio.</p>
          <Link href="/motion" className="btn btn-ghost">
            All videos <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

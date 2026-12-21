import Link from "next/link";
import VideoShowcase from "./VideoShowcase";
import SplitLines from "@/components/motion/SplitLines";
import type { Video } from "@/lib/content";

/**
 * Big player + thumbnail row, one video per brand. Hover/tap a thumbnail
 * to play it in the big player.
 */
export default function VideoStrip({ videos }: { videos: Video[] }) {
  const pool = videos.filter((v) => v.preview && v.aspect === "16:9");
  const reel = pool.find((v) => v.id === "showreel");
  const picks: Video[] = reel ? [reel] : [];
  const used = new Set(picks.map((v) => v.brand));
  for (const v of pool) {
    if (picks.length === 4) break;
    if (used.has(v.brand)) continue;
    used.add(v.brand);
    picks.push(v);
  }
  if (!picks.length) return null;

  return (
    <section className="relative z-10 py-16 md:py-24" aria-labelledby="reel-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-label mb-4 flex items-center gap-3 text-fg-3" data-reveal>
              <span className="text-lime">03</span>
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
              Now playing
            </p>
            <SplitLines as="h2" lines={[<span key="a" id="reel-title">Fresh from</span>, <span key="b" className="serif">the video studio.</span>]} className="t-h1" />
          </div>
          <Link href="/motion" className="btn btn-ghost" data-reveal>
            All videos <span aria-hidden>→</span>
          </Link>
        </div>

        <VideoShowcase items={picks.map((v) => ({ id: v.id, title: v.title, brand: v.brand, category: v.category, poster: v.poster, preview: v.preview! }))} />
        <p className="t-label mt-5 text-center text-fg-3">Portfolio showcase videos made from the live websites in my own video studio.</p>
      </div>
    </section>
  );
}

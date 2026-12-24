import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import VideoPlayerList from "./VideoPlayerList";
import type { Video } from "@/lib/content";

// Widescreen showcases with the clearest poster frames go first.
const PREFER = ["the-florist", "perfect-food-industries", "now-mobile", "taskerz", "gozowo", "apex-skyline", "safe-driver-uae", "momentum-logistics"];

/**
 * Video studio teaser: a compact bento grid of widescreen showcase videos,
 * one big screen playing each clip in full, with a playlist beside it.
 */
export default function VideoStrip({ videos }: { videos: Video[] }) {
  const wide = videos.filter((v) => v.preview && v.aspect === "16:9" && v.id !== "ai-workflow-16x9");
  const rank = (v: Video) => {
    const i = PREFER.findIndex((s) => v.id.startsWith(s));
    return i < 0 ? 99 : i;
  };
  const picks: Video[] = [];
  for (const v of [...wide].sort((a, b) => rank(a) - rank(b))) {
    if (picks.length >= 5) break;
    if (!picks.some((p) => p.brand === v.brand)) picks.push(v);
  }
  if (!picks.length) return null;

  return (
    <section className="relative z-10 py-14 md:py-20" aria-labelledby="reel-title">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Video studio"
          lines={[<span key="a" id="reel-title">Showreels from</span>, <span key="b" className="serif">my video studio.</span>]}
          aside={
            <Link href="/motion" className="btn btn-ghost">
              All videos <span aria-hidden>→</span>
            </Link>
          }
        />
        <VideoPlayerList items={picks.map((v) => ({ id: v.id, brand: v.brand, category: v.category, poster: v.poster, preview: v.preview! }))} />
        <p className="t-label mt-5 text-fg-3">Portfolio showcase videos, made from the live websites in my own video studio.</p>
      </div>
    </section>
  );
}

import Link from "next/link";
import AutoVideo from "@/components/media/AutoVideo";
import SplitLines from "@/components/motion/SplitLines";
import type { Video } from "@/lib/content";

/**
 * Live collage of the newest videos: one landscape, two vertical. Previews are
 * 6-second muted clips (a few hundred KB each), loaded only when visible.
 */
export default function VideoStrip({ videos }: { videos: Video[] }) {
  const land = videos.filter((v) => v.aspect === "16:9" && v.preview);
  const vert = videos.filter((v) => v.aspect === "9:16" && v.preview);
  const main = videos.find((v) => v.id === "showreel") ?? land[0];
  if (!main) return null;
  // Three different brands: never two videos of the same project side by side.
  const used = new Set([main.brand]);
  const sides: Video[] = [];
  for (const v of [...vert, ...land]) {
    if (sides.length === 2) break;
    if (v === main || used.has(v.brand)) continue;
    used.add(v.brand);
    sides.push(v);
  }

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

        <div className="mt-10 grid gap-4 md:grid-cols-12">
          <Link href={`/motion?v=${main.id}`} className="group relative overflow-hidden rounded-[22px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:scale-[1.015] md:col-span-8" data-cursor="Play">
            <div className="clip-reveal relative aspect-video bg-surface">
              <AutoVideo src={main.preview!} poster={main.poster} label={main.title} className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 to-transparent p-6">
              <div>
                <p className="t-label text-white/70">{main.category}</p>
                <p className="mt-1 font-[family-name:var(--ff-display)] text-2xl font-semibold tracking-[-0.02em] text-white">{main.brand}</p>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110" aria-hidden>
                ▶
              </span>
            </div>
          </Link>
          <div className="grid grid-cols-2 gap-4 md:col-span-4">
            {sides.map((v) => (
              <Link key={v.id} href={`/motion?v=${v.id}`} className="group relative overflow-hidden rounded-[22px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:scale-[1.04]" data-cursor="Play">
                <div className="clip-reveal relative h-full min-h-[280px] bg-surface" style={{ ["--d" as string]: 120 }}>
                  <AutoVideo src={v.preview!} poster={v.poster} label={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1]" />
                </div>
                <p className="absolute bottom-4 left-4 right-4 font-[family-name:var(--ff-display)] text-lg font-semibold text-white drop-shadow">{v.brand}</p>
              </Link>
            ))}
          </div>
        </div>
        <p className="t-label mt-4 text-fg-3">Portfolio showcase videos made from the live websites in my own video studio.</p>
      </div>
    </section>
  );
}

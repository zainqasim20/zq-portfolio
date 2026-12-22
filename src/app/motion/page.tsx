import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import VideoGallery from "@/components/media/VideoGallery";
import MotionHero from "@/components/motionpage/MotionHero";
import Marquees from "@/components/motionpage/Marquees";
import ReelExpand from "@/components/motionpage/ReelExpand";
import SectionHead from "@/components/SectionHead";
import { getCapabilities, getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Motion",
  description: "Motion graphics, 2D and 3D animation, kinetic typography, website walkthroughs and short-form video by Zain Qasim.",
  alternates: { canonical: "/motion" },
};

/**
 * A page that never sits still: floating shapes, kinetic type, a showreel that
 * grows as you scroll, opposite-direction marquees, and a gallery whose tiles
 * fly in from alternating sides.
 */
export default function MotionPage() {
  const videos = getVideos();
  const reel = videos.find((v) => v.id === "showreel") ?? videos.find((v) => v.aspect === "16:9");
  const cats = Array.from(new Set(videos.map((v) => v.category)));
  const tools = getCapabilities().tools.flatMap((g) => g.items);

  return (
    <div className="page-enter overflow-hidden">
      <MotionHero />
      {reel && <ReelExpand v={reel} />}
      <Marquees a={["Motion graphics", "Kinetic type", "UI walkthroughs", "3D animation"]} b={cats.length ? cats : ["Short-form video", "Explainers"]} />

      <section className="wrap pb-14 md:pb-20" id="showreel">
        <SectionHead index="01" label={`${videos.length} videos`} lines={["Every video,", <span key="b" className="serif">all moving.</span>]} aside={<p className="max-w-[40ch]">Hover a tile to preview it, click to play with sound. Showcase videos are made in my own video studio from the live websites.</p>} />
        <div className="mt-8 md:mt-12">
          <Suspense>
            <VideoGallery videos={videos} />
          </Suspense>
        </div>
      </section>

      <section className="border-y border-line bg-bg-2 py-8" aria-label="Tools I animate with">
        <div className="flex overflow-hidden whitespace-nowrap" aria-hidden style={{ ["--marquee-speed" as string]: "50s" }}>
          <div className="marquee flex shrink-0 items-center">
            {[...tools, ...tools].map((t, i) => (
              <span key={i} className="flex items-center gap-6 px-6 font-[family-name:var(--ff-display)] text-2xl font-semibold text-fg-2 md:text-3xl">
                {t}
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap relative py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-[16ch] font-[family-name:var(--ff-display)] text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[0.92]" data-reveal>
          Let&apos;s make your brand <span className="serif">move.</span>
        </h2>
        <div className="mt-8 flex justify-center gap-3" data-reveal style={{ ["--d" as string]: 150 }}>
          <Link href="/contact" className="btn btn-primary">
            Start a video project <span aria-hidden>→</span>
          </Link>
          <Link href="/work" className="btn btn-ghost">
            See websites
          </Link>
        </div>
      </section>
    </div>
  );
}

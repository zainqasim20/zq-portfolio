import type { Metadata } from "next";
import { Suspense } from "react";
import VideoTabs from "@/components/media/VideoTabs";
import AILab from "@/components/ai/AILab";
import MotionHero from "@/components/motionpage/MotionHero";
import Marquees from "@/components/motionpage/Marquees";
import SectionHead from "@/components/SectionHead";
import { getCapabilities, getMotionTabs, getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Motion Graphics Videos & AI Lab",
  description: "Motion graphics, 2D and 3D animation, explainers and short-form video by Zain Qasim, and the AI Lab: how his Claude and ChatGPT agents work together.",
  alternates: { canonical: "/motion" },
};

/** Hero, AI Lab, then every video sorted into tabs by kind. Videos only, no website walkthroughs. */
export default function MotionPage() {
  const videos = getVideos();
  const tabs = getMotionTabs();
  const tools = getCapabilities().tools.flatMap((g) => g.items);

  return (
    <div className="page-enter overflow-clip">
      <MotionHero />

      <AILab />

      <section className="wrap scroll-mt-[var(--header-h)] border-t border-line py-10 md:py-20" id="videos">
        <SectionHead index="02" label="Videos" lines={["Pick a style,", <span key="b" className="serif">press play.</span>]} aside={<p className="max-w-[40ch]">They play here without sound. Click one to watch it properly.</p>} />
        <div className="mt-8 md:mt-12">
          <Suspense>
            <VideoTabs tabs={tabs} videos={videos} />
          </Suspense>
        </div>
      </section>

      <Marquees a={tabs.map((t) => t.label)} b={["Kinetic Typography", "Logo Animation", "Product Videos", "Reels & Shorts"]} />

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
    </div>
  );
}

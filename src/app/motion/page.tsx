import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import VideoGallery from "@/components/media/VideoGallery";
import { getProjects, getVideos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Motion",
  description: "Motion graphics, 2D and 3D animation, kinetic typography, website walkthroughs and short-form video by Zain Qasim.",
  alternates: { canonical: "/motion" },
};

export default function MotionPage() {
  const videos = getVideos();
  const motionProjects = getProjects().filter((p) => p.categories.some((c) => ["Motion Graphics", "3D Animation", "Video Editing"].includes(c)));

  return (
    <div className="page-enter">
      <PageHero
        label="Motion & video"
        lines={["Motion that", <span key="b" className="serif grad-text">explains something.</span>]}
        intro="Video ads, explainers, kinetic typography and UI walkthroughs. 9:16 for social, 16:9 for the web, mastered to -14 LUFS."
      />

      <section className="wrap pb-[16vh]" id="showreel">
        {videos.length > 0 ? (
          <Suspense>
            <VideoGallery videos={videos} />
          </Suspense>
        ) : (
          <div className="grid-12 gap-y-10 border-t border-line pt-12">
            <div className="col-span-12 md:col-span-5">
              <p className="t-h3">The video library is being prepared.</p>
              <p className="mt-4 text-fg-2">
                Finished client videos and new portfolio showcase videos are added here as they&apos;re ready. In the meantime, these projects include motion work:
              </p>
            </div>
            <ul className="col-span-12 border-t border-line md:col-span-6 md:col-start-7 md:border-t-0">
              {motionProjects.map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link href={`/work/${p.slug}`} className="group flex items-baseline justify-between gap-4 py-5">
                    <span className="text-lg font-medium group-hover:text-blue-hi">{p.name}</span>
                    <span className="text-right text-sm text-fg-2">{p.services.slice(0, 2).join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

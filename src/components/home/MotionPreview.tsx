import Link from "next/link";
import SplitLines from "@/components/motion/SplitLines";
import VideoTile from "@/components/media/VideoTile";
import type { Video } from "@/lib/content";

const WORK = [
  { brand: "Taskerz", what: "3D concept animations and 2D video ads" },
  { brand: "Safer Driver", what: "3D and 2D ads with route-map animation" },
  { brand: "Safe Driver UAE", what: "Short animated booking ads" },
  { brand: "Hadir 247", what: "Talking-head explainers and a 3D brand campaign" },
  { brand: "Danyal Editx", what: "Service-explainer series with kinetic type" },
];

export default function MotionPreview({ videos }: { videos: Video[] }) {
  return (
    <section data-scene="4" data-scene-side="1" className="relative py-[16vh]" aria-labelledby="motion-title">
      <div className="wrap grid-12">
        <div className="col-span-12 md:col-span-7 lg:col-span-6">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-coral">06</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Motion &amp; video
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="motion-title">Motion that</span>, <span key="b" className="serif grad-text">explains something.</span>]} className="t-h1" />
          <p className="t-lead mt-8 max-w-[44ch] text-fg-2" data-reveal>
            40+ short-form videos for client brands: 2D and 3D animation, kinetic typography, UI walkthroughs and talking-head edits, mastered to -14 LUFS for social.
          </p>
          <ul className="mt-10 border-t border-line">
            {WORK.map((w, i) => (
              <li key={w.brand} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4" data-reveal style={{ ["--d" as string]: i * 70 }}>
                <span className="text-lg font-medium">{w.brand}</span>
                <span className="text-sm text-fg-2">{w.what}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12" data-reveal>
            <Link href="/motion" className="btn btn-ghost">
              Open the motion gallery <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
      {videos.length > 0 && (
        <div className="wrap mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {videos.slice(0, 4).map((v) => (
            <VideoTile key={v.id} v={v} href={`/motion?v=${v.id}`} />
          ))}
        </div>
      )}
    </section>
  );
}

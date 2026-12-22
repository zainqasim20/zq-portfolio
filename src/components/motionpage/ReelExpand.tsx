import Link from "next/link";
import AutoVideo from "@/components/media/AutoVideo";
import type { Video } from "@/lib/content";

/** Showreel card that grows from an inset rounded card to full width as you scroll (CSS scroll-driven, static fallback). */
export default function ReelExpand({ v }: { v: Video }) {
  return (
    <section id="reel" className="relative py-6 md:py-10" aria-label="Showreel">
      <div className="reel-wrap mx-auto w-full px-[var(--gutter)]">
        <Link href={`/motion?v=${v.id}`} scroll={false} className="reel-card group relative block overflow-hidden rounded-[32px] border border-line bg-surface" data-cursor="Play">
          <div className="relative aspect-video">
            <AutoVideo src={v.preview ?? v.src} poster={v.poster} label={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black md:left-8 md:top-8">
              {v.id === "showreel" ? "Showreel" : "Featured"}
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-10">
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">{v.category}</span>
                <span className="mt-1 block font-[family-name:var(--ff-display)] text-2xl font-semibold text-white md:text-5xl">{v.title}</span>
              </span>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent text-xl text-ink transition-transform duration-500 group-hover:scale-110 md:h-24 md:w-24 md:text-3xl" aria-hidden>
                ▶
              </span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

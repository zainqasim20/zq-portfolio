"use client";

import Link from "next/link";
import { useRef } from "react";
import AutoVideo from "@/components/media/AutoVideo";

type V = { id: string; title: string; brand: string; category: string; poster: string; preview: string; aspect: string };

/** One row of mixed 16:9 and 9:16 video cards; drag/swipe or use the arrows. */
export default function VideoReel({ items }: { items: V[] }) {
  const row = useRef<HTMLUListElement>(null);
  const go = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="relative mt-8 md:mt-12">
      <div className="absolute -top-[4.5rem] right-0 hidden gap-2 md:flex">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d)}
            aria-label={d < 0 ? "Previous videos" : "Next videos"}
            className="grid h-12 w-12 place-items-center rounded-full border border-line-strong text-lg transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
      <ul ref={row} className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2">
        {items.map((v, i) => {
          const tall = v.aspect === "9:16";
          return (
            <li key={v.id} className={`shrink-0 snap-start ${tall ? "w-[min(62vw,250px)] md:w-[260px]" : "w-[min(86vw,640px)] md:w-[740px]"}`} data-reveal style={{ ["--d" as string]: Math.min(i, 5) * 70 }}>
              <Link href={`/motion?v=${v.id}`} className="group relative block overflow-hidden rounded-[24px] border border-line bg-surface" data-cursor="Play">
                <div className={`relative ${tall ? "aspect-[9/16]" : "aspect-video"} md:h-[440px] md:aspect-auto`}>
                  <AutoVideo src={v.preview} poster={v.poster} label={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">Showcase</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">{v.category}</span>
                      <span className="mt-1 block truncate font-[family-name:var(--ff-display)] text-xl font-semibold text-white md:text-2xl">{v.brand}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:scale-110" aria-hidden>
                      ▶
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

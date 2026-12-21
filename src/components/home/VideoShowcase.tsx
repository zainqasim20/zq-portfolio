"use client";

import Link from "next/link";
import { useState } from "react";
import AutoVideo from "@/components/media/AutoVideo";

type V = { id: string; title: string; brand: string; category: string; poster: string; preview: string };

/** One big player + thumbnails. Hover (desktop) or tap (phone) a thumbnail to play it in the big player. */
export default function VideoShowcase({ items }: { items: V[] }) {
  const [cur, setCur] = useState(0);
  const v = items[cur];
  return (
    <div className="relative mt-10 grid gap-4 lg:grid-cols-[1fr_320px] lg:gap-5">
      <Link href={`/motion?v=${v.id}`} className="group relative block overflow-hidden rounded-[26px] border border-line bg-surface" data-cursor="Play" aria-label={`Play ${v.title}`}>
        <div className="relative aspect-video">
          {items.map((it, i) => (
            <div key={it.id} className={`absolute inset-0 transition-opacity duration-700 ${i === cur ? "opacity-100" : "opacity-0"}`}>
              {i === cur && <AutoVideo src={it.preview} poster={it.poster} label={it.title} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
            <div key={v.id} className="animate-[rise_.6s_var(--ease-out)_both]">
              <p className="t-label text-white/70">{v.category}</p>
              <p className="mt-1 font-[family-name:var(--ff-display)] text-xl font-semibold tracking-[-0.02em] text-white md:text-3xl">{v.brand}</p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16" aria-hidden>
              ▶
            </span>
          </div>
        </div>
      </Link>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[320px] lg:grid-cols-1 lg:grid-rows-4 lg:gap-3" role="tablist" aria-label="Choose a video">
        {items.map((it, i) => (
          <li key={it.id} className="lg:min-h-0">
            <button
              type="button"
              role="tab"
              aria-selected={i === cur}
              onMouseEnter={() => setCur(i)}
              onFocus={() => setCur(i)}
              onClick={() => setCur(i)}
              className={`group/t relative block h-full w-full overflow-hidden rounded-[16px] border text-left transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${i === cur ? "border-lime" : "border-line"}`}
            >
              <span className="relative block aspect-video lg:aspect-auto lg:h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/t:scale-110" />
                <span className={`absolute inset-0 transition-colors duration-500 ${i === cur ? "bg-black/10" : "bg-black/45 group-hover/t:bg-black/20"}`} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 pt-8">
                  <span className="block truncate font-[family-name:var(--ff-display)] text-sm font-semibold text-white">{it.brand}</span>
                </span>
                {i === cur && <span className="absolute left-3 top-3 rounded-full bg-lime px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">Playing</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

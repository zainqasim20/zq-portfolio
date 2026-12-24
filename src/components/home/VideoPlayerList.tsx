"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type V = { id: string; brand: string; category: string; poster: string; preview: string };

/**
 * One big screen playing a showcase video in full, with a playlist beside it
 * (below on phones). The playlist advances by itself when a clip ends; the
 * visitor can pick any clip.
 */
export default function VideoPlayerList({ items }: { items: V[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const v = items[active];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px 0px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setProgress(0);
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }
    if (el.dataset.src !== v.preview) {
      el.src = v.preview;
      el.dataset.src = v.preview;
    }
    el.play().catch(() => {});
  }, [v.preview, visible]);

  return (
    <div ref={box} className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-[1fr_340px] lg:gap-5">
      {/* the screen */}
      <Link href={`/motion?v=${v.id}`} className="group relative block overflow-hidden rounded-[28px] border border-line bg-black" aria-label={`Watch the ${v.brand} video`}>
        <div className="relative aspect-video">
          <Image key={v.poster} src={v.poster} alt="" fill quality={90} sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
          <video
            ref={ref}
            muted
            playsInline
            preload="none"
            aria-hidden
            onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
            onEnded={() => setActive((a) => (a + 1) % items.length)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.6s_ease-in-out_infinite]" /> Now playing · {v.brand}
        </span>
        <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-ink transition-transform duration-300 group-hover:scale-105">
          Watch full video <span aria-hidden>↗</span>
        </span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <span className="block h-full bg-accent transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
        </span>
      </Link>

      {/* playlist */}
      <ol className="no-scrollbar -mx-[var(--gutter)] flex gap-3 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.id} className="w-[220px] shrink-0 lg:w-auto">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={on}
                className={`flex w-full items-center gap-3 rounded-[18px] border p-2 pr-4 text-left transition-colors duration-300 ${on ? "border-lime/60 bg-surface-2" : "border-line bg-surface hover:border-line-strong"}`}
              >
                <span className="relative aspect-video w-[96px] shrink-0 overflow-hidden rounded-[12px] bg-black">
                  <Image src={it.poster} alt="" fill sizes="96px" className="object-cover" />
                  {on && <span className="absolute inset-0 grid place-items-center bg-black/40 text-xs text-accent">▶</span>}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-[family-name:var(--ff-display)] font-semibold">{it.brand}</span>
                  <span className="block truncate text-xs text-fg-3">{it.category}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

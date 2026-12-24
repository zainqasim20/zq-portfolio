"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type V = { id: string; brand: string; category: string; poster: string; preview: string };

/**
 * Video card for the homepage studio grid: shows the clean poster frame, and
 * plays the clip only while hovered (so dark intro frames never show at rest).
 */
export default function VideoTile({ v, big = false }: { v: V; big?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const start = () => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    if (!el.src) el.src = v.preview;
    el.play().catch(() => {});
  };
  const stop = () => {
    ref.current?.pause();
    setOn(false);
  };

  return (
    <Link
      href={`/motion?v=${v.id}`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      className="group flex h-full flex-col"
    >
      <div className={`relative overflow-hidden rounded-[22px] border border-line bg-[#0b0b0b] ${big ? "aspect-video md:aspect-auto md:flex-1" : "aspect-video"}`}>
        {/* zoom into the website screen inside the showcase frame */}
        <Image src={v.poster} alt="" fill quality={88} sizes={big ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="origin-[90%_38%] scale-[1.6] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.66]" />
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          onPlaying={() => setOn(true)}
          className={`absolute inset-0 h-full w-full origin-[90%_38%] scale-[1.6] object-cover transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">Showcase</span>
        <span className={`absolute bottom-3 right-3 grid place-items-center rounded-full bg-accent text-ink shadow-lg transition-transform duration-300 group-hover:scale-110 ${big ? "h-12 w-12" : "h-9 w-9 text-sm"}`} aria-hidden>
          ▶
        </span>
      </div>
      <span className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className={`truncate font-[family-name:var(--ff-display)] font-semibold ${big ? "text-xl md:text-2xl" : "text-base"}`}>{v.brand}</span>
        <span className="hidden shrink-0 text-xs text-fg-3 sm:inline">{v.category}</span>
      </span>
    </Link>
  );
}

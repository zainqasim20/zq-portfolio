"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Video } from "@/lib/content";

const RATIO: Record<Video["aspect"], string> = { "16:9": "16/9", "9:16": "9/16", "1:1": "1/1", "4:5": "4/5" };

/**
 * Poster + muted hover preview (fine pointers only). The preview file is only
 * requested on first hover; nothing heavy loads with the page.
 */
export default function VideoTile({ v, onOpen, href }: { v: Omit<Video, "tabs">; onOpen?: () => void; href?: string }) {
  const vid = useRef<HTMLVideoElement>(null);

  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !v.preview) return;
    const el = vid.current!;
    if (!el.src) el.src = v.preview;
    el.play().catch(() => {});
  };
  const leave = () => {
    const el = vid.current;
    if (el && el.src) {
      el.pause();
      el.currentTime = 0;
    }
  };

  const inner = (
    <>
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-surface" style={{ aspectRatio: RATIO[v.aspect] }}>
        <Image quality={90} src={v.poster} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
        {v.preview && <video ref={vid} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
        <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-full bg-accent text-xs text-ink transition-transform duration-300 group-hover:scale-110" aria-hidden>
          ▶
        </span>
        {v.kind === "portfolio-showcase" && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">Showcase</span>
        )}
      </div>
      <p className="mt-3 font-[family-name:var(--ff-display)] text-base font-semibold leading-tight">{v.title}</p>
      <p className="t-label mt-1 text-fg-3">
        {v.brand} · {v.category}
      </p>
    </>
  );

  const common = {
    className: "group block text-left",
    "data-cursor": "Play",
    onPointerEnter: enter,
    onPointerLeave: leave,
  };
  if (href) return <Link href={href} {...common}>{inner}</Link>;
  return (
    <button type="button" onClick={onOpen} aria-label={`Play ${v.title}`} {...common}>
      {inner}
    </button>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { addClip } from "@/lib/player";

/**
 * Muted looping clip over its own light picture. lib/player.ts decides when it
 * loads and plays; reduced-motion and data-saver visitors only get the picture.
 */
export default function AutoVideo({ src, poster, className = "", label, sizes }: { src: string; poster: string; className?: string; label: string; sizes?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return addClip(box.current!, ref.current!, src);
  }, [src]);
  // object-position is inherited, so `object-top` on className reaches both layers
  return (
    <div ref={box} className={className}>
      {poster && <Image quality={90} src={poster} alt={label} fill sizes={sizes} className="object-cover [object-position:inherit]" />}
      <video ref={ref} hidden muted loop playsInline preload="none" aria-hidden tabIndex={-1} onPlaying={(e) => (e.currentTarget.dataset.on = "")} className="absolute inset-0 h-full w-full object-cover opacity-0 data-on:opacity-100" />
    </div>
  );
}

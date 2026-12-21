"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Hero 3D logo: the Blender render (clean geometry, real depth, studio light)
 * with a 3D tilt that follows the mouse and a slow float. Same image on
 * phones (float only), so everyone sees the full-quality logo.
 */
export default function HeroLogo({ className = "" }: { className?: string }) {
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tilt.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `perspective(1200px) rotateY(${cx * 14}deg) rotateX(${-cy * 10}deg) translate3d(${cx * 10}px, ${cy * 8}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className={`relative aspect-[1509/771] ${className}`} aria-hidden>
      {/* soft lime floor glow for depth */}
      <div className="pointer-events-none absolute inset-x-[12%] bottom-[-6%] h-[22%] rounded-[50%] bg-lime/25 blur-[50px]" />
      <div className="logo-float absolute inset-0">
        <div ref={tilt} className="absolute inset-0 will-change-transform [transform-style:preserve-3d]">
          <Image quality={95} src="/brand/zq-hero-3d.png" alt="" fill priority sizes="(min-width: 900px) 50vw, 92vw" className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]" />
        </div>
      </div>
    </div>
  );
}

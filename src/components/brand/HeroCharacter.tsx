"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * The hero figure: Zain's 3D cartoon character (a dark-mode and a light-mode
 * outfit, swapped by CSS with the theme), standing in front of the giant name.
 * Tilts toward the mouse with a soft lerp; floats gently. Falls back to the
 * 3D ZQ logo render until the character images exist.
 */
export default function HeroCharacter({ dark, light, className = "" }: { dark: string | null; light: string | null; className?: string }) {
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tilt.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `perspective(1000px) rotateY(${cx * 7}deg) rotateX(${-cy * 5}deg) translate3d(${cx * 14}px, ${cy * 8}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
    };
  }, []);

  const hasChar = !!dark;
  return (
    <div className={`relative ${className}`} aria-hidden>
      <div className="pointer-events-none absolute inset-x-[15%] bottom-[2%] h-[16%] rounded-[50%] bg-[var(--glow)] blur-[40px]" />
      <div className="logo-float absolute inset-0">
        <div ref={tilt} className="absolute inset-0 will-change-transform">
          {hasChar ? (
            <>
              <Image quality={92} src={dark!} alt="" fill priority sizes="(min-width:900px) 40vw, 80vw" className="theme-dark-only object-contain object-bottom drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]" />
              <Image quality={92} src={light ?? dark!} alt="" fill priority sizes="(min-width:900px) 40vw, 80vw" className="theme-light-only object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,0.2)]" />
            </>
          ) : (
            <Image quality={95} src="/brand/zq-hero-3d.png" alt="" fill priority sizes="(min-width:900px) 44vw, 90vw" className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.45)]" />
          )}
        </div>
      </div>
    </div>
  );
}

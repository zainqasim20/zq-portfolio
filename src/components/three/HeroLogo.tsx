"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

const Logo3D = dynamic(() => import("./Logo3D"), { ssr: false });

/**
 * Hero 3D logo. Everyone first sees the Blender render (instant, sharp);
 * capable desktops then swap in the live WebGL logo that follows the mouse.
 */
export default function HeroLogo({ className = "" }: { className?: string }) {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const capable =
      window.innerWidth >= 900 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      (nav.deviceMemory ?? 8) >= 4 &&
      (navigator.hardwareConcurrency ?? 8) >= 4;
    if (!capable) return;
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      setLoad(true);
    };
    const id = window.setTimeout(start, 2500);
    window.addEventListener("pointermove", start, { once: true, passive: true });
    window.addEventListener("wheel", start, { once: true, passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("pointermove", start);
      window.removeEventListener("wheel", start);
    };
  }, []);

  return (
    <div className={`relative aspect-[18/11] ${className}`} aria-hidden>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <div className="logo-float absolute inset-0">
          <Image quality={90} src="/brand/zq-3d-hero.png" alt="" fill priority sizes="(min-width: 900px) 46vw, 92vw" className="object-contain" />
        </div>
      </div>
      {load && (
        <div className={`absolute inset-[-12%] transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Logo3D onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}

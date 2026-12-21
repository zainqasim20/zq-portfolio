import Image from "next/image";
import type { CSSProperties } from "react";

/** Browser-window frame around a desktop screenshot. */
export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  className = "",
  style,
}: {
  src: string;
  alt: string;
  url?: string | null;
  priority?: boolean;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const host = url ? new URL(url).hostname.replace(/^www\./, "") : "";
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-white/10 bg-[#0f0f0f] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}
      style={style}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.06] bg-[#181818] px-3">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        {host && (
          <span className="mx-auto truncate rounded bg-white/[0.05] px-3 py-0.5 text-[10px] text-white/45">{host}</span>
        )}
      </div>
      <div className="relative aspect-[16/10]">
        <Image quality={90} src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Phone frame around a mobile screenshot. */
export function PhoneFrame({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 18vw, 40vw",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`relative rounded-[2.1rem] border border-white/12 bg-[#0b0b0b] p-[6px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ${className}`}
      style={style}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.75rem]">
        <Image quality={90} src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span className="absolute left-1/2 top-2 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
      </div>
    </div>
  );
}

/** Typographic stand-in used until a project has real visuals. */
export function BrandPlate({ name, accent, label }: { name: string; accent: string; label?: string }) {
  return (
    <div
      className="relative flex aspect-[16/10] w-full items-end overflow-hidden rounded-[10px] border border-white/10 p-6"
      style={{ background: `radial-gradient(120% 90% at 85% 10%, ${accent}55, transparent 60%), #111111` }}
    >
      <span className="t-h1 relative z-10 text-fg">{name}</span>
      {label && <span className="t-label absolute right-5 top-5 text-fg-2">{label}</span>}
    </div>
  );
}

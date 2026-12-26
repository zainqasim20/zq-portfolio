import Image from "next/image";
import type { CSSProperties } from "react";
import AutoVideo from "@/components/media/AutoVideo";
import LiveSite from "./LiveSite";

/*
 * Realistic device mockups. Pass `video` (a screen recording of the live site)
 * and the frame plays the real website with all its animations, or `embed` (a
 * url) to load the real website itself, always up to date; otherwise it
 * shows the screenshot. Sizes use container units (cqw) so the chrome scales.
 */

/** Safari-style browser window. */
export function BrowserFrame({
  src,
  video,
  embed,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  className = "",
  style,
}: {
  src: string;
  /** Screen recording of the live site (plays muted, loops while visible). */
  video?: string | null;
  /** Load this address live in the screen (site must allow framing). */
  embed?: string | null;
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
      className={`@container overflow-hidden rounded-[12px] bg-[#1c1c1e] shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_40px_80px_-30px_rgba(0,0,0,0.9)] ${className}`}
      style={style}
    >
      <div className="flex items-center gap-[0.7cqw] border-b border-black/60 bg-[#2a2a2c] px-[1.4cqw]" style={{ height: "clamp(16px, 3.6cqw, 40px)" }}>
        <span className="aspect-square w-[1cqw] min-w-[5px] rounded-full bg-[#ff5f57]" />
        <span className="aspect-square w-[1cqw] min-w-[5px] rounded-full bg-[#febc2e]" />
        <span className="aspect-square w-[1cqw] min-w-[5px] rounded-full bg-[#28c840]" />
        {host && (
          <span
            className="mx-auto flex w-[42%] min-w-0 items-center justify-center gap-[0.5cqw] rounded-[0.6cqw] bg-[#3a3a3c] text-white/70"
            style={{ fontSize: "clamp(6px, 1.15cqw, 13px)", paddingBlock: "0.35cqw" }}
          >
            <svg viewBox="0 0 10 12" className="w-[0.9cqw] min-w-[6px] shrink-0 fill-white/60" aria-hidden>
              <path d="M2 5V3.5a3 3 0 0 1 6 0V5h.5A1.5 1.5 0 0 1 10 6.5v4A1.5 1.5 0 0 1 8.5 12h-7A1.5 1.5 0 0 1 0 10.5v-4A1.5 1.5 0 0 1 1.5 5H2Zm1.5 0h3V3.5a1.5 1.5 0 0 0-3 0V5Z" />
            </svg>
            <span className="truncate">{host}</span>
          </span>
        )}
        <span className="w-[4cqw]" />
      </div>
      <div className="relative aspect-[16/10] bg-white">
        {embed ? (
          <LiveSite url={embed} width={1440} poster={src} alt={alt} sizes={sizes} />
        ) : video ? (
          <AutoVideo src={video} poster={src} label={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
        ) : (
          <Image quality={90} src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        )}
      </div>
    </div>
  );
}

/** iPhone-style phone: status bar with Dynamic Island ABOVE the page, so nothing on the site is covered. */
export function PhoneFrame({
  src,
  video,
  embed,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 18vw, 40vw",
  style,
}: {
  src: string;
  video?: string | null;
  /** Load this address live in the screen (site must allow framing). */
  embed?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`@container relative ${className}`} style={style}>
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[1.6cqw] top-[18%] h-[6%] w-[1.6cqw] rounded-l-sm bg-[#3a3a3c]" />
      <span aria-hidden className="absolute -left-[1.6cqw] top-[27%] h-[10%] w-[1.6cqw] rounded-l-sm bg-[#3a3a3c]" />
      <span aria-hidden className="absolute -right-[1.6cqw] top-[24%] h-[14%] w-[1.6cqw] rounded-r-sm bg-[#3a3a3c]" />
      <div
        className="relative overflow-hidden bg-[#0a0a0a] shadow-[0_0_0_1.2cqw_#2c2c2e,0_0_0_1.6cqw_#4a4a4c,0_50px_90px_-30px_rgba(0,0,0,0.95)]"
        style={{ borderRadius: "15cqw", padding: "2.6cqw" }}
      >
        <div className="relative flex aspect-[390/844] flex-col overflow-hidden bg-white" style={{ borderRadius: "12.5cqw" }}>
          {/* status bar */}
          <div className="relative flex shrink-0 items-center justify-between bg-white px-[8cqw] text-black" style={{ height: "12.5cqw", fontSize: "4.1cqw" }}>
            <span className="font-semibold tracking-tight">9:41</span>
            <span className="absolute left-1/2 top-[2.6cqw] h-[8.4cqw] w-[30%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
            <span className="flex items-center gap-[1.4cqw]" aria-hidden>
              <svg viewBox="0 0 18 12" className="w-[5cqw]"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 26 12" className="w-[6.6cqw]"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="2" /><rect x="23.5" y="4" width="2" height="4" rx="1" opacity=".4" /></svg>
            </span>
          </div>
          <div className="relative min-h-0 flex-1">
            {embed ? (
              <LiveSite url={embed} width={390} poster={src} alt={alt} sizes={sizes} />
            ) : video ? (
              <AutoVideo src={video} poster={src} label={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
            ) : (
              <Image quality={90} src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
            )}
          </div>
          {/* home indicator */}
          <span className="pointer-events-none absolute bottom-[2.2cqw] left-1/2 h-[1.3cqw] w-[34%] -translate-x-1/2 rounded-full bg-black/80" aria-hidden />
        </div>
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

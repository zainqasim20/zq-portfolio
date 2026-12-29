import AutoVideo from "./AutoVideo";
import type { Video } from "@/lib/content";

export const RATIO: Record<Video["aspect"], number> = { "16:9": 16 / 9, "9:16": 9 / 16, "1:1": 1, "4:5": 4 / 5 };

/**
 * One video in the wall on the Motion page (.video-wall in globals.css): plays
 * silently by itself, click for sound. The name stays under the picture: the
 * videos are full of words themselves.
 */
export default function WallTile({ v, onOpen }: { v: Video; onOpen: () => void }) {
  const wide = RATIO[v.aspect] > 1;
  return (
    <button type="button" onClick={onOpen} aria-label={`Play ${v.title}`} className={`wall-tile group ${wide ? "is-wide" : ""}`} style={{ ["--r" as string]: RATIO[v.aspect] }}>
      <span className="wall-screen">
        <AutoVideo src={v.preview ?? v.src} poster={v.poster} label="" sizes={wide ? "(min-width:768px) 62vw, 100vw" : "(min-width:768px) 24vw, 50vw"} className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
        {v.kind === "portfolio-showcase" && <span className="absolute right-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Showcase</span>}
        <span aria-hidden className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-accent ring-1 ring-white/25 transition-[transform,background-color,color] duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink md:bottom-4 md:left-4 md:h-14 md:w-14">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-current md:h-6 md:w-6"><path d="M7 4.500v15l13-7.500z" /></svg>
        </span>
      </span>
      <span className="mt-3 block font-[family-name:var(--ff-display)] text-[clamp(1.05rem,1.5vw,1.45rem)] font-semibold leading-tight transition-colors group-hover:text-lime">{v.title}</span>
      <span className="mt-1 block text-sm text-fg-3">{v.category}</span>
    </button>
  );
}

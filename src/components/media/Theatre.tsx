"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Video } from "@/lib/content";

const fmt = (s: number) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
const SPEEDS = [0.5, 1, 1.25, 1.5, 2];

/**
 * Theatre-mode player. Keyboard: Space/K play, ←/→ seek 5s, ↑/↓ volume,
 * M mute, F fullscreen, N/P next/previous, Esc close. Swipe left/right on touch.
 * Starts muted only if autoplay with sound is blocked; never autoplays audio
 * silently behind the user's back.
 */
export default function Theatre({
  list,
  index,
  onClose,
  onIndex,
}: {
  list: Omit<Video, "tabs">[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const v = list[index];
  const vid = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [vol, setVol] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);

  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex]);
  const toggle = useCallback(() => {
    const el = vid.current!;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, []);

  useEffect(() => {
    const el = vid.current!;
    el.playbackRate = speed;
  }, [speed, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = vid.current!;
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      switch (e.key) {
        case "Escape": onClose(); break;
        case " ": case "k": e.preventDefault(); toggle(); break;
        case "ArrowRight": el.currentTime = Math.min(el.duration, el.currentTime + 5); break;
        case "ArrowLeft": el.currentTime = Math.max(0, el.currentTime - 5); break;
        case "ArrowUp": e.preventDefault(); el.volume = Math.min(1, el.volume + 0.1); break;
        case "ArrowDown": e.preventDefault(); el.volume = Math.max(0, el.volume - 0.1); break;
        case "m": el.muted = !el.muted; break;
        case "f": box.current?.requestFullscreen?.(); break;
        case "n": go(1); break;
        case "p": go(-1); break;
        case "Tab": {
          // Keep focus inside the dialog.
          const f = box.current!.querySelectorAll<HTMLElement>("button, a, input");
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, toggle]);

  // Swipe
  const sx = useRef<number | null>(null);

  // Rendered on <body>: inside the page, the page-in animation's transform makes "fixed" follow the page, so the player opened off screen and under the header.
  return createPortal(
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={`${v.title} — video player`}
      className="fixed inset-0 z-[80] flex flex-col bg-black/95 [animation:page-in_.4s_var(--ease-out)_both]"
      onTouchStart={(e) => (sx.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (sx.current === null) return;
        const dx = e.changedTouches[0].clientX - sx.current;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        sx.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-medium">{v.title}</p>
          <p className="t-label truncate text-fg-3">
            {v.brand} · {v.category}
            {v.kind === "portfolio-showcase" && " · Portfolio showcase"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="t-label hidden text-fg-3 sm:inline">
            {index + 1} / {list.length}
          </span>
          <button ref={closeBtn} type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-line-strong hover:border-fg" aria-label="Close player">
            ✕
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <button type="button" onClick={() => go(-1)} aria-label="Previous video" className="absolute left-2 z-10 hidden h-12 w-12 place-items-center rounded-full border border-line-strong hover:border-fg sm:grid">
          ←
        </button>
        <video
          key={v.id}
          ref={vid}
          src={v.src}
          poster={v.poster}
          className="max-h-full max-w-full rounded-md"
          playsInline
          autoPlay
          preload="metadata"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
          onVolumeChange={(e) => {
            setVol(e.currentTarget.volume);
            setMuted(e.currentTarget.muted);
          }}
          onEnded={() => list.length > 1 && go(1)}
        >
          {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
        </video>
        <button type="button" onClick={() => go(1)} aria-label="Next video" className="absolute right-2 z-10 hidden h-12 w-12 place-items-center rounded-full border border-line-strong hover:border-fg sm:grid">
          →
        </button>
      </div>

      <div className="space-y-3 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 sm:px-6">
        <input
          type="range"
          min={0}
          max={dur || 0}
          step={0.1}
          value={t}
          onChange={(e) => (vid.current!.currentTime = Number(e.target.value))}
          aria-label="Seek"
          className="w-full accent-[var(--blue)]"
        />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button type="button" onClick={toggle} className="grid h-11 w-11 place-items-center rounded-full bg-fg text-bg" aria-label={playing ? "Pause" : "Play"}>
            {playing ? "❚❚" : "▶"}
          </button>
          <span className="tabular-nums text-fg-2">
            {fmt(t)} / {fmt(dur)}
          </span>
          <button type="button" onClick={() => (vid.current!.muted = !muted)} className="rounded-full border border-line-strong px-3 py-2 hover:border-fg" aria-label={muted ? "Unmute" : "Mute"}>
            {muted || vol === 0 ? "Muted" : "Sound"}
          </button>
          <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : vol} onChange={(e) => { vid.current!.volume = Number(e.target.value); vid.current!.muted = false; }} aria-label="Volume" className="w-24 accent-[var(--blue)]" />
          <label className="flex items-center gap-2 text-fg-2">
            <span className="sr-only">Playback speed</span>
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="rounded-full border border-line-strong bg-transparent px-3 py-2">
              {SPEEDS.map((s) => (
                <option key={s} value={s} className="bg-bg">
                  {s}×
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={() => box.current?.requestFullscreen?.()} className="rounded-full border border-line-strong px-3 py-2 hover:border-fg">
            Fullscreen
          </button>
          {v.project && (
            <Link href={`/work/${v.project}`} className="link-u ml-auto text-fg-2 hover:text-fg">
              Case study →
            </Link>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import AutoVideo from "@/components/media/AutoVideo";

export type WorkItem = {
  slug: string;
  name: string;
  type: string;
  region: string | null;
  accent: string;
  services: string[];
  desk: string | null;
  deskVideo: string | null;
  mob: string | null;
  mobVideo: string | null;
};

/**
 * Projects as a sideways gallery. Desktop: the section pins while the visitor
 * scrolls down and the row of big project cards slides left (scroll-driven).
 * Phones: a native swipe row. Each card plays the LIVE site edge to edge with
 * the phone recording floating on top.
 */
export default function WorkGallery({ intro, items }: { intro: ReactNode; items: WorkItem[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const w = wrap.current, t = track.current;
      if (!w || !t) return;
      if (!mq.matches) {
        t.style.transform = "";
        return;
      }
      const r = w.getBoundingClientRect();
      const total = w.offsetHeight - innerHeight;
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const dist = t.scrollWidth - t.parentElement!.clientWidth;
      t.style.transform = `translate3d(${-prog * dist}px,0,0)`;
      setP(prog);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const size = () => {
      const w = wrap.current, t = track.current;
      if (!w || !t) return;
      // pinned height = enough scroll to move the whole row across
      w.style.height = mq.matches ? `${t.scrollWidth - t.parentElement!.clientWidth + innerHeight}px` : "";
      update();
    };
    size();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", size);
    mq.addEventListener("change", size);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", size);
      mq.removeEventListener("change", size);
      cancelAnimationFrame(raf);
    };
  }, []);

  const active = Math.min(items.length - 1, Math.round(p * (items.length - 1)));

  return (
    <div ref={wrap} className="relative">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="wrap">{intro}</div>
        <div className="mt-8 overflow-x-auto no-scrollbar lg:mt-10 lg:overflow-visible">
          <div ref={track} className="flex w-max snap-x snap-mandatory gap-4 px-[var(--gutter)] will-change-transform lg:gap-6">
            {items.map((it, i) => (
              <Link
                key={it.slug}
                href={`/work/${it.slug}`}
                data-cursor="View"
                className="group relative block w-[86vw] shrink-0 snap-center overflow-hidden rounded-[28px] border border-line bg-surface sm:w-[70vw] lg:h-[min(62vh,600px)] lg:w-[min(64vw,1000px)]"
              >
                <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full">
                  {/* full-bleed live site (phone recording on small screens) */}
                  {it.deskVideo && it.desk ? (
                    <AutoVideo src={it.deskVideo} poster={it.desk} label={`${it.name} live website`} className="absolute inset-0 hidden h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] sm:block" />
                  ) : (
                    <span className="absolute inset-0 hidden sm:block" style={{ background: `linear-gradient(135deg, ${it.accent}, #111)` }} />
                  )}
                  {it.mobVideo && it.mob ? (
                    <AutoVideo src={it.mobVideo} poster={it.mob} label="" className="absolute inset-0 h-full w-full object-cover object-top sm:hidden" />
                  ) : (
                    <span className="absolute inset-0 sm:hidden" style={{ background: `linear-gradient(135deg, ${it.accent}, #111)` }} />
                  )}
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <span aria-hidden className="absolute inset-0 opacity-60 mix-blend-soft-light" style={{ background: `radial-gradient(60% 60% at 0% 100%, ${it.accent}, transparent 70%)` }} />

                  {/* floating phone (desktop) */}
                  {it.mobVideo && it.mob && (
                    <div className="absolute bottom-[-6%] right-[5%] hidden w-[17%] rotate-[-4deg] overflow-hidden rounded-[22px] border-[5px] border-[#111] bg-black shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[8%] group-hover:rotate-0 lg:block">
                      <div className="relative aspect-[390/844]">
                        <AutoVideo src={it.mobVideo} poster={it.mob} label="" className="absolute inset-0 h-full w-full object-cover object-top" />
                      </div>
                    </div>
                  )}

                  <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.6s_ease-in-out_infinite]" /> Live site
                  </span>
                  <span className="absolute right-5 top-5 font-[family-name:var(--ff-display)] text-sm font-semibold text-white/70 lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:max-w-[70%] lg:p-9">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                      {it.type}
                      {it.region ? ` · ${it.region}` : ""}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--ff-display)] text-[clamp(2rem,4.4vw,4.6rem)] font-semibold leading-[0.92] tracking-[-0.03em]">{it.name}</h3>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink">
                        View case study <span aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">→</span>
                      </span>
                      {it.services.slice(0, 2).map((s) => (
                        <span key={s} className="hidden rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white/85 sm:inline">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        {/* progress (desktop) */}
        <div className="wrap mt-8 hidden items-center gap-5 lg:flex" aria-hidden>
          <span className="font-[family-name:var(--ff-display)] text-sm font-semibold">
            <span className="text-lime">{String(active + 1).padStart(2, "0")}</span>
            <span className="text-fg-3"> / {String(items.length).padStart(2, "0")}</span>
          </span>
          <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-line">
            <span className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${Math.max(4, p * 100)}%` }} />
          </span>
          <span className="t-label text-fg-3">Scroll</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One shared IntersectionObserver for every [data-reveal], .mask-line and
 * .clip-reveal element. CSS does the animating (see globals.css), so reveals
 * cost no JavaScript per frame and never block scrolling.
 *
 * Fully clipped elements (.clip-reveal) never report as intersecting, so we
 * watch their parent instead and flag the element itself.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const sel = "[data-reveal]:not([data-in]), .mask-line:not([data-in]), .clip-reveal:not([data-in])";
    const targets = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (targets.get(e.target) ?? []).forEach((el) => (el.dataset.in = "true"));
          targets.delete(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );
    // Speed: endless animations in a part of the page that is off screen stand
    // still, new ones included. Done on the animations themselves: a class or
    // attribute would make the browser restyle everything inside.
    const asleep = new Map<Element, Animation[]>();
    const endless = (el: Element) =>
      el.getAnimations({ subtree: true }).filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity);
    const sleep = (el: Element) => {
      const list = endless(el);
      list.forEach((a) => a.pause());
      asleep.set(el, [...(asleep.get(el) ?? []), ...list]);
    };
    const idle = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (target instanceof SVGSVGElement) target[isIntersecting ? "unpauseAnimations" : "pauseAnimations"]();
          else if (!isIntersecting) sleep(target);
          else {
            asleep.get(target)?.forEach((a) => a.playState === "paused" && a.play());
            asleep.delete(target);
          }
        }
      },
      { rootMargin: "80px 0px" },
    );
    const started = (e: AnimationEvent) => {
      for (const el of asleep.keys()) if (el.contains(e.target as Node)) sleep(el);
    };
    document.addEventListener("animationstart", started);
    const scan = () => {
      document.querySelectorAll("main section, main header, .marquee, footer").forEach((el) => idle.observe(el));
      document.querySelectorAll("animate, animateMotion").forEach((a) => idle.observe((a as SVGElement).ownerSVGElement!));
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        const watch = el.classList.contains("clip-reveal") || el.classList.contains("mask-line") ? el.parentElement ?? el : el;
        const list = targets.get(watch);
        if (list) {
          if (!list.includes(el)) list.push(el);
        } else {
          targets.set(watch, [el]);
          io.observe(watch);
        }
      });
    };
    scan();
    // Pick up content rendered after hydration (filters, client lists).
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      idle.disconnect();
      document.removeEventListener("animationstart", started);
      asleep.forEach((list) => list.forEach((a) => a.playState === "paused" && a.play()));
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

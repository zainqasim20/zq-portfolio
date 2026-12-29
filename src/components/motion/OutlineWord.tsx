"use client";

import { useLayoutEffect, useRef } from "react";
import { whenHeroStarts } from "@/lib/hero-intro";
import { CAP, GLYPHS, UPM } from "./word-paths";

/**
 * Giant word (home PORTFOLIO, Motion page MOTION), drawn as vector letters so
 * it stays sharp at every size. On every load the letters drop into place in a
 * random order: some fall from above, some shoot up from below, each with its
 * own spin and a small bounce. Hovering a letter makes it hop and light up in
 * its own colour. With `followHero` the drop waits for the hero walk-in: the
 * first letter lands as Zain turns to it, the rest while he looks across, and
 * after that a few letters leave and drop back in every few seconds. Styles: .hero-word in globals.css.
 */
// hover colour per letter (no blue/orange, Zain's palette rule)
const HUES = ["#c8ff3d", "#3ddc84", "#b69cff", "#ff7ab6", "#fde047", "#5eead4", "#f87171", "#e879f9", "#a3e635"];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function OutlineWord({ word, followHero = false }: { word: string; followHero?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const letters = [...root.current!.querySelectorAll<SVGElement>("svg")];
    const show = () => letters.forEach((l) => (l.style.opacity = "1"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show();

    const n = letters.length;
    // always a real mix: about half from above, half from below, shuffled
    const fromTop = shuffle(letters.map((_, i) => i < Math.ceil(n / 2)));
    const turn = shuffle(letters.map((_, i) => i));
    let gone = false;
    let anims: Animation[] = [];
    const drop = (walking: boolean) => {
      if (gone) return;
      if (walking) {
        // the letter he looks at first goes first
        turn[turn.indexOf(0)] = turn[0];
        turn[0] = 0;
      }
      const [base, gap] = walking ? [2100, 290] : [150, 95];
      anims = letters.map((l, i) => {
      const r = l.getBoundingClientRect();
      const top = fromTop[i];
      const y = top ? -(r.bottom + rand(40, 260)) : innerHeight - r.top + rand(40, 260);
      const x = rand(-0.35, 0.35) * r.width;
      const spin = rand(25, 110) * (Math.random() < 0.5 ? -1 : 1);
      const hop = r.height * (top ? -0.16 : 0.12); // bounces back the way it came
      l.style.opacity = "1";
      return l.animate(
        [
          { transform: `translate(${x}px, ${y}px) rotate(${spin}deg)`, easing: top ? "cubic-bezier(.5,0,.9,.6)" : "cubic-bezier(.15,.7,.4,1)" },
          { transform: "translate(0,0) rotate(0deg)", offset: 0.58, easing: "cubic-bezier(.2,.7,.4,1)" },
          { transform: `translate(0, ${hop}px) rotate(${-spin * 0.06}deg)`, offset: 0.74, easing: "cubic-bezier(.6,0,.8,.4)" },
          { transform: "translate(0,0) rotate(0deg)", offset: 0.88, easing: "ease-out" },
          { transform: `translate(0, ${hop * 0.22}px)`, offset: 0.94, easing: "ease-in" },
          { transform: "none" },
        ],
        // "backwards" only: once landed the letter is plain, un-layered and sharp
        { duration: rand(950, 1350), delay: base + turn[i] * gap + rand(0, 90), fill: "backwards" },
      );
      });
    };
    /** A few letters, left to right, jump out of the word and fall back into it. */
    const again = () => {
      const picks = shuffle(letters.map((_, i) => i)).slice(0, 4);
      for (const i of picks) {
        const r = letters[i].getBoundingClientRect();
        const up = Math.random() < 0.6;
        const out = up ? -(r.bottom + 40) : r.height * 0.55;
        const spin = rand(20, 70) * (Math.random() < 0.5 ? -1 : 1);
        letters[i].animate(
          [
            { transform: "none", easing: "cubic-bezier(.6,0,.9,.5)" },
            { transform: `translate(0, ${out}px) rotate(${spin}deg)`, offset: 0.36, easing: "cubic-bezier(.4,0,.8,.6)" },
            { transform: "none", offset: 0.72, easing: "cubic-bezier(.2,.7,.4,1)" },
            { transform: `translate(0, ${r.height * -0.12}px) rotate(${-spin * 0.08}deg)`, offset: 0.86, easing: "cubic-bezier(.6,0,.8,.4)" },
            { transform: "none" },
          ],
          { duration: 1300, delay: 250 + (i / (n - 1)) * 1900 },
        );
      }
    };
    // nothing runs while the word is off screen or the tab is hidden
    let landed = false;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => landed && !document.hidden && again(), 7000);
    });
    if (followHero) {
      whenHeroStarts().then((walking) => setTimeout(() => (landed = true), walking ? 6000 : 2500));
      io.observe(root.current!);
    }
    if (followHero) whenHeroStarts().then(drop);
    else drop(false);
    return () => {
      gone = true;
      io.disconnect();
      clearInterval(timer);
      anims.forEach((a) => a.cancel());
    };
  }, [word, followHero]);

  return (
    <span ref={root} aria-hidden className="hero-word">
      {word.split("").map((c, i) => {
        const g = GLYPHS[c];
        return (
          <span key={i} style={{ ["--c" as string]: HUES[i % HUES.length] }}>
            <svg viewBox={`0 0 ${g.w} ${CAP}`} style={{ width: `${g.w / UPM}em`, height: `${CAP / UPM}em` }}>
              <path d={g.d} />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

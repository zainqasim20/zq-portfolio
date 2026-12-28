/**
 * One manager for every silent looping clip on the site (AutoVideo.tsx), so a
 * page can hold any number of them and stay smooth:
 *  - only the few clips nearest the middle of the screen play (4, on phones 2),
 *    the rest show their picture,
 *  - nothing starts downloading or decoding while the visitor is scrolling,
 *    and then one clip after another, never all in the same moment,
 *  - clips far from the screen give their memory back.
 */
const QUIET = 160; // ms without a scroll event = the visitor has stopped

const STEP = 140; // ms between two clips starting

type Clip = { v: HTMLVideoElement; src: string };
const clips = new Map<Element, Clip>(); // by the box around the video
const seen = new Set<Element>();
let near: IntersectionObserver | undefined;
let view: IntersectionObserver | undefined;
let timer = 0;
let blocked = false;

const later = () => {
  clearTimeout(timer);
  timer = window.setTimeout(arrange, QUIET);
};

function arrange() {
  if (document.hidden) return;
  const max = innerWidth < 768 ? 2 : 4;
  const mid = innerHeight / 2;
  const order = [...seen]
    .map((box) => {
      const r = box.getBoundingClientRect();
      const c = clips.get(box)!;
      return { c, d: Math.abs(r.top + r.height / 2 - mid) - (c.v.paused ? 0 : 40) }; // a playing clip keeps its place in a tie
    })
    .sort((a, b) => a.d - b.d);
  order.slice(max).forEach(({ c }) => c.v.pause());
  const next = order.slice(0, max).find(({ c }) => c.v.paused && !blocked)?.c;
  if (!next) return;
  if (!next.v.src) {
    next.v.hidden = false; // hidden until needed: every <video> on the page costs a graphics layer
    next.v.src = next.src;
  }
  next.v.play().catch((e: DOMException) => {
    if (e.name === "NotAllowedError") blocked = true; // e.g. a phone in low-power mode: the pictures stay
  });
  timer = window.setTimeout(arrange, STEP);
}

function unload({ v }: Clip) {
  if (!v.src) return;
  v.pause();
  v.hidden = true;
  delete v.dataset.on;
  v.removeAttribute("src");
  v.load();
}

export function addClip(box: Element, v: HTMLVideoElement, src: string) {
  if (!view) {
    view = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!clips.has(e.target)) continue;
          if (e.isIntersecting) seen.add(e.target);
          else {
            seen.delete(e.target);
            clips.get(e.target)!.v.pause();
          }
        }
        later();
      },
      { threshold: 0.15 },
    );
    near = new IntersectionObserver((es) => es.forEach((e) => !e.isIntersecting && clips.has(e.target) && unload(clips.get(e.target)!)), { rootMargin: "150% 0px" });
    addEventListener("scroll", later, { passive: true });
    document.addEventListener("visibilitychange", later);
  }
  const clip = { v, src };
  clips.set(box, clip);
  view.observe(box);
  near!.observe(box);
  return () => {
    view!.unobserve(box);
    near!.unobserve(box);
    seen.delete(box);
    clips.delete(box);
    unload(clip);
  };
}

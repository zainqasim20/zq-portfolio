"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Act, Stage } from "./stage3d";

/*
 * Zain's mascot — one character for the whole site.
 * - On the homepage he stands big in the hero (rendered into #mascot-slot).
 *   Scroll away, or open any other page, and he docks in the bottom-right
 *   corner and follows the visitor everywhere.
 * - He breathes, tilts toward the mouse, waves, talks and listens.
 * - "Open about" (voice, or the chips): his arm STRETCHES like rubber all the
 *   way to that link, taps it, snaps back, and the page opens.
 * Poses: public/media/mascot/*.webp (scripts/mascot-key.mjs). "reach" is the
 * pointing pose with the hand cut off at the wrist; the stretchy sleeve + hand
 * are drawn on top, starting at ARM.
 */

export type Pose = "idle" | "wave" | "point" | "talk" | "listen" | "reach";

/** Wrist position in the pose image (fractions) + sleeve thickness (fraction of image width). */
const ARM = { x: 0.114, y: 0.128, thick: 0.072 };
const RATIO = 720 / 1303; // pose image width / height

const ROUTES: { href: string; label: string; words: RegExp }[] = [
  { href: "/about", label: "About", words: /about|bio|who|kaun|resume/i },
  { href: "/work", label: "Projects", words: /project|work|portfolio|case/i },
  { href: "/motion", label: "Motion", words: /motion|video|reel|animation/i },
  { href: "/ai-lab", label: "AI Lab", words: /\bai\b|a\.i|lab|agent/i },
  { href: "/contact", label: "Contact", words: /contact|hire|email|mail|call|whatsapp|baat/i },
  { href: "/", label: "Home", words: /home|start|main/i },
];

type Rec = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

const easeOutBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const easeInCubic = (t: number) => t * t * t;

export default function Mascot({ poses, glb }: { poses: Partial<Record<Pose, string>>; glb?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pose, setPose] = useState<Pose>("wave");
  const [say, setSay] = useState("Hi, I'm Zain! Ask me to open a page.");
  const [listening, setListening] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [inHero, setInHero] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rec = useRef<Rec | null>(null);
  const fig = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = useRef(false);
  const stage = useRef<Stage | null>(null);
  const [is3d, setIs3d] = useState(false);

  const all = (Object.keys(poses) as Pose[]).filter((p) => poses[p]);
  const shown: Pose = poses[pose] ? pose : "wave";

  const settle = useCallback((ms = 2600) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPose("idle");
      setSay("");
    }, ms);
  }, []);

  useEffect(() => {
    settle(3200);
    const W = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setCanListen(!!(W.SpeechRecognition || W.webkitSpeechRecognition));
    return () => clearTimeout(timer.current);
  }, [settle]);

  // the real 3D character (falls back to the pose pictures without WebGL)
  useEffect(() => {
    if (!glb || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) return;
    } catch {
      return;
    }
    import("./stage3d")
      .then((m) => m.createStage(glb))
      .then((st) => {
        if (!alive) return st.dispose();
        stage.current = st;
        setIs3d(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
      stage.current?.dispose();
      stage.current = null;
    };
  }, [glb]);

  // tell the 3D stage which box to stand on, and what to do
  useEffect(() => {
    stage.current?.setBox(hidden ? null : fig.current);
  });
  useEffect(() => {
    const map: Record<Pose, Act> = { idle: "idle", wave: "wave", talk: "talk", listen: "listen", point: "idle", reach: "idle" };
    stage.current?.setAct(map[pose]);
  }, [pose, is3d]);

  // find the hero slot on each page; watch whether it's on screen
  useEffect(() => {
    setMenu(false);
    let io: IntersectionObserver | undefined;
    const t = setTimeout(() => {
      const el = document.getElementById("mascot-slot");
      setSlot(el);
      if (!el) return setInHero(false);
      io = new IntersectionObserver(([e]) => setInHero(e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.7] });
      io.observe(el);
    }, 50);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, [pathname]);

  // 3D tilt toward the pointer
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = fig.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2)));
      el.style.setProperty("--ry", `${x * 12}deg`);
      el.style.setProperty("--rx", `${-y * 6}deg`);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);

  const speak = (text: string) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.05;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch {}
  };

  /** Where the pose image actually sits inside the figure box (object-contain, bottom). */
  const imageBox = () => {
    const r = fig.current!.getBoundingClientRect();
    const w = Math.min(r.width, r.height * RATIO);
    const h = w / RATIO;
    return { left: r.left + (r.width - w) / 2, top: r.bottom - h, w, h };
  };

  /** Stretch a rubbery sleeve + hand from the wrist to `to`, tap, snap back. */
  const stretch = (to: DOMRect, onTap: () => void, done: () => void) => {
    const b = imageBox();
    const sx = b.left + ARM.x * b.w;
    const sy = b.top + ARM.y * b.h;
    const tx = to.left + to.width / 2;
    const ty = to.top + to.height / 2 + 2;
    const thick = Math.max(26, ARM.thick * b.w); // a real arm, never a thin line
    const dist = Math.hypot(tx - sx, ty - sy) || 1;
    const nx = -(ty - sy) / dist;
    const ny = (tx - sx) / dist;

    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "mascot-arm");
    svg.setAttribute("width", String(innerWidth));
    svg.setAttribute("height", String(innerHeight));
    const sleeve = document.createElementNS(NS, "path");
    sleeve.setAttribute("fill", "none");
    sleeve.setAttribute("stroke", "#151515");
    sleeve.setAttribute("stroke-linecap", "round");
    sleeve.setAttribute("stroke-width", String(thick));
    const shine = document.createElementNS(NS, "path");
    shine.setAttribute("fill", "none");
    shine.setAttribute("stroke", "rgba(255,255,255,0.16)");
    shine.setAttribute("stroke-linecap", "round");
    shine.setAttribute("stroke-width", String(thick * 0.18));
    shine.setAttribute("transform", `translate(${-thick * 0.18} ${-thick * 0.18})`);
    const hand = document.createElementNS(NS, "g");
    const k = thick / 20; // hand drawn for a 20px-thick sleeve
    hand.innerHTML = `
      <g transform="scale(${k})">
        <rect x="-4" y="-11" width="9" height="22" rx="4" fill="#151515"/>
        <path d="M4 -9 C 12 -12, 20 -10, 22 -4 L 40 -5 C 45 -5, 45 2, 40 2 L 24 2 C 24 8, 20 12, 12 12 C 7 12, 4 9, 4 6 Z" fill="#e2a780" stroke="#9a5e40" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M12 12 C 16 15, 22 14, 23 9" fill="none" stroke="#9a5e40" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M22 -4 C 20 -1, 20 1, 24 2" fill="none" stroke="#9a5e40" stroke-width="1.2"/>
      </g>`;
    svg.append(sleeve, shine, hand);
    document.body.appendChild(svg);

    const draw = (p: number, wob: number) => {
      const ex = sx + (tx - sx) * p;
      const ey = sy + (ty - sy) * p;
      const bend = Math.sin(Math.PI * Math.min(1, Math.max(0, p))) * Math.min(120, dist * 0.18) * wob;
      const cx = (sx + ex) / 2 + nx * bend;
      const cy = (sy + ey) / 2 + ny * bend;
      const d = `M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}`;
      sleeve.setAttribute("d", d);
      shine.setAttribute("d", d);
      const ang = (Math.atan2(ey - cy, ex - cx) * 180) / Math.PI;
      hand.setAttribute("transform", `translate(${ex} ${ey}) rotate(${ang}) translate(${-30 * k} 0)`);
    };

    const run = (ms: number, f: (t: number) => void) =>
      new Promise<void>((res) => {
        const t0 = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / ms);
          f(t);
          if (t < 1) requestAnimationFrame(step);
          else res();
        };
        requestAnimationFrame(step);
      });

    (async () => {
      const out = Math.min(900, 420 + dist * 0.5);
      await run(out, (t) => draw(easeOutBack(t), 1 - t * 0.7));
      onTap();
      await run(220, (t) => draw(1 - Math.sin(Math.PI * t) * 0.03, 0.3));
      await run(380, (t) => draw(1 - easeInCubic(t), 0.3 + t));
      svg.remove();
      done();
    })();
  };

  const go = useCallback(
    (r: (typeof ROUTES)[number]) => {
      if (busy.current) return;
      busy.current = true;
      setMenu(false);
      clearTimeout(timer.current);
      setSay(`Opening ${r.label}…`);
      speak(`Opening ${r.label}`);
      // the link the visitor can actually see (top menu on desktop, bottom tabs on phones)
      const link = [...document.querySelectorAll<HTMLAnchorElement>(`header a[href="${r.href}"], nav a[href="${r.href}"]`)].find((a) => {
        const b = a.getBoundingClientRect();
        if (!(b.width > 0 && b.height > 0 && b.top >= 0 && b.bottom <= innerHeight)) return false;
        const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        return !!hit && (hit === a || a.contains(hit));
      });
      const finish = () => {
        busy.current = false;
        router.push(r.href);
        setPose("wave");
        settle(1800);
      };
      if (link && stage.current) {
        setPose("idle");
        stage.current
          .reach(link.getBoundingClientRect(), () => {
            link.classList.add("mascot-tap");
            setTimeout(() => link.classList.remove("mascot-tap"), 300);
          })
          .then(finish);
        return;
      }
      if (!link || !fig.current || !poses.reach || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPose("point");
        setTimeout(finish, 900);
        return;
      }
      setPose("reach");
      stretch(
        link.getBoundingClientRect(),
        () => {
          link.classList.add("mascot-tap");
          setTimeout(() => link.classList.remove("mascot-tap"), 300);
        },
        finish,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router, settle, poses.reach],
  );

  const handle = useCallback(
    (text: string) => {
      const t = text.trim();
      if (/\bdark\b|\blight\b/i.test(t)) {
        const want = /dark/i.test(t) ? "dark" : "light";
        if (document.documentElement.dataset.theme !== want) document.querySelector<HTMLButtonElement>("header button[aria-label*='mode' i]")?.click();
        setPose("talk");
        setSay(`Switched to ${want} mode.`);
        speak(`${want} mode`);
        settle();
        return;
      }
      const r = ROUTES.find((x) => x.words.test(t));
      if (r) return go(r);
      setPose("talk");
      setSay(t ? `“${t}” — try “open projects” or “open about”.` : "Try “open projects” or “open about”.");
      settle(3800);
    },
    [go, settle],
  );

  const listen = () => {
    const W = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const R = W.SpeechRecognition ?? W.webkitSpeechRecognition;
    if (!R) return;
    if (listening) return rec.current?.stop();
    const r = new R();
    r.lang = "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript);
      handle(alts.find((a) => ROUTES.some((x) => x.words.test(a)) || /dark|light/i.test(a)) ?? alts[0] ?? "");
    };
    r.onerror = (e) => {
      setPose("talk");
      setSay(e.error === "not-allowed" ? "Please allow the microphone to talk to me." : "I didn't catch that. Try again?");
      settle(3500);
    };
    r.onend = () => setListening(false);
    rec.current = r;
    clearTimeout(timer.current);
    setMenu(false);
    setPose("listen");
    setSay("I'm listening… say “open about”.");
    setListening(true);
    r.start();
  };

  const poke = () => {
    if (busy.current) return;
    if (!inHero) setMenu((m) => !m);
    setPose("wave");
    setSay(inHero ? "Hi! Tap the mic and tell me where to go." : "");
    settle(2600);
  };

  const mic = canListen && (
    <button
      type="button"
      onClick={listen}
      aria-pressed={listening}
      className={`flex items-center gap-2 rounded-full font-bold transition-colors ${inHero ? "px-4 py-2.5 text-sm" : "px-3 py-2 text-xs"} ${listening ? "bg-fg text-bg" : "bg-accent text-ink hover:bg-fg hover:text-bg"}`}
    >
      <span className={`relative grid h-5 w-5 place-items-center ${listening ? "mascot-mic-on" : ""}`}>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
      </span>
      {listening ? "Listening…" : "Talk to me"}
    </button>
  );

  const chips = (n: number) =>
    ROUTES.filter((r) => r.href !== pathname)
      .slice(0, n)
      .map((r) => (
        <button key={r.href} type="button" onClick={() => go(r)} className="rounded-full border border-line-strong bg-surface/80 px-3 py-2 text-xs font-semibold text-fg-2 backdrop-blur transition-colors hover:border-fg hover:text-fg">
          {r.label}
        </button>
      ));

  const figure = (
    <div ref={fig} className="mascot-tilt relative h-full w-full">
      <button type="button" onClick={poke} aria-label="Zain's mascot: say hi or open the menu" className="mascot-body absolute inset-0 block">
        {!is3d && all.map((p) => (
          <Image
            key={p}
            src={poses[p]!}
            alt={p === "wave" ? "Zain Qasim as a 3D cartoon character" : ""}
            fill
            priority={p === "wave" || p === "idle"}
            sizes={inHero ? "(min-width:1024px) 420px, 70vw" : "120px"}
            className={`object-contain object-bottom transition-opacity duration-200 ease-out ${shown === p ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </button>
    </div>
  );

  const bubble = (cls: string) => (
    <div aria-live="polite" className={`z-20 rounded-[18px] border border-line bg-surface px-4 py-3 text-sm font-medium shadow-[var(--shadow)] transition-[opacity,transform] duration-300 ${cls} ${say || menu ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
      {say || "Where should I take you?"}
    </div>
  );

  // big, inside the homepage hero
  if (slot && inHero)
    return createPortal(
      <div className="flex h-full flex-col">
        <div className="relative min-h-0 flex-1">
          <span aria-hidden className="absolute bottom-[-2%] left-1/2 h-[7%] w-[56%] -translate-x-1/2 rounded-[50%] bg-[var(--fg)] opacity-[0.12] blur-md" />
          {bubble("absolute right-0 top-[30%] max-w-[190px] rounded-bl-[4px]")}
          {figure}
        </div>
        <div className="relative z-20 mt-5 flex flex-wrap items-center justify-center gap-2 max-sm:[&>button:nth-child(n+4)]:hidden">
          {mic}
          {chips(4)}
        </div>
      </div>,
      slot,
    );

  if (hidden)
    return (
      <button type="button" onClick={() => setHidden(false)} aria-label="Show Zain's mascot" className="mascot-dock fixed bottom-[88px] right-3 z-[60] h-12 w-12 overflow-hidden rounded-full border border-line bg-surface shadow-[var(--shadow)] md:bottom-5 md:right-5">
        {poses.idle && <Image src={poses.idle} alt="" width={48} height={87} className="mx-auto mt-1.5 h-[90px] w-auto max-w-none" />}
      </button>
    );

  // small, docked in the corner on every other screen
  return (
    <div className="mascot-dock pointer-events-none fixed bottom-[76px] right-2 z-[60] flex items-end gap-2 md:bottom-3 md:right-4">
      <div className="pointer-events-auto mb-3 flex flex-col items-end gap-2">
        {(say || menu) && bubble("max-w-[220px] rounded-br-[4px]")}
        {menu && (
          <div className="flex max-w-[260px] flex-wrap justify-end gap-1.5">
            {mic}
            {chips(5)}
            <button type="button" onClick={() => setHidden(true)} className="rounded-full px-3 py-2 text-xs font-semibold text-fg-3 hover:text-fg">
              Hide
            </button>
          </div>
        )}
      </div>
      <div className="pointer-events-auto relative h-[124px] w-[70px] md:h-[176px] md:w-[98px]">{figure}</div>
    </div>
  );
}

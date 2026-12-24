"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Zain's mascot: a full-body 3D character (ChatGPT renders, one image per
 * pose) that breathes, tilts in 3D toward the mouse, waves hello, talks and
 * listens. Say (or tap) "open about" and he points up, a lime hand flies to
 * that menu link, clicks it and the page opens. Voice uses the browser's
 * built-in speech recognition (Chrome / Edge); the chips work everywhere.
 */

export type Pose = "idle" | "wave" | "point" | "talk" | "listen";

const ROUTES: { href: string; label: string; words: RegExp }[] = [
  { href: "/about", label: "About", words: /about|bio|who|kaun|cv|resume/i },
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

export default function Mascot({ poses, className = "" }: { poses: Partial<Record<Pose, string>>; className?: string }) {
  const router = useRouter();
  const [pose, setPose] = useState<Pose>("wave");
  const [say, setSay] = useState("Hi, I'm Zain! Ask me to open a page.");
  const [listening, setListening] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const rec = useRef<Rec | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = useRef(false);

  const src = (p: Pose) => poses[p] ?? poses.wave ?? poses.idle!;
  const all = (Object.keys(poses) as Pose[]).filter((p) => poses[p]);

  const settle = useCallback((ms = 2600) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPose("idle");
      setSay("");
    }, ms);
  }, []);

  // hello wave on arrival
  useEffect(() => {
    settle(3200);
    setCanListen(!!(window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition || !!(window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition);
    return () => clearTimeout(timer.current);
  }, [settle]);

  // 3D tilt toward the pointer
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = tilt.current;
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
      u.pitch = 1;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch {}
  };

  /** Point at the menu link, fly a lime hand to it, click it. */
  const go = useCallback(
    (r: (typeof ROUTES)[number]) => {
      if (busy.current) return;
      busy.current = true;
      clearTimeout(timer.current);
      setPose("point");
      setSay(`Opening ${r.label}…`);
      speak(`Opening ${r.label}`);
      const link = [...document.querySelectorAll<HTMLAnchorElement>(`header a[href="${r.href}"], nav a[href="${r.href}"]`)].find((a) => {
        const b = a.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && b.top < innerHeight && b.bottom > 0;
      });
      const from = stage.current?.getBoundingClientRect();
      const finish = () => {
        busy.current = false;
        router.push(r.href);
        if (r.href === "/") settle(1500);
      };
      if (!link || !from || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setTimeout(finish, 900);
        return;
      }
      const to = link.getBoundingClientRect();
      const hand = document.createElement("div");
      hand.className = "mascot-hand";
      hand.innerHTML =
        '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1.2a5 5 0 0 1-3.9-1.9L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15.5" fill="#c8ff3d" stroke="#080808" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const sx = from.left + from.width * 0.22;
      const sy = from.top + from.height * 0.08;
      hand.style.left = `${sx}px`;
      hand.style.top = `${sy}px`;
      document.body.appendChild(hand);
      const tx = to.left + to.width / 2 - sx - 8;
      const ty = to.top + to.height / 2 - sy - 4;
      const anim = hand.animate(
        [
          { transform: "translate(0,0) scale(.6)", opacity: 0 },
          { transform: `translate(${tx * 0.5}px, ${ty * 0.5 - 60}px) scale(1.1)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${tx}px, ${ty}px) scale(1)`, opacity: 1, offset: 0.85 },
          { transform: `translate(${tx}px, ${ty + 4}px) scale(.85)`, opacity: 1 },
        ],
        { duration: 1100, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards", delay: 350 },
      );
      anim.onfinish = () => {
        link.classList.add("mascot-tap");
        setTimeout(() => {
          link.classList.remove("mascot-tap");
          hand.remove();
          finish();
        }, 380);
      };
    },
    [router, settle],
  );

  const handle = useCallback(
    (text: string) => {
      const t = text.trim();
      if (/dark/i.test(t) || /light/i.test(t)) {
        const want = /dark/i.test(t) ? "dark" : "light";
        if (document.documentElement.dataset.theme !== want) document.querySelector<HTMLButtonElement>("header button[aria-label*='theme' i], header button[aria-label*='mode' i]")?.click();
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
    if (listening) {
      rec.current?.stop();
      return;
    }
    const r = new R();
    r.lang = "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript);
      const hit = alts.find((a) => ROUTES.some((x) => x.words.test(a)) || /dark|light/i.test(a)) ?? alts[0] ?? "";
      handle(hit);
    };
    r.onerror = (e) => {
      setPose("talk");
      setSay(e.error === "not-allowed" ? "Please allow the microphone to talk to me." : "I didn't catch that. Try again?");
      settle(3500);
    };
    r.onend = () => setListening(false);
    rec.current = r;
    clearTimeout(timer.current);
    setPose("listen");
    setSay("I'm listening… say “open about”.");
    setListening(true);
    r.start();
  };

  const hello = () => {
    if (busy.current) return;
    setPose("wave");
    setSay("Hi! Tap the mic and tell me where to go.");
    settle(3000);
  };

  return (
    <div className={`relative ${className}`}>
      <div ref={stage} className="relative h-full [perspective:1200px]">
        {/* speech bubble */}
        <div
          aria-live="polite"
          className={`absolute right-0 top-[30%] z-20 max-w-[190px] rounded-[18px] rounded-bl-[4px] border border-line bg-surface px-4 py-3 text-sm font-medium shadow-[var(--shadow)] transition-[opacity,transform] duration-300 ${say ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
        >
          {say}
        </div>

        <div ref={tilt} className="mascot-tilt relative mx-auto h-full w-full">
          <button type="button" onClick={hello} aria-label="Say hi to Zain's mascot" className="mascot-body absolute inset-0 block">
            {all.map((p) => (
              <Image
                key={p}
                src={src(p)}
                alt={p === "wave" ? "Zain Qasim as a 3D cartoon character" : ""}
                fill
                priority={p === "wave" || p === "idle"}
                sizes="(min-width:1024px) 420px, 70vw"
                className={`object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-300 ease-out ${pose === p || (!poses[pose] && p === "wave") ? "scale-100 opacity-100" : "scale-[0.985] opacity-0"}`}
              />
            ))}
          </button>
        </div>
        <span aria-hidden className="mascot-shadow absolute bottom-[-1%] left-1/2 h-[4%] w-[46%] -translate-x-1/2 rounded-[50%] bg-black/40 blur-md" />
      </div>

      {/* voice + quick commands */}
      <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-2">
        {canListen && (
          <button
            type="button"
            onClick={listen}
            aria-pressed={listening}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${listening ? "bg-fg text-bg" : "bg-accent text-ink hover:bg-fg hover:text-bg"}`}
          >
            <span className={`relative grid h-5 w-5 place-items-center ${listening ? "mascot-mic-on" : ""}`}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
              </svg>
            </span>
            {listening ? "Listening…" : "Talk to me"}
          </button>
        )}
        {ROUTES.slice(0, 4).map((r, i) => (
          <button key={r.href} type="button" onClick={() => go(r)} className={`${i > 1 ? "max-sm:hidden" : ""} rounded-full border border-line-strong px-3 py-2 text-xs font-semibold text-fg-2 transition-colors hover:border-fg hover:text-fg`}>
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}

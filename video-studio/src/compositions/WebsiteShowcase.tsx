import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BgMesh, Enter, Finish, Label, Monogram, Words } from "../components/Layers";
import { Browser, Phone } from "../components/Devices";
import { clamp, theme } from "../theme";

export type ShowcaseProps = {
  name: string;
  type: string;
  region: string | null;
  host: string;
  accent: string;
  role: string;
  services: string[];
  desktopFull: string;
  desktopHome: string;
  desktopFullRatio: number;
  desktopPages: string[];
  mobileFull: string | null;
  mobileFullRatio: number;
  mobileHome: string;
  mobileCaption?: string;
  audio: boolean;
};

/* Scene lengths in seconds. Total ~26 s. */
export const SCENES = { intro: 2.8, home: 8, pages: 5, mobile: 6, outro: 4.2 };
export const totalSeconds = (p: ShowcaseProps) => SCENES.intro + SCENES.home + (p.desktopPages.length ? SCENES.pages : 0) + SCENES.mobile + SCENES.outro;

const useScene = (secs: number) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const dur = Math.round(secs * fps);
  const exit = interpolate(f, [dur - 12, dur], [0, 1], { ...clamp, easing: theme.ease.in });
  return { f, fps, dur, exit, width, height, vertical: height > width, unit: Math.min(width, height) / 1080 };
};

/* ── 1. Intro ── */
const Intro: React.FC<ShowcaseProps> = (p) => {
  const { f, fps, dur, exit, unit, vertical } = useScene(SCENES.intro);
  const sweep = interpolate(f, [0, dur], [-30, 130], { ...clamp, easing: theme.ease.inOut });
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: vertical ? 90 * unit : 140 * unit, opacity: 1 - exit, transform: `scale(${1 + exit * 0.04})` }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, transparent ${sweep - 20}%, ${p.accent}22 ${sweep}%, transparent ${sweep + 20}%)` }} />
      <Enter delay={4} y={20}>
        <Label size={24 * unit} color={p.accent}>
          Portfolio showcase · {p.type}
        </Label>
      </Enter>
      <div style={{ height: 36 * unit }} />
      <Words text={p.name} delay={10} size={(vertical ? 150 : 190) * unit} />
      <div style={{ height: 30 * unit }} />
      <Enter delay={24} y={24}>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 40 * unit, color: theme.colors.textDim, letterSpacing: -0.5 }}>
          {p.role}
          {p.region ? ` · ${p.region}` : ""}
        </div>
      </Enter>
      <div style={{ position: "absolute", left: vertical ? 90 * unit : 140 * unit, bottom: 100 * unit, height: 3 * unit, width: interpolate(spring({ frame: f - 18, fps, config: theme.spring.soft }), [0, 1], [0, 520 * unit]), background: p.accent }} />
    </AbsoluteFill>
  );
};

/* ── 2. Homepage scroll in perspective ── */
const Home: React.FC<ShowcaseProps> = (p) => {
  const { f, fps, dur, exit, width, unit, vertical } = useScene(SCENES.home);
  const inP = spring({ frame: f, fps, config: theme.spring.soft });
  // Scroll with two holds so the eye can read sections.
  const scroll = interpolate(f, [18, dur * 0.42, dur * 0.52, dur * 0.88, dur], [0, 0.42, 0.46, 0.82, 0.84], { ...clamp, easing: theme.ease.scroll });
  const bw = vertical ? width * 0.86 : width * 0.62;
  const rx = interpolate(inP, [0, 1], [24, 8]) - exit * 6;
  const ry = vertical ? 0 : interpolate(inP, [0, 1], [-22, -10]) + Math.sin(f / 50) * 1.5;
  return (
    <AbsoluteFill style={{ perspective: 2400 * unit, opacity: 1 - exit }}>
      <AbsoluteFill style={{ alignItems: vertical ? "center" : "flex-end", justifyContent: "center", paddingRight: vertical ? 0 : width * 0.06, paddingTop: vertical ? 260 * unit : 0 }}>
        <div style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) translateY(${interpolate(inP, [0, 1], [180, 0]) * unit}px) scale(${interpolate(inP, [0, 1], [0.86, 1]) - exit * 0.04})`, transformStyle: "preserve-3d" }}>
          <Browser src={p.desktopFull} width={bw} host={p.host} scroll={scroll} pageRatio={p.desktopFullRatio} />
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: vertical ? 90 * unit : 120 * unit, top: vertical ? 200 * unit : undefined, bottom: vertical ? undefined : 160 * unit, maxWidth: vertical ? undefined : width * 0.24 }}>
        <Enter delay={10} exitAt={dur - 14}>
          <Label size={22 * unit}>01 — Homepage</Label>
        </Enter>
        <div style={{ height: 18 * unit }} />
        <Words text={p.services[0] ?? "Website design"} delay={16} size={(vertical ? 64 : 58) * unit} exitAt={dur - 14} />
      </div>
    </AbsoluteFill>
  );
};

/* ── 3. Inner pages, layered ── */
const Pages: React.FC<ShowcaseProps> = (p) => {
  const { f, fps, dur, exit, width, height, unit, vertical } = useScene(SCENES.pages);
  const pages = p.desktopPages.slice(0, 2);
  const bw = vertical ? width * 0.82 : width * 0.5;
  return (
    <AbsoluteFill style={{ perspective: 2600 * unit, opacity: 1 - exit }}>
      {pages.map((src, i) => {
        const s = spring({ frame: f - i * 6, fps, config: theme.spring.smooth });
        const drift = interpolate(f, [0, dur], [0, (i ? -1 : 1) * 40 * unit], { easing: theme.ease.inOut });
        const x = vertical ? (width - bw) / 2 : i === 0 ? width * 0.08 : width * 0.42;
        const y = vertical ? (i === 0 ? height * 0.2 : height * 0.5) : i === 0 ? height * 0.14 : height * 0.34;
        return (
          <div key={src} style={{ position: "absolute", left: x + drift, top: y, transform: `translateY(${interpolate(s, [0, 1], [160, 0]) * unit}px) rotateY(${(i ? -1 : 1) * 6}deg) scale(${interpolate(s, [0, 1], [0.9, 1]) * (1 + interpolate(f, [0, dur], [0, 0.03]))})`, opacity: s, zIndex: i }}>
            <Browser src={src} width={bw} host={p.host} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: vertical ? 90 * unit : 120 * unit, bottom: vertical ? 220 * unit : 120 * unit }}>
        <Enter delay={8} exitAt={dur - 14}>
          <Label size={22 * unit}>02 — Inside pages</Label>
        </Enter>
        <div style={{ height: 18 * unit }} />
        <Words text={p.services[1] ?? "Information architecture"} delay={12} size={58 * unit} exitAt={dur - 14} />
      </div>
    </AbsoluteFill>
  );
};

/* ── 4. Desktop to mobile ── */
const Mobile: React.FC<ShowcaseProps> = (p) => {
  const { f, fps, dur, exit, width, height, unit, vertical } = useScene(SCENES.mobile);
  const s = spring({ frame: f, fps, config: theme.spring.smooth });
  const s2 = spring({ frame: f - 8, fps, config: theme.spring.smooth });
  const pw = vertical ? width * 0.62 : height * 0.36;
  const scroll = interpolate(f, [14, dur - 10], [0, 0.45], { ...clamp, easing: theme.ease.scroll });
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      {!vertical && (
        <div style={{ position: "absolute", left: width * 0.07, top: height * 0.2, opacity: interpolate(s, [0, 1], [1, 0.55]), transform: `scale(${interpolate(s, [0, 1], [1.05, 0.92])}) translateX(${interpolate(s, [0, 1], [120, 0])}px)`, filter: `blur(${interpolate(s, [0, 1], [0, 2])}px)` }}>
          <Browser src={p.desktopHome} width={width * 0.5} host={p.host} />
        </div>
      )}
      <div style={{ position: "absolute", left: vertical ? (width - pw) / 2 : width * 0.6, top: vertical ? height * 0.24 : (height - pw * 2.25) / 2, transform: `translateY(${interpolate(s2, [0, 1], [500, 0]) * unit}px) rotate(${interpolate(s2, [0, 1], [6, 0]) + Math.sin(f / 40) * 0.6}deg)` }}>
        <Phone src={p.mobileFull ?? p.mobileHome} width={pw} scroll={p.mobileFull ? scroll : undefined} pageRatio={p.mobileFullRatio} />
      </div>
      <div style={{ position: "absolute", left: vertical ? 90 * unit : 120 * unit, top: vertical ? 150 * unit : undefined, bottom: vertical ? undefined : 120 * unit }}>
        <Enter delay={10} exitAt={dur - 14}>
          <Label size={22 * unit}>{p.desktopPages.length ? "03" : "02"} — Mobile</Label>
        </Enter>
        <div style={{ height: 18 * unit }} />
        <Words text={p.mobileCaption ?? "Responsive on every screen"} delay={14} size={58 * unit} exitAt={dur - 14} />
      </div>
    </AbsoluteFill>
  );
};

/* ── 5. Outro ── */
const Outro: React.FC<ShowcaseProps> = (p) => {
  const { f, fps, unit, vertical } = useScene(SCENES.outro);
  const breathe = 1 + Math.sin(f / 22) * 0.01;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ transform: `scale(${breathe})` }}>
        <Monogram size={(vertical ? 200 : 170) * unit} delay={2} />
      </div>
      <div style={{ height: 50 * unit }} />
      <Enter delay={14}>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 64 * unit, fontWeight: 600, letterSpacing: -2, color: theme.colors.text }}>{p.name}</div>
      </Enter>
      <div style={{ height: 14 * unit }} />
      <Enter delay={20}>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 32 * unit, color: theme.colors.textDim }}>{p.host}</div>
      </Enter>
      <div style={{ height: 60 * unit }} />
      <Enter delay={28}>
        <Label size={20 * unit} color={theme.colors.textFaint}>
          Portfolio showcase by Zain Qasim · AI Product Designer &amp; Developer
        </Label>
      </Enter>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4 * unit, background: p.accent, transform: `scaleX(${spring({ frame: f - 10, fps, config: theme.spring.soft })})` }} />
    </AbsoluteFill>
  );
};

export const WebsiteShowcase: React.FC<ShowcaseProps> = (p) => {
  const { fps } = useVideoConfig();
  const seq: [React.FC<ShowcaseProps>, number][] = [[Intro, SCENES.intro], [Home, SCENES.home], ...(p.desktopPages.length ? ([[Pages, SCENES.pages]] as [React.FC<ShowcaseProps>, number][]) : []), [Mobile, SCENES.mobile], [Outro, SCENES.outro]];
  let at = 0;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display }}>
      <BgMesh accent={p.accent} />
      {seq.map(([Scene, secs], i) => {
        const from = at;
        at += Math.round(secs * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.round(secs * fps)} premountFor={fps}>
            <Scene {...p} />
          </Sequence>
        );
      })}
      {p.audio && <Audio src={staticFile("studio-audio/showcase-bed.wav")} volume={(f) => interpolate(f, [0, 20, at - 30, at], [0, 0.5, 0.5, 0], clamp)} />}
      {p.audio &&
        seq.slice(1).map((_, i) => {
          const from = seq.slice(0, i + 1).reduce((a, [, s]) => a + Math.round(s * fps), 0);
          return (
            <Sequence key={`w${i}`} from={from - 4} durationInFrames={fps}>
              <Audio src={staticFile("studio-audio/whoosh.wav")} volume={0.35} />
            </Sequence>
          );
        })}
      <Finish />
    </AbsoluteFill>
  );
};

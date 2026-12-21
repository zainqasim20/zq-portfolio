import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BgMesh, Enter, Finish, Label, Monogram, Words } from "../components/Layers";
import { Browser, Phone } from "../components/Devices";
import { clamp, theme } from "../theme";

export type ReelProject = { name: string; type: string; accent: string; host: string; desktop: string; mobile: string };
export type ShowreelProps = { projects: ReelProject[]; audio: boolean };

const S = { open: 3.4, manifesto: 3.2, perProject: 2.4, disciplines: 4.4, close: 4.6 };
export const reelSeconds = (p: ShowreelProps) => S.open + S.manifesto + p.projects.length * S.perProject + S.disciplines + S.close;

const useLocal = (secs: number) => {
  const f = useCurrentFrame();
  const v = useVideoConfig();
  const dur = Math.round(secs * v.fps);
  return { f, dur, ...v, unit: Math.min(v.width, v.height) / 1080, vertical: v.height > v.width, exit: interpolate(f, [dur - 8, dur], [0, 1], { ...clamp, easing: theme.ease.in }) };
};

const Open: React.FC = () => {
  const { f, fps, unit, exit, vertical } = useLocal(S.open);
  const glow = spring({ frame: f, fps, config: theme.spring.soft });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - exit, transform: `scale(${1 + exit * 0.1})` }}>
      <div style={{ position: "absolute", width: 900 * unit, height: 900 * unit, borderRadius: "50%", background: `radial-gradient(circle, ${theme.colors.blue}${Math.round(glow * 40).toString(16).padStart(2, "0")}, transparent 60%)` }} />
      <Monogram size={(vertical ? 260 : 220) * unit} delay={4} />
      <div style={{ height: 50 * unit }} />
      <Enter delay={30}>
        <Label size={24 * unit} color={theme.colors.textDim}>
          Zain Qasim · Showreel {new Date().getFullYear()}
        </Label>
      </Enter>
    </AbsoluteFill>
  );
};

const Manifesto: React.FC = () => {
  const { unit, exit, vertical, dur } = useLocal(S.manifesto);
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: (vertical ? 90 : 160) * unit, opacity: 1 - exit }}>
      <Words text="I design products," size={(vertical ? 110 : 150) * unit} delay={0} exitAt={dur - 10} />
      <Words text="build websites" size={(vertical ? 110 : 150) * unit} delay={8} color={theme.colors.textDim} exitAt={dur - 10} />
      <Words text="and make them move." size={(vertical ? 110 : 150) * unit} delay={16} exitAt={dur - 10} />
    </AbsoluteFill>
  );
};

const ProjectCut: React.FC<{ p: ReelProject; i: number; n: number }> = ({ p, i, n }) => {
  const { f, fps, width, height, unit, exit, vertical } = useLocal(S.perProject);
  const s = spring({ frame: f, fps, config: theme.spring.smooth });
  const push = interpolate(f, [0, S.perProject * fps], [0, 1], { easing: theme.ease.inOut });
  const dir = i % 2 ? -1 : 1;
  const bw = vertical ? width * 0.9 : width * 0.6;
  return (
    <AbsoluteFill style={{ perspective: 2400 * unit, opacity: 1 - exit * 0.6 }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(70% 60% at ${dir > 0 ? 75 : 25}% 30%, ${p.accent}44, transparent 70%)`, opacity: s }} />
      <div style={{ position: "absolute", left: vertical ? (width - bw) / 2 : dir > 0 ? width * 0.33 : width * 0.07, top: vertical ? height * 0.28 : height * 0.16, transform: `translateX(${interpolate(s, [0, 1], [dir * 300, 0]) * unit - push * dir * 40 * unit}px) rotateY(${dir * -8 + push * dir * 4}deg) scale(${1 + push * 0.05})` }}>
        <Browser src={p.desktop} width={bw} host={p.host} />
      </div>
      <div style={{ position: "absolute", left: vertical ? width * 0.62 : dir > 0 ? width * 0.8 : width * 0.6, top: vertical ? height * 0.5 : height * 0.36, transform: `translateY(${interpolate(spring({ frame: f - 5, fps, config: theme.spring.smooth }), [0, 1], [400, 0]) * unit - push * 30 * unit}px)` }}>
        <Phone src={p.mobile} width={(vertical ? 300 : 260) * unit} />
      </div>
      <div style={{ position: "absolute", left: (vertical ? 70 : dir > 0 ? 110 : undefined) as number | undefined, right: (!vertical && dir < 0 ? 110 : undefined) as number | undefined, bottom: (vertical ? 260 : 110) * unit, textAlign: !vertical && dir < 0 ? "right" : "left" }}>
        <Label size={22 * unit} color={p.accent}>
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {p.type}
        </Label>
        <div style={{ height: 12 * unit }} />
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 600, fontSize: (vertical ? 86 : 96) * unit, letterSpacing: -3 * unit, color: theme.colors.text, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`, opacity: s }}>{p.name}</div>
      </div>
    </AbsoluteFill>
  );
};

const DISC = ["Product design", "Websites", "E-commerce", "Mobile", "AI agents", "Motion graphics", "3D animation", "Video editing"];
const Disciplines: React.FC = () => {
  const { f, fps, unit, exit, vertical } = useLocal(S.disciplines);
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: (vertical ? 80 : 160) * unit, opacity: 1 - exit }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 * unit }}>
        {DISC.map((d, i) => {
          const s = spring({ frame: f - i * 4, fps, config: theme.spring.snappy });
          const hot = Math.floor(f / 6) % DISC.length === i;
          return (
            <div key={d} style={{ padding: `${16 * unit}px ${34 * unit}px`, borderRadius: 999, border: `${2 * unit}px solid ${hot ? theme.colors.blue : "rgba(255,255,255,0.18)"}`, background: hot ? theme.colors.blue : "transparent", fontFamily: theme.fonts.display, fontSize: (vertical ? 52 : 62) * unit, fontWeight: 550, color: theme.colors.text, opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px) scale(${interpolate(s, [0, 1], [0.9, 1])})` }}>
              {d}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const { f, fps, unit, vertical } = useLocal(S.close);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", padding: 80 * unit }}>
      <div style={{ transform: `scale(${1 + Math.sin(f / 22) * 0.01})` }}>
        <Monogram size={150 * unit} />
      </div>
      <div style={{ height: 40 * unit }} />
      <Words text="Have a project in mind?" size={(vertical ? 90 : 110) * unit} delay={10} />
      <div style={{ height: 30 * unit }} />
      <Enter delay={24}>
        <div style={{ fontFamily: theme.fonts.display, fontSize: 40 * unit, color: theme.colors.textDim }}>zain6400qasim@gmail.com</div>
      </Enter>
      <div style={{ height: 50 * unit }} />
      <Enter delay={32}>
        <Label size={20 * unit} color={theme.colors.textFaint}>
          AI Product Designer &amp; Developer · Lahore, Pakistan
        </Label>
      </Enter>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4 * unit, background: theme.colors.blue, transform: `scaleX(${spring({ frame: f - 8, fps, config: theme.spring.soft })})` }} />
    </AbsoluteFill>
  );
};

export const Showreel: React.FC<ShowreelProps> = (p) => {
  const { fps } = useVideoConfig();
  const parts: [React.ReactNode, number][] = [
    [<Open key="o" />, S.open],
    [<Manifesto key="m" />, S.manifesto],
    ...p.projects.map((pr, i) => [<ProjectCut key={pr.name} p={pr} i={i} n={p.projects.length} />, S.perProject] as [React.ReactNode, number]),
    [<Disciplines key="d" />, S.disciplines],
    [<Close key="c" />, S.close],
  ];
  let at = 0;
  const starts: number[] = [];
  const total = Math.round(reelSeconds(p) * fps);
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <BgMesh accent={theme.colors.violet} />
      {parts.map(([node, secs], i) => {
        const from = at;
        starts.push(from);
        at += Math.round(secs * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.round(secs * fps)} premountFor={fps}>
            {node}
          </Sequence>
        );
      })}
      {p.audio && <Audio src={staticFile("studio-audio/showcase-bed.wav")} loop volume={(f) => interpolate(f, [0, 20, total - 40, total], [0, 0.55, 0.55, 0], clamp)} />}
      {p.audio &&
        starts.slice(1).map((s, i) => (
          <Sequence key={`w${i}`} from={s - 4} durationInFrames={fps}>
            <Audio src={staticFile("studio-audio/whoosh.wav")} volume={0.3} />
          </Sequence>
        ))}
      <Finish />
    </AbsoluteFill>
  );
};

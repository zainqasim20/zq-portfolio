import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BgMesh, Enter, Finish, Label, Monogram, Words } from "../components/Layers";
import { clamp, theme } from "../theme";

/**
 * Illustrative explainer of Zain's AI workflow. Clearly labelled as a
 * conceptual animation, not a screen recording.
 */
type N = { id: string; label: string; x: number; y: number; kind: "io" | "core" | "agent" | "check" | "human" };
const NODES: N[] = [
  { id: "voice", label: "Voice brief", x: 0.08, y: 0.5, kind: "io" },
  { id: "main", label: "Main agent", x: 0.25, y: 0.5, kind: "core" },
  { id: "research", label: "Research", x: 0.46, y: 0.16, kind: "agent" },
  { id: "design", label: "Design", x: 0.5, y: 0.33, kind: "agent" },
  { id: "dev", label: "Code", x: 0.52, y: 0.5, kind: "agent" },
  { id: "video", label: "Video", x: 0.5, y: 0.67, kind: "agent" },
  { id: "content", label: "Content", x: 0.46, y: 0.84, kind: "agent" },
  { id: "qa", label: "Checks", x: 0.7, y: 0.5, kind: "check" },
  { id: "human", label: "Human review", x: 0.84, y: 0.5, kind: "human" },
  { id: "ship", label: "Ship", x: 0.95, y: 0.5, kind: "io" },
];
const EDGES: [string, string, number][] = [
  ["voice", "main", 0],
  ["main", "research", 1], ["main", "design", 1], ["main", "dev", 1], ["main", "video", 1], ["main", "content", 1],
  ["research", "qa", 2], ["design", "qa", 2], ["dev", "qa", 2], ["video", "qa", 2], ["content", "qa", 2],
  ["qa", "human", 3], ["human", "ship", 4],
];
const COL: Record<N["kind"], string> = { io: theme.colors.text, core: theme.colors.blue, agent: "#6F8CFF", check: theme.colors.textDim, human: theme.colors.violet };
const CAPTIONS = [
  { t: "I describe the task out loud.", at: 0 },
  { t: "A main agent plans it and splits it up.", at: 1 },
  { t: "Sub-agents work in parallel.", at: 2 },
  { t: "Automated checks catch problems early.", at: 3 },
  { t: "I review every layer by hand. Then it ships.", at: 4 },
];

export const AI_SECONDS = 32;

const Graph: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 1080;
  const vertical = height > width;
  const stage = (k: number) => 2 * fps + k * 3.6 * fps; // when each wave starts
  const W = vertical ? height * 0.62 : width * 0.86;
  const H = vertical ? width * 0.86 : height * 0.56;
  const pos = (n: N) => (vertical ? { x: (1 - n.y) * H, y: n.x * W } : { x: n.x * W, y: n.y * H });
  const by = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const reached = (id: string) => {
    const k = id === "voice" ? 0 : Math.min(...EDGES.filter(([, b]) => b === id).map(([, , w]) => w)) + 1;
    return spring({ frame: f - stage(k) + (id === "voice" ? fps : 0), fps, config: theme.spring.snappy });
  };
  const capIdx = Math.max(0, CAPTIONS.findLastIndex((c) => f >= stage(c.at)));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: vertical ? (width - H) / 2 : (width - W) / 2, top: vertical ? height * 0.16 : height * 0.18, width: vertical ? H : W, height: vertical ? W : H }}>
        <svg width="100%" height="100%" style={{ overflow: "visible" }}>
          {EDGES.map(([a, b, wv]) => {
            const A = pos(by[a]), B = pos(by[b]);
            const p = interpolate(f, [stage(wv), stage(wv) + 0.9 * fps], [0, 1], { ...clamp, easing: theme.ease.out });
            const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
            const c1 = vertical ? { x: A.x, y: my } : { x: mx, y: A.y };
            const c2 = vertical ? { x: B.x, y: my } : { x: mx, y: B.y };
            const d = `M${A.x},${A.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${B.x},${B.y}`;
            const bez = (t: number, a: number, b: number, c: number, e: number) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e;
            const len = Math.hypot(B.x - A.x, B.y - A.y) * 1.3;
            const pulse = Math.max(0, ((f - stage(wv)) / (1.2 * fps)) % 1);
            return (
              <g key={a + b}>
                <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={2 * unit} />
                <path d={d} fill="none" stroke={wv === 3 ? theme.colors.violet : theme.colors.blue} strokeWidth={2.5 * unit} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
                {p >= 1 && <circle r={5 * unit} fill="#9FB4FF" cx={bez(pulse, A.x, c1.x, c2.x, B.x)} cy={bez(pulse, A.y, c1.y, c2.y, B.y)} />}
              </g>
            );
          })}
        </svg>
        {NODES.map((n) => {
          const s = reached(n.id);
          const { x, y } = pos(n);
          const r = (n.kind === "core" || n.kind === "human" ? 34 : 26) * unit;
          return (
            <div key={n.id} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${interpolate(s, [0, 1], [0.4, 1])})`, opacity: interpolate(s, [0, 1], [0.15, 1]), textAlign: "center" }}>
              <div style={{ width: r * 2, height: r * 2, margin: "0 auto", borderRadius: "50%", border: `${2.5 * unit}px solid ${COL[n.kind]}`, background: theme.colors.bg, display: "grid", placeItems: "center", boxShadow: s > 0.9 ? `0 0 ${30 * unit}px ${COL[n.kind]}55` : "none" }}>
                <div style={{ width: 10 * unit, height: 10 * unit, borderRadius: "50%", background: COL[n.kind] }} />
              </div>
              <div style={{ marginTop: 12 * unit, fontFamily: theme.fonts.display, fontSize: 26 * unit, fontWeight: 550, color: theme.colors.text, whiteSpace: "nowrap" }}>{n.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: (vertical ? 260 : 110) * unit, textAlign: "center" }}>
        {CAPTIONS.map((c, i) => {
          const s = spring({ frame: f - stage(c.at), fps, config: theme.spring.smooth });
          const out = i < capIdx ? 1 : 0;
          return (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, fontFamily: theme.fonts.display, fontSize: (vertical ? 46 : 52) * unit, fontWeight: 550, letterSpacing: -1, color: theme.colors.text, opacity: s * (1 - out), transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`, padding: `0 ${60 * unit}px` }}>
              {c.t}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const AIWorkflow: React.FC<{ audio: boolean }> = ({ audio }) => {
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 1080;
  const vertical = height > width;
  const total = AI_SECONDS * fps;
  const introEnd = Math.round(3.2 * fps);
  const outroAt = total - Math.round(4.5 * fps);
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <BgMesh accent={theme.colors.violet} />
      <Sequence durationInFrames={introEnd}>
        <AbsoluteFill style={{ justifyContent: "center", padding: (vertical ? 90 : 160) * unit }}>
          <Enter delay={2}>
            <Label size={24 * unit} color={theme.colors.violet}>
              AI Lab · Illustrative workflow
            </Label>
          </Enter>
          <div style={{ height: 30 * unit }} />
          <Words text="One creative mind." size={(vertical ? 110 : 140) * unit} delay={6} exitAt={introEnd - 12} />
          <Words text="Multiple AI agents." size={(vertical ? 110 : 140) * unit} delay={14} color={theme.colors.violet} exitAt={introEnd - 12} />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={introEnd - 6} durationInFrames={outroAt - introEnd + 6}>
        <Graph />
        <div style={{ position: "absolute", left: 60 * unit, top: 50 * unit }}>
          <Label size={18 * unit} color={theme.colors.textFaint}>
            Conceptual animation · not a screen recording
          </Label>
        </div>
      </Sequence>
      <Sequence from={outroAt}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <Monogram size={150 * unit} />
          <div style={{ height: 40 * unit }} />
          <Words text="Agents draft. I decide." size={(vertical ? 80 : 96) * unit} delay={10} />
          <div style={{ height: 30 * unit }} />
          <Enter delay={22}>
            <Label size={20 * unit} color={theme.colors.textFaint}>
              Zain Qasim · AI Product Designer &amp; Developer
            </Label>
          </Enter>
        </AbsoluteFill>
      </Sequence>
      {audio && <Audio src={staticFile("studio-audio/showcase-bed.wav")} volume={(fr) => interpolate(fr, [0, 20, total - 40, total], [0, 0.5, 0.5, 0], clamp)} />}
      <Finish />
    </AbsoluteFill>
  );
};

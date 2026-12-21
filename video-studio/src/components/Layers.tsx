import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, theme } from "../theme";

/** Living background: two slow light pools in the brand accent + ZQ blue. */
export const BgMesh: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = Math.max(width, height);
  const d1 = Math.sin(f / 60) * s * 0.03;
  const d2 = Math.cos(f / 75) * s * 0.03;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div style={{ position: "absolute", width: s * 0.9, height: s * 0.9, borderRadius: "50%", top: -s * 0.38, right: -s * 0.22 + d1, filter: "blur(60px)", background: `radial-gradient(circle, ${accent}38, transparent 62%)` }} />
      <div style={{ position: "absolute", width: s * 0.7, height: s * 0.7, borderRadius: "50%", bottom: -s * 0.36, left: -s * 0.2 - d2, filter: "blur(80px)", background: `radial-gradient(circle, ${theme.colors.blue}30, transparent 65%)` }} />
      <div style={{ position: "absolute", width: s * 0.45, height: s * 0.45, borderRadius: "50%", bottom: -s * 0.2, right: s * 0.1 + d1, filter: "blur(80px)", background: `radial-gradient(circle, ${theme.colors.coral}22, transparent 65%)` }} />
    </AbsoluteFill>
  );
};

/** Grade + vignette + grain. Always the top layers. */
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.12), transparent 25%, transparent 75%, rgba(0,0,0,0.25))" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id="g">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 12} stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#g)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Fade + rise + scale entrance, with optional exit. */
export const Enter: React.FC<{ delay?: number; exitAt?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay = 0, exitAt, y = 40, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.smooth });
  const out = exitAt === undefined ? 0 : interpolate(f, [exitAt, exitAt + 10], [0, 1], { ...clamp, easing: theme.ease.in });
  return (
    <div
      style={{
        opacity: p * (1 - out),
        transform: `translateY(${interpolate(p, [0, 1], [y, 0]) - out * 30}px) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Masked word-by-word headline. */
export const Words: React.FC<{ text: string; delay?: number; per?: number; size: number; color?: string; weight?: number; exitAt?: number }> = ({ text, delay = 0, per = 3, size, color = theme.colors.text, weight = 600, exitAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = exitAt === undefined ? 0 : interpolate(f, [exitAt, exitAt + 10], [0, 1], { ...clamp, easing: theme.ease.in });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: size * 0.24, fontFamily: theme.fonts.display, fontSize: size, fontWeight: weight, letterSpacing: -size * 0.045, lineHeight: 0.95, color }}>
      {text.split(" ").map((w, i) => {
        const p = spring({ frame: f - delay - i * per, fps, config: theme.spring.snappy });
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: size * 0.08 }}>
            <span style={{ display: "inline-block", transform: `translateY(${interpolate(p, [0, 1], [110, 0]) + out * -110}%)` }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Label: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = theme.colors.textDim, size = 22 }) => (
  <div style={{ fontFamily: theme.fonts.mono, fontSize: size, letterSpacing: size * 0.1, textTransform: "uppercase", color }}>{children}</div>
);

/** ZQ mark (same geometry as the website logo), drawn stroke by stroke. */
export const Monogram: React.FC<{ size: number; delay?: number }> = ({ size, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zp = spring({ frame: f - delay, fps, config: theme.spring.soft });
  const ring = spring({ frame: f - delay - 6, fps, config: theme.spring.soft });
  const tail = spring({ frame: f - delay - 16, fps, config: theme.spring.snappy });
  const id = `zq${delay}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ transform: `scale(${interpolate(zp, [0, 1], [0.9, 1])})` }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={theme.colors.blue} />
          <stop offset="1" stopColor={theme.colors.violet} />
        </linearGradient>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <path d="M12 26H44L14 74H48" stroke="#000" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <circle cx="60" cy="50" r="27" stroke={`url(#g${id})`} strokeWidth="11" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ring} transform="rotate(-140 60 50)" />
      </g>
      <path d="M79 69L91 81" stroke={theme.colors.coral} strokeWidth="11" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tail} />
      <path d="M12 26H44L14 74H48" stroke={theme.colors.text} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - zp} />
    </svg>
  );
};

/** Serif italic accent, optionally gradient. */
export const Accent: React.FC<{ children: React.ReactNode; size: number; grad?: boolean }> = ({ children, size, grad = true }) => (
  <span style={{ fontFamily: theme.fonts.serif, fontStyle: "italic", fontWeight: 400, fontSize: size, letterSpacing: -size * 0.01, ...(grad ? { background: theme.colors.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingRight: size * 0.08 } : {}) }}>
    {children}
  </span>
);

import React from "react";
import { Img, staticFile } from "remotion";

/**
 * Browser window. `scroll` (0..1) scrolls a tall full-page screenshot inside
 * the frame; for a normal screenshot pass scroll undefined.
 */
export const Browser: React.FC<{
  src: string;
  width: number;
  host?: string;
  scroll?: number;
  pageRatio?: number; // full-page image height / width
  style?: React.CSSProperties;
}> = ({ src, width, host, scroll, pageRatio = 6, style }) => {
  const bar = Math.round(width * 0.028);
  const viewH = width * 0.625;
  const imgH = scroll === undefined ? viewH : width * pageRatio;
  const y = scroll === undefined ? 0 : -(imgH - viewH) * scroll;
  return (
    <div
      style={{
        width,
        borderRadius: width * 0.012,
        overflow: "hidden",
        background: "#0d0e11",
        border: "1px solid rgba(255,255,255,0.10)",
        boxShadow: `0 ${width * 0.05}px ${width * 0.09}px -${width * 0.03}px rgba(0,0,0,0.75)`,
        ...style,
      }}
    >
      <div style={{ height: bar, background: "#16181c", display: "flex", alignItems: "center", gap: bar * 0.28, padding: `0 ${bar * 0.5}px`, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: bar * 0.3, height: bar * 0.3, borderRadius: "50%", background: "rgba(255,255,255,0.16)" }} />
        ))}
        {host && (
          <div style={{ margin: "0 auto", padding: `${bar * 0.08}px ${bar * 0.6}px`, borderRadius: bar * 0.15, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", fontFamily: "monospace", fontSize: bar * 0.4 }}>{host}</div>
        )}
      </div>
      <div style={{ height: viewH, overflow: "hidden", position: "relative" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: scroll === undefined ? "100%" : imgH, objectFit: "cover", objectPosition: "top", transform: `translateY(${y}px)` }} />
      </div>
    </div>
  );
};

/** Phone. `scroll` works like Browser's. */
export const Phone: React.FC<{ src: string; width: number; scroll?: number; pageRatio?: number; style?: React.CSSProperties }> = ({ src, width, scroll, pageRatio = 12, style }) => {
  const pad = width * 0.032;
  const inner = width - pad * 2;
  const viewH = inner * (844 / 390);
  const imgH = scroll === undefined ? viewH : inner * pageRatio;
  const y = scroll === undefined ? 0 : -(imgH - viewH) * scroll;
  return (
    <div style={{ width, padding: pad, borderRadius: width * 0.16, background: "#0b0c0f", border: "1px solid rgba(255,255,255,0.14)", boxShadow: `0 ${width * 0.15}px ${width * 0.3}px -${width * 0.08}px rgba(0,0,0,0.85)`, ...style }}>
      <div style={{ position: "relative", height: viewH, borderRadius: width * 0.13, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: scroll === undefined ? "100%" : imgH, objectFit: "cover", objectPosition: "top", transform: `translateY(${y}px)` }} />
        <div style={{ position: "absolute", left: "50%", top: inner * 0.03, width: inner * 0.3, height: inner * 0.075, marginLeft: -inner * 0.15, borderRadius: 999, background: "#000" }} />
      </div>
    </div>
  );
};

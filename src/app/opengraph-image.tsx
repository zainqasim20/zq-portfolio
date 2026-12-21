import { ImageResponse } from "next/og";

export const alt = "Zain Qasim — AI Product Designer & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(70% 80% at 85% 10%, rgba(69,107,255,0.35), transparent 60%), #08090B",
          color: "#F5F5F3",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="84" height="84" viewBox="0 0 100 100" fill="none">
          <circle cx="47" cy="47" r="36" stroke="#F5F5F3" strokeWidth="8" />
          <path d="M31 33H63L31 61H63" stroke="#F5F5F3" strokeWidth="8" />
          <path d="M63 61L84 82" stroke="#456BFF" strokeWidth="8" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>ZAIN QASIM.</div>
          <div style={{ fontSize: 40, marginTop: 28, color: "#A3A7AF" }}>AI Product Designer & Developer · Lahore, Pakistan</div>
        </div>
      </div>
    ),
    size,
  );
}

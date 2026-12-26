import { ImageResponse } from "next/og";
import { ZQ_BOX, ZQ_LETTERS, ZQ_RING } from "@/components/brand/Monogram";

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
          background: "radial-gradient(70% 80% at 85% 10%, rgba(200,255,61,0.22), transparent 60%), #080808",
          color: "#EDEDE8",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="164" height="103" viewBox={`${ZQ_BOX.x} ${ZQ_BOX.y} ${ZQ_BOX.w} ${ZQ_BOX.h}`}>
          <path d={ZQ_LETTERS} fill="#EDEDE8" />
          <path d={ZQ_RING} fill="#C8FF3D" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>ZAIN QASIM<span style={{ color: "#C8FF3D" }}>.</span></div>
          <div style={{ fontSize: 40, marginTop: 28, color: "#A3A39D" }}>AI Product Designer & Developer · Lahore, Pakistan</div>
        </div>
      </div>
    ),
    size,
  );
}

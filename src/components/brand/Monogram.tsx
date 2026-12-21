import { useId } from "react";

/**
 * ZQ mark. A bold Z overlaps a gradient Q ring; the Q's tail is coral.
 * Where the Z crosses the ring, the ring is cut away for a clean overlap.
 * Geometry is shared with the 3D sculpture (three/ZQScene.tsx) and the video
 * studio (video-studio/src/components/Layers.tsx).
 */
export const ZQ = {
  z: "M12 26H44L14 74H48",
  ring: { cx: 60, cy: 50, r: 27 },
  tail: "M79 69L91 81",
  stroke: 11,
};

export default function Monogram({
  size = 32,
  className = "",
  title = "Zain Qasim",
  mono = false,
  draw = false,
}: {
  size?: number;
  className?: string;
  title?: string;
  /** Single colour (currentColor) version for small or busy contexts. */
  mono?: boolean;
  /** Stroke-draw entrance animation. */
  draw?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const { cx, cy, r } = ZQ.ring;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={`${draw ? "mono-draw" : ""} ${className}`}
    >
      <defs>
        <linearGradient id={`q${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B7CFF" />
          <stop offset="1" stopColor="#A46BFF" />
        </linearGradient>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <path d={ZQ.z} stroke="#000" strokeWidth={ZQ.stroke + 8} strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <circle cx={cx} cy={cy} r={r} stroke={mono ? "currentColor" : `url(#q${id})`} strokeWidth={ZQ.stroke} pathLength={1} transform={`rotate(-140 ${cx} ${cy})`} />
      </g>
      <path d={ZQ.tail} stroke={mono ? "currentColor" : "#FF7A59"} strokeWidth={ZQ.stroke} strokeLinecap="round" pathLength={1} />
      <path d={ZQ.z} stroke="currentColor" strokeWidth={ZQ.stroke} strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
    </svg>
  );
}

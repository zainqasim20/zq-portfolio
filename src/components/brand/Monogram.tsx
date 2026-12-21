import { ZQ_COLORS, ZQ_Q, ZQ_VIEWBOX, ZQ_Z } from "./zq-paths";

/**
 * Flat ZQ logo: Z in warm white, Q in signature lime (Unbounded ExtraBold).
 * `size` is the height in px; the mark is about 1.95× as wide as it is tall.
 * For the 3D version use <Logo3DImage /> or three/Logo3D.
 */
export default function Monogram({
  size = 28,
  className = "",
  title = "Zain Qasim",
  mono = false,
}: {
  size?: number;
  className?: string;
  title?: string;
  /** Single colour (currentColor) version for small or busy contexts. */
  mono?: boolean;
}) {
  const { w, h } = ZQ_VIEWBOX;
  return (
    <svg
      height={size}
      width={(size * w) / h}
      viewBox={`0 0 ${w} ${h}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <path d={ZQ_Z} fill={mono ? "currentColor" : ZQ_COLORS.z} />
      <path d={ZQ_Q} fill={mono ? "currentColor" : ZQ_COLORS.q} fillRule="evenodd" />
    </svg>
  );
}

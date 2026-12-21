/**
 * ZQ monogram. A ring (Q) holds a Z; the Z's base runs out through the ring
 * and becomes the Q's tail, so one continuous stroke joins both letters.
 * Geometry is shared with the 3D sculpture (see three/zqGeometry.ts).
 */
export default function Monogram({
  size = 32,
  className = "",
  title = "Zain Qasim",
  accent = true,
}: {
  size?: number;
  className?: string;
  title?: string;
  accent?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      <circle cx="47" cy="47" r="36" stroke="currentColor" strokeWidth="8" pathLength={1} transform="rotate(-90 47 47)" />
      <path d="M31 33H63L31 61H63" stroke="currentColor" strokeWidth="8" strokeLinejoin="miter" strokeLinecap="square" pathLength={1} />
      <path d="M63 61L84 82" stroke={accent ? "var(--blue)" : "currentColor"} strokeWidth="8" strokeLinecap="square" pathLength={1} />
    </svg>
  );
}

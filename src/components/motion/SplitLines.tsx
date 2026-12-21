import type { ElementType, ReactNode } from "react";

/**
 * Masked line reveal. Pass each visual line as an array item so line breaks
 * are art-directed rather than left to the browser.
 */
export default function SplitLines({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
  step = 90,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  delay?: number;
  step?: number;
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line" style={{ ["--d" as string]: delay + i * step }}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

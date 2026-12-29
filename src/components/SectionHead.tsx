import type { ReactNode } from "react";
import SplitLines from "@/components/motion/SplitLines";

export default function SectionHead({
  index,
  label,
  lines,
  aside,
  className = "",
}: {
  index?: string;
  label: string;
  lines: ReactNode[];
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid-12 items-end gap-y-4 md:gap-y-6 ${className}`}>
      <div className="col-span-12 lg:col-span-8">
        <p className="t-label mb-3 flex md:mb-4 items-center gap-3 text-fg-3" data-reveal>
          {index && <span className="text-lime">{index}</span>}
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {label}
        </p>
        <SplitLines lines={lines} className="t-h1" />
      </div>
      {aside && (
        <div className="col-span-12 text-fg-2 lg:col-span-4 lg:flex lg:justify-end lg:text-right" data-reveal style={{ ["--d" as string]: 200 }}>
          {aside}
        </div>
      )}
    </div>
  );
}

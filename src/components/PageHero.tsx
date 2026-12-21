import type { ReactNode } from "react";
import SplitLines from "@/components/motion/SplitLines";

export default function PageHero({ label, lines, intro, children }: { label: string; lines: ReactNode[]; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="hero-load wrap pt-[calc(var(--header-h)+12vh)] pb-[8vh]">
      <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
        <span className="h-px w-8 bg-line-strong" aria-hidden />
        {label}
      </p>
      <SplitLines as="h1" lines={lines} className="t-display max-w-[14ch]" />
      {intro && (
        <div className="t-lead mt-10 max-w-[52ch] text-fg-2" data-reveal style={{ ["--d" as string]: 250 }}>
          {intro}
        </div>
      )}
      {children}
    </section>
  );
}

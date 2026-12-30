import Link from "next/link";

/** "Available for projects": in the navbar next to the logo, in the hero on smaller screens. */
export default function Available({ className = "" }: { className?: string }) {
  return (
    <Link href="/contact" className={`inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-lime/40 bg-[#141a06] px-3 py-1.5 text-[0.76rem] font-semibold text-lime transition-colors hover:bg-accent hover:text-ink md:text-[0.84rem] ${className}`}>
      <span aria-hidden className="h-2 w-2 rounded-full bg-current [animation:pulse-dot_2.4s_ease-in-out_infinite]" />
      Available for projects
    </Link>
  );
}

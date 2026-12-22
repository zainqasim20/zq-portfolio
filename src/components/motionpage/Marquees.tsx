/** Two rows of big words moving in opposite directions; the second row is outlined. */
export default function Marquees({ a, b }: { a: string[]; b: string[] }) {
  const row = (words: string[], outline: boolean, rev: boolean, speed: string) => (
    <div className="flex overflow-hidden whitespace-nowrap" aria-hidden style={{ ["--marquee-speed" as string]: speed }}>
      <div className={`marquee flex shrink-0 items-center ${rev ? "[animation-direction:reverse]" : ""}`}>
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`px-6 font-[family-name:var(--ff-display)] text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-none ${outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--fg)]" : "text-fg"}`}>{w}</span>
            <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0 fill-accent md:h-12 md:w-12">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative space-y-2 overflow-hidden py-10 md:py-16">
      <div className="-rotate-2">{row(a, false, false, "34s")}</div>
      <div className="rotate-1">{row(b, true, true, "40s")}</div>
    </div>
  );
}

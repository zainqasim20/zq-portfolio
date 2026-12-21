const WORDS = ["Product design", "Websites", "E-commerce", "AI agents", "Motion graphics", "3D animation", "Video editing", "Design systems"];

/** Tilted gradient band of disciplines between the hero and the story. */
export default function Band() {
  const row = [...WORDS, ...WORDS];
  return (
    <div data-scene="1" data-scene-hide className="relative z-10 overflow-hidden py-10" aria-hidden>
      <div className="-mx-4 -rotate-2 bg-[image:var(--grad)] py-4 shadow-[0_30px_80px_-20px_rgba(164,107,255,0.45)]">
        <div className="flex whitespace-nowrap" style={{ ["--marquee-speed" as string]: "38s" }}>
          <div className="marquee flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center font-[family-name:var(--ff-display)] text-[clamp(1.6rem,3.2vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
                <span className="px-6">{w}</span>
                <svg width="22" height="22" viewBox="0 0 24 24" className="shrink-0">
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

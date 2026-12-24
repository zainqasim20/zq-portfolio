/**
 * Giant outlined word (home PORTFOLIO, Motion page MOTION): letters rise in
 * one by one, the first letter is solid, and hovering a letter makes it hop up
 * and light up in its own colour. Styles: .hero-word in globals.css.
 */
// hover colour per letter (no blue/orange — Zain's palette rule)
const HUES = ["#c8ff3d", "#3ddc84", "#b69cff", "#ff7ab6", "#fde047", "#5eead4", "#f87171", "#e879f9", "#a3e635"];

export default function OutlineWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span aria-hidden className={`hero-word select-none whitespace-nowrap font-[family-name:var(--ff-display)] font-bold ${className}`}>
      {word.split("").map((c, i) => (
        <span key={i} style={{ ["--i" as string]: i, ["--c" as string]: HUES[i % HUES.length] }}>
          <span>{c}</span>
        </span>
      ))}
    </span>
  );
}

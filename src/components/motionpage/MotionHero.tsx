import OutlineWord from "@/components/motion/OutlineWord";

/**
 * Motion page hero: kinetic headline (letters rise one by one) surrounded by
 * floating shapes that drift up, down, left and right on mutually-prime loops
 * so they never sync. Pure CSS; static under reduced motion.
 */
const SHAPES = [
  { k: "ring", x: "6%", y: "18%", m: ["4%", "13%"], s: 90, d: 9, tx: "30px", ty: "-40px", r: "40deg" },
  { k: "pill", x: "82%", y: "12%", m: ["78%", "13%"], s: 120, d: 11, tx: "-40px", ty: "30px", r: "-25deg" },
  { k: "star", x: "70%", y: "64%", m: ["82%", "82%"], s: 70, d: 7, tx: "-30px", ty: "-50px", r: "120deg" },
  { k: "square", x: "14%", y: "70%", m: ["7%", "82%"], s: 64, d: 13, tx: "50px", ty: "20px", r: "70deg" },
  { k: "dot", x: "46%", y: "8%", m: ["46%", "15%"], s: 22, d: 5, tx: "20px", ty: "40px", r: "0deg" },
  { k: "play", x: "90%", y: "46%", m: ["60%", "11%"], s: 76, d: 10, tx: "-20px", ty: "-30px", r: "-30deg" },
  { k: "dot", x: "28%", y: "88%", m: ["34%", "92%"], s: 16, d: 6, tx: "-40px", ty: "-20px", r: "0deg" },
  { k: "ring", x: "56%", y: "86%", m: ["58%", "88%"], s: 46, d: 8, tx: "30px", ty: "-30px", r: "-60deg" },
];

function Shape({ k, s }: { k: string; s: number }) {
  if (k === "ring") return <span className="block rounded-full border-[6px] border-lime" style={{ width: s, height: s }} />;
  if (k === "pill") return <span className="block rounded-full bg-accent" style={{ width: s, height: s * 0.42 }} />;
  if (k === "square") return <span className="block rounded-[14px] border-2 border-fg/50" style={{ width: s, height: s }} />;
  if (k === "dot") return <span className="block rounded-full bg-fg" style={{ width: s, height: s }} />;
  if (k === "play")
    return (
      <svg viewBox="0 0 24 24" style={{ width: s, height: s }} className="fill-accent">
        <path d="M7 4.5v15l13-7.5z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" style={{ width: s, height: s }} className="fill-fg">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

export default function MotionHero() {
  const word = "MOTION";
  return (
    <section className="hero-load relative flex min-h-[64svh] md:min-h-[86svh] flex-col justify-center overflow-hidden pt-[var(--header-h)]" aria-labelledby="motion-title">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {SHAPES.map((sh, i) => (
          <span
            key={i}
            className="float-shape absolute left-[var(--mx)] top-[var(--my)] max-md:scale-75 md:left-[var(--dx)] md:top-[var(--dy)]"
            style={{ ["--mx" as string]: sh.m[0], ["--my" as string]: sh.m[1], ["--dx" as string]: sh.x, ["--dy" as string]: sh.y, ["--d" as string]: `${sh.d}s`, ["--x" as string]: sh.tx, ["--y" as string]: sh.ty, ["--r" as string]: sh.r, animationDelay: `${-i * 1.3}s` }}
          >
            <Shape k={sh.k} s={sh.s} />
          </span>
        ))}
      </div>

      <div className="wrap relative text-center">
        <p className="t-label text-fg-3" data-reveal>
          Motion graphics · 2D &amp; 3D animation · Video
        </p>
        <h1 id="motion-title" className="mt-4 text-[clamp(4.5rem,21vw,20rem)] leading-[0.8] tracking-[-0.045em]">
          <span className="sr-only">Motion</span>
          <OutlineWord word={word} />
        </h1>
        <p className="mx-auto mt-6 font-[family-name:var(--ff-display)] text-[clamp(1.4rem,3vw,2.6rem)] font-semibold leading-tight" data-reveal style={{ ["--d" as string]: 500 }}>
          that <span className="serif">explains something.</span>
        </p>
        <p className="mx-auto mt-5 max-w-[52ch] text-fg-2" data-reveal style={{ ["--d" as string]: 650 }}>
          Motion graphics, 3D, explainers, ads and kinetic typography. 9:16 for social, 16:9 for the web, mastered to -14 LUFS.
        </p>
        <a href="#ai-lab" className="t-label mt-10 inline-flex max-md:hidden flex-col items-center gap-2 text-fg-3" data-reveal style={{ ["--d" as string]: 800 }}>
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-fg [animation:scrollcue_1.6s_var(--ease-in-out)_infinite]" />
          </span>
        </a>
      </div>
    </section>
  );
}

import { siAnthropic, siClaude, siCss, siFigma, siFramer, siHtml5, siJavascript, siNextdotjs, siReact, siWordpress } from "simple-icons";

/*
 * Tool logos from Simple Icons (CC0). Brands that Simple Icons doesn't carry
 * (OpenAI/ChatGPT, Adobe apps, CapCut, VideoCraft) get a neutral letter badge,
 * the way those apps label themselves. Logos are drawn in currentColor so they
 * follow the theme (no blue/orange on the site).
 */
const ICONS: Record<string, { path: string } | { text: string }> = {
  Claude: siClaude,
  "Claude Code": siClaude,
  Anthropic: siAnthropic,
  ChatGPT: { text: "GPT" },
  OpenAI: { text: "API" },
  "Figma AI": siFigma,
  Figma: siFigma,
  FigJam: siFigma,
  Framer: siFramer,
  Photoshop: { text: "Ps" },
  Illustrator: { text: "Ai" },
  React: siReact,
  "Next.js": siNextdotjs,
  WordPress: siWordpress,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  "After Effects": { text: "Ae" },
  "Premiere Pro": { text: "Pr" },
  CapCut: { text: "Cc" },
  VideoCraft: { text: "Vc" },
};

export default function ToolLogo({ name, size = 34, className = "", tile = false }: { name: string; size?: number; className?: string; /** Lime logo on a dark app-icon tile, like the letter badges. */ tile?: boolean }) {
  const i = ICONS[name];
  if (i && "path" in i && !tile)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
        <path d={i.path} />
      </svg>
    );
  const path = i && "path" in i ? i.path : null;
  const text = i && "text" in i ? i.text : name.slice(0, 2);
  // app-icon style tile (like Adobe's own Ps/Ai/Ae/Pr icons) in the site colours
  return (
    <span
      aria-hidden
      className={`grid place-items-center rounded-[24%] border border-white/10 bg-[linear-gradient(145deg,#232323,#0b0b0b)] font-[family-name:var(--ff-display)] font-bold leading-none text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_14px_rgba(0,0,0,0.35)] ${className.replace(/\S*text-\S+/g, "")}`}
      style={{ width: size * 1.15, height: size * 1.15, fontSize: size * (text.length > 2 ? 0.36 : 0.5) }}
    >
      {path ? (
        <svg viewBox="0 0 24 24" className="w-[56%]" fill="currentColor">
          <path d={path} />
        </svg>
      ) : (
        text
      )}
    </span>
  );
}

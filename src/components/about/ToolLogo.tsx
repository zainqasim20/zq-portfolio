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

export default function ToolLogo({ name, size = 34, className = "" }: { name: string; size?: number; className?: string }) {
  const i = ICONS[name];
  if (i && "path" in i)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
        <path d={i.path} />
      </svg>
    );
  const text = i && "text" in i ? i.text : name.slice(0, 2);
  return (
    <span
      aria-hidden
      className={`grid place-items-center rounded-[9px] border-[1.5px] border-current font-[family-name:var(--ff-display)] font-bold leading-none ${className}`}
      style={{ width: size, height: size, fontSize: size * (text.length > 2 ? 0.32 : 0.42) }}
    >
      {text}
    </span>
  );
}

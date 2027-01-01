import { siAnthropic, siBlender, siClaude, siCss, siFigma, siGithub, siGoogle, siGooglegemini, siHtml5, siJavascript, siNextdotjs, siPerplexity, siReact, siWordpress } from "simple-icons";

/** ChatGPT mark (Simple Icons 13) and the CapCut mark (theSVG): the current Simple Icons no longer has them. */
const OPENAI = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
const CAPCUT = "M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91v3.81L6.354 12L0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12l10.55-5.557zM9.982 13.873l7.797 4.083H2.157zm7.741-7.828l-7.742 4.057l-7.825-4.057z";

/*
 * Tool logos from Simple Icons (CC0). Brands that Simple Icons doesn't carry
 * (Adobe apps) get a neutral letter badge,
 * the way those apps label themselves. FilmCraft has only a picture logo:
 * its owl was redrawn in lime with depth in ChatGPT, then turned into an SVG (its shades are in the file). Claude Duet is
 * the official SVG (claude.com) in our lime: the line is dark on the circle and lime outside it.
 * Logos are drawn in currentColor so they
 * follow the theme (no blue/orange on the site).
 */
const ICONS: Record<string, { path: string } | { text: string } | { img: string }> = {
  Claude: siClaude,
  "Claude Code": siClaude,
  "Claude Duet": { img: "/media/logos/claude-duet.svg" },
  Anthropic: siAnthropic,
  ChatGPT: { path: OPENAI },
  Perplexity: siPerplexity,
  Gemini: siGooglegemini,
  "Google Flow": siGoogle,
  "Figma AI": siFigma,
  Figma: siFigma,
  Blender: siBlender,
  Photoshop: { text: "Ps" },
  Illustrator: { text: "Ai" },
  React: siReact,
  "Next.js": siNextdotjs,
  WordPress: siWordpress,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  GitHub: siGithub,
  "After Effects": { text: "Ae" },
  "Premiere Pro": { text: "Pr" },
  CapCut: { path: CAPCUT },
  FilmCraft: { img: "/media/logos/filmcraft.svg" },
};

export default function ToolLogo({ name, size = 34, className = "", tile = false }: { name: string; size?: number; className?: string; /** Lime logo on a dark app-icon tile, like the letter badges. */ tile?: boolean }) {
  const i = ICONS[name];
  if (i && "path" in i && !tile)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
        <path d={i.path} />
      </svg>
    );
  const img = i && "img" in i ? i.img : null;
  const path = i && "path" in i ? i.path : null;
  const text = i && "text" in i ? i.text : name.slice(0, 2);
  // app-icon style tile (like Adobe's own Ps/Ai/Ae/Pr icons) in the site colours
  return (
    <span
      aria-hidden
      className={`grid place-items-center rounded-[24%] border border-white/10 bg-[linear-gradient(145deg,#232323,#0b0b0b)] font-[family-name:var(--ff-display)] font-bold leading-none text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_14px_rgba(0,0,0,0.35)] ${className.replace(/\S*text-\S+/g, "")}`}
      style={{ width: size * 1.15, height: size * 1.15, fontSize: size * (text.length > 2 ? 0.36 : 0.5) }}
    >
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element -- an SVG needs no resizing
        <img src={img} alt="" width={size} height={size} loading="lazy" decoding="async" className="h-auto w-[86%]" />
      ) : path ? (
        <svg viewBox="0 0 24 24" className="w-[64%]" fill="currentColor">
          <path d={path} />
        </svg>
      ) : (
        text
      )}
    </span>
  );
}

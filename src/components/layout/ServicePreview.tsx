import Image from "next/image";
import AutoVideo from "@/components/media/AutoVideo";
import { BrowserFrame } from "@/components/work/Devices";

export type ServiceMedia = { phone: string; site: { image: string; url: string | null }; clips: { poster: string; preview: string }[] };

const SAY: Record<string, string> = {
  design: "The plan and the look",
  development: "The real site, live on the web",
  motion: "Videos that explain and sell",
  ai: "Agents that do repeated work",
};

/**
 * Picture of a service in the Services panel. Each one shows what that service
 * hands over, so no two can be mixed up (Zain, 2026-12-30): design = wireframe
 * turning into a screen, website = a live site in a browser, motion = three real
 * videos (never a website), AI = a brief going to agents and back to him.
 */
export default function ServicePreview({ id, on, media }: { id: string; on: boolean; media: ServiceMedia }) {
  return (
    <>
      {id === "design" && (
        <span className="absolute inset-0 bg-[#1b1b1b] [background-image:radial-gradient(#3a3a3a_1px,transparent_1px)] [background-size:14px_14px]">
          <span className="absolute left-[9%] top-[64px] flex aspect-[9/17] w-[32%] flex-col gap-1.5 rounded-[14px] border-2 border-dashed border-white/40 p-2">
            <span className="h-[34%] rounded-md bg-white/20" />
            <span className="h-2 w-4/5 rounded-full bg-white/25" />
            <span className="h-2 w-3/5 rounded-full bg-white/15" />
            <span className="grid flex-1 grid-cols-2 gap-1.5">
              {[0, 1, 2, 3].map((i) => <span key={i} className="rounded-md bg-white/12" />)}
            </span>
          </span>
          <span className="absolute left-[45%] top-[128px] text-xl font-bold text-lime">→</span>
          <span className="absolute right-[9%] top-[64px] aspect-[9/17] w-[32%] outline-2 outline-offset-4 outline-[#ff7ab6]">
            <span className="absolute inset-0 overflow-hidden rounded-[14px] bg-white">
              <Image src={media.phone} alt="" fill quality={90} sizes="130px" className="object-cover object-top" />
            </span>
          </span>
        </span>
      )}
      {id === "development" && (
        <span className="absolute inset-0 bg-[#C4262B]">
          <BrowserFrame src={media.site.image} url={media.site.url} alt="" sizes="480px" className="absolute left-5 top-[64px] w-[125%]" />
        </span>
      )}
      {id === "motion" && (
        <span className="absolute inset-0 flex justify-center gap-2 bg-[#0c0c0c] px-3 pt-[62px]">
          {media.clips.map((c, i) => (
            <span key={c.poster} className={`relative aspect-[9/16] h-fit flex-1 overflow-hidden rounded-[12px] ${i === 1 ? "translate-y-2" : ""}`}>
              {/* only the open picture plays */}
              {on ? <AutoVideo src={c.preview} poster={c.poster} label="" sizes="130px" className="absolute inset-0" /> : <Image src={c.poster} alt="" fill quality={90} sizes="130px" className="object-cover" />}
            </span>
          ))}
        </span>
      )}
      {id === "ai" && (
        <span className="absolute inset-0 flex flex-col items-center bg-[#0c0c0c] px-4 pt-[62px] text-[0.72rem] font-semibold">
          <span className="rounded-full bg-white px-3 py-1.5 text-ink">Your task</span>
          <span className="h-4 w-0.5 bg-lime" />
          <span className="grid w-full grid-cols-2 gap-1.5 rounded-[14px] border border-lime/50 p-2">
            {["Reads it", "Finds the data", "Writes a draft", "Checks it"].map((t, i) => (
              <span key={t} className="flex items-center gap-1.5 rounded-[9px] bg-white/[0.08] px-2 py-2 text-fg">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full bg-lime ${on ? "[animation:pulse-dot_1.6s_ease-in-out_infinite]" : ""}`} style={{ animationDelay: `${i * 0.35}s` }} />
                {t}
              </span>
            ))}
          </span>
          <span className="h-4 w-0.5 bg-lime" />
          <span className="rounded-full bg-accent px-3 py-1.5 text-ink">You approve ✓</span>
        </span>
      )}
      <span className="absolute left-3 top-3 rounded-full bg-[#080808] px-3 py-1.5 text-[0.78rem] font-semibold text-fg">{SAY[id]}</span>
    </>
  );
}

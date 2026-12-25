import Image from "next/image";

/**
 * Round portrait: the same full photo as the hero, zoomed to the head with
 * layout only. The photo file comes straight from ChatGPT and is never edited
 * here (Zain's rule). Head centre = 46.3% across the picture.
 */
export default function Avatar({ src, name, size, className = "" }: { src: string; name: string; size: number; className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-surface-2 ${className}`} style={{ width: size, height: size }}>
      <span className="absolute left-[-84%] top-0 block aspect-[2/3] w-[290%]">
        <Image src={src} alt={name} fill quality={90} sizes={`${size * 3}px`} />
      </span>
    </span>
  );
}
